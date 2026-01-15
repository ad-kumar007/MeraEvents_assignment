"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { attendeeSchema, type AttendeeFormData } from "@/lib/validators";
import {
    API_ROUTES,
    QUERY_KEYS,
    TOAST_MESSAGES,
    FORM_LABELS,
    FORM_PLACEHOLDERS,
} from "@/lib/constants";

interface AttendeeFormProps {
    eventId: string;
    isFull: boolean;
}

interface Attendee {
    id: string;
    name: string;
    email: string;
    eventId: string;
    createdAt: string;
}

interface Event {
    id: string;
    attendees: Attendee[];
    _count: { attendees: number };
}

export function AttendeeForm({ eventId, isFull }: AttendeeFormProps) {
    const queryClient = useQueryClient();

    const form = useForm<AttendeeFormData>({
        resolver: zodResolver(attendeeSchema),
        defaultValues: {
            name: "",
            email: "",
        },
    });

    const mutation = useMutation({
        mutationFn: async (data: AttendeeFormData) => {
            const response = await fetch(API_ROUTES.ATTENDEES(eventId), {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });
            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.error || TOAST_MESSAGES.ERROR_GENERIC);
            }
            return response.json() as Promise<Attendee>;
        },
        onMutate: async (newAttendee) => {
            await queryClient.cancelQueries({ queryKey: QUERY_KEYS.EVENT(eventId) });
            const previousEvent = queryClient.getQueryData<Event>(
                QUERY_KEYS.EVENT(eventId)
            );

            if (previousEvent) {
                const optimisticAttendee: Attendee = {
                    id: `temp-${Date.now()}`,
                    name: newAttendee.name,
                    email: newAttendee.email,
                    eventId,
                    createdAt: new Date().toISOString(),
                };

                queryClient.setQueryData<Event>(QUERY_KEYS.EVENT(eventId), {
                    ...previousEvent,
                    attendees: [optimisticAttendee, ...previousEvent.attendees],
                    _count: {
                        attendees: previousEvent._count.attendees + 1,
                    },
                });
            }

            return { previousEvent };
        },
        onSuccess: () => {
            form.reset();
            toast.success(TOAST_MESSAGES.ATTENDEE_REGISTERED);
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.EVENT(eventId) });
        },
        onError: (error: Error, _, context) => {
            if (context?.previousEvent) {
                queryClient.setQueryData(
                    QUERY_KEYS.EVENT(eventId),
                    context.previousEvent
                );
            }
            toast.error(error.message);
        },
    });

    const onSubmit = (data: AttendeeFormData) => {
        mutation.mutate(data);
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Register for Event</CardTitle>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>{FORM_LABELS.NAME}</FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder={FORM_PLACEHOLDERS.NAME}
                                            disabled={isFull}
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>{FORM_LABELS.EMAIL}</FormLabel>
                                    <FormControl>
                                        <Input
                                            type="email"
                                            placeholder={FORM_PLACEHOLDERS.EMAIL}
                                            disabled={isFull}
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button
                            type="submit"
                            disabled={mutation.isPending || isFull}
                            className="w-full"
                        >
                            {isFull
                                ? "Event Full"
                                : mutation.isPending
                                    ? "Registering..."
                                    : "Register"}
                        </Button>
                    </form>
                </Form>
            </CardContent>
        </Card>
    );
}
