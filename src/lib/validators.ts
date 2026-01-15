import { z } from "zod";
import { LIMITS } from "./constants";

export const eventSchema = z.object({
    title: z
        .string()
        .min(LIMITS.TITLE_MIN, "Title is required")
        .max(LIMITS.TITLE_MAX, `Title must be at most ${LIMITS.TITLE_MAX} characters`),
    description: z
        .string()
        .max(LIMITS.DESCRIPTION_MAX, `Description must be at most ${LIMITS.DESCRIPTION_MAX} characters`),
    date: z.string().min(1, "Date is required"),
    capacity: z
        .number()
        .int("Capacity must be a whole number")
        .min(LIMITS.MIN_CAPACITY, `Capacity must be at least ${LIMITS.MIN_CAPACITY}`)
        .max(LIMITS.MAX_CAPACITY, `Capacity must be at most ${LIMITS.MAX_CAPACITY}`),
});

export const attendeeSchema = z.object({
    name: z
        .string()
        .min(LIMITS.NAME_MIN, "Name is required")
        .max(LIMITS.NAME_MAX, `Name must be at most ${LIMITS.NAME_MAX} characters`),
    email: z.string().email("Invalid email address"),
});

export type EventFormData = z.infer<typeof eventSchema>;
export type AttendeeFormData = z.infer<typeof attendeeSchema>;
