"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ROUTES } from "@/lib/constants";

interface EventCardProps {
    id: string;
    title: string;
    description: string;
    date: string;
    capacity: number;
    attendeeCount: number;
}

export function EventCard({
    id,
    title,
    description,
    date,
    capacity,
    attendeeCount,
}: EventCardProps) {
    const formattedDate = new Date(date).toLocaleDateString("en-US", {
        dateStyle: "medium",
    });
    const formattedTime = new Date(date).toLocaleTimeString("en-US", {
        timeStyle: "short",
    });
    const spotsLeft = capacity - attendeeCount;
    const isFull = spotsLeft <= 0;

    return (
        <Link href={ROUTES.EVENT_DETAIL(id)}>
            <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                    <CardTitle className="line-clamp-1">{title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                    <p className="text-sm text-muted-foreground line-clamp-2">
                        {description || "No description"}
                    </p>
                    <p className="text-sm">
                        📅 {formattedDate} at {formattedTime}
                    </p>
                    <p className={`text-sm font-medium ${isFull ? "text-red-500" : "text-green-600"}`}>
                        {isFull
                            ? "Event Full"
                            : `${spotsLeft} spot${spotsLeft === 1 ? "" : "s"} left`}
                    </p>
                </CardContent>
            </Card>
        </Link>
    );
}
