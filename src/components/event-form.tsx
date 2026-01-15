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
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { eventSchema, type EventFormData } from "@/lib/validators";
import {
    API_ROUTES,
    QUERY_KEYS,
    TOAST_MESSAGES,
    FORM_LABELS,
    FORM_PLACEHOLDERS,
} from "@/lib/constants";

export function EventForm() {
    const queryClient = useQueryClient();

    const form = useForm<EventFormData>({
        resolver: zodResolver(eventSchema),
        defaultValues: {
            title: "",
            description: "",
            date: "",
            capacity: 1,
        },
    });

    const mutation = useMutation({
        mutationFn: async (data: EventFormData) => {
            const response = await fetch(API_ROUTES.EVENTS, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });
            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.error || TOAST_MESSAGES.ERROR_GENERIC);
            }
            return response.json();
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.EVENTS });
            form.reset();
            toast.success(TOAST_MESSAGES.EVENT_CREATED);
        },
        onError: (error: Error) => {
            toast.error(error.message);
        },
    });

    const onSubmit = (data: EventFormData) => {
        mutation.mutate(data);
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Create Event</CardTitle>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <FormField
                            control={form.control}
                            name="title"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>{FORM_LABELS.TITLE}</FormLabel>
                                    <FormControl>
                                        <Input placeholder={FORM_PLACEHOLDERS.TITLE} {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="description"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>{FORM_LABELS.DESCRIPTION}</FormLabel>
                                    <FormControl>
                                        <Textarea
                                            placeholder={FORM_PLACEHOLDERS.DESCRIPTION}
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="date"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>{FORM_LABELS.DATE}</FormLabel>
                                    <FormControl>
                                        <Input type="datetime-local" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="capacity"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>{FORM_LABELS.CAPACITY}</FormLabel>
                                    <FormControl>
                                        <Input
                                            type="number"
                                            min={1}
                                            {...field}
                                            onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button type="submit" disabled={mutation.isPending} className="w-full">
                            {mutation.isPending ? "Creating..." : "Create Event"}
                        </Button>
                    </form>
                </Form>
            </CardContent>
        </Card>
    );
}
