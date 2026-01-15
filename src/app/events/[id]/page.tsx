"use client";

import { use } from "react";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AttendeeForm } from "@/components/attendee-form";
import { AttendeeList } from "@/components/attendee-list";
import { AttendeeListSkeleton } from "@/components/skeletons";
import { Skeleton } from "@/components/ui/skeleton";
import { API_ROUTES, QUERY_KEYS, ROUTES } from "@/lib/constants";

interface Attendee {
    id: string;
    name: string;
    email: string;
    createdAt: string;
}

interface Event {
    id: string;
    title: string;
    description: string;
    date: string;
    capacity: number;
    attendees: Attendee[];
    _count: {
        attendees: number;
    };
}

export default function EventDetailPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = use(params);

    const {
        data: event,
        isLoading,
        error,
    } = useQuery<Event>({
        queryKey: QUERY_KEYS.EVENT(id),
        queryFn: async () => {
            const response = await fetch(API_ROUTES.EVENT(id));
            if (!response.ok) throw new Error("Failed to fetch event");
            return response.json();
        },
    });

    if (isLoading) {
        return (
            <main className="min-h-screen bg-background">
                <div className="container mx-auto px-4 py-8 max-w-4xl">
                    <Skeleton className="h-8 w-32 mb-6" />
                    <Skeleton className="h-10 w-2/3 mb-2" />
                    <Skeleton className="h-6 w-full mb-4" />
                    <Skeleton className="h-6 w-1/3 mb-8" />
                    <div className="grid gap-8 lg:grid-cols-2">
                        <Card>
                            <CardHeader>
                                <Skeleton className="h-6 w-1/2" />
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <Skeleton className="h-10 w-full" />
                                <Skeleton className="h-10 w-full" />
                                <Skeleton className="h-10 w-full" />
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader>
                                <Skeleton className="h-6 w-1/2" />
                            </CardHeader>
                            <CardContent>
                                <AttendeeListSkeleton />
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </main>
        );
    }

    if (error || !event) {
        return (
            <main className="min-h-screen bg-background">
                <div className="container mx-auto px-4 py-8 max-w-4xl text-center">
                    <h1 className="text-2xl font-bold text-red-500">Event not found</h1>
                    <p className="text-muted-foreground mt-2">
                        The event you&apos;re looking for doesn&apos;t exist.
                    </p>
                    <Link href={ROUTES.HOME}>
                        <Button className="mt-4">Back to Events</Button>
                    </Link>
                </div>
            </main>
        );
    }

    const formattedDate = new Date(event.date).toLocaleDateString("en-US", {
        dateStyle: "full",
    });
    const formattedTime = new Date(event.date).toLocaleTimeString("en-US", {
        timeStyle: "short",
    });
    const spotsLeft = event.capacity - event._count.attendees;
    const isFull = spotsLeft <= 0;

    return (
        <main className="min-h-screen bg-background">
            <div className="container mx-auto px-4 py-8 max-w-4xl">
                <Link href={ROUTES.HOME}>
                    <Button variant="ghost" className="mb-6">
                        ← Back to Events
                    </Button>
                </Link>

                <div className="mb-8">
                    <h1 className="text-3xl font-bold tracking-tight">{event.title}</h1>
                    <p className="text-muted-foreground mt-2">
                        {event.description || "No description"}
                    </p>
                    <div className="flex flex-wrap gap-4 mt-4 text-sm">
                        <span>📅 {formattedDate}</span>
                        <span>🕐 {formattedTime}</span>
                        <span
                            className={`font-medium ${isFull ? "text-red-500" : "text-green-600"}`}
                        >
                            {isFull
                                ? "Event Full"
                                : `${spotsLeft} spot${spotsLeft === 1 ? "" : "s"} left out of ${event.capacity}`}
                        </span>
                    </div>
                </div>

                <div className="grid gap-8 lg:grid-cols-2">
                    <AttendeeForm eventId={event.id} isFull={isFull} />
                    <Card>
                        <CardHeader>
                            <CardTitle>
                                Attendees ({event._count.attendees}/{event.capacity})
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <AttendeeList attendees={event.attendees} />
                        </CardContent>
                    </Card>
                </div>
            </div>
        </main>
    );
}
