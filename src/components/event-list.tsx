"use client";

import { useQuery } from "@tanstack/react-query";
import { EventCard } from "./event-card";
import { EventListSkeleton } from "./skeletons";
import { API_ROUTES, QUERY_KEYS, EMPTY_STATES } from "@/lib/constants";

interface Event {
    id: string;
    title: string;
    description: string;
    date: string;
    capacity: number;
    _count: {
        attendees: number;
    };
}

export function EventList() {
    const { data: events, isLoading, error } = useQuery<Event[]>({
        queryKey: QUERY_KEYS.EVENTS,
        queryFn: async () => {
            const response = await fetch(API_ROUTES.EVENTS);
            if (!response.ok) throw new Error("Failed to fetch events");
            return response.json();
        },
    });

    if (isLoading) {
        return <EventListSkeleton />;
    }

    if (error) {
        return (
            <div className="text-center py-10 text-red-500">
                Failed to load events. Please try again.
            </div>
        );
    }

    if (!events || events.length === 0) {
        return (
            <div className="text-center py-10 text-muted-foreground">
                {EMPTY_STATES.NO_EVENTS}
            </div>
        );
    }

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
                <EventCard
                    key={event.id}
                    id={event.id}
                    title={event.title}
                    description={event.description}
                    date={event.date}
                    capacity={event.capacity}
                    attendeeCount={event._count.attendees}
                />
            ))}
        </div>
    );
}
