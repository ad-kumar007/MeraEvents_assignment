// Route paths
export const ROUTES = {
    HOME: "/",
    EVENT_DETAIL: (id: string) => `/events/${id}`,
} as const;

// API endpoints
export const API_ROUTES = {
    EVENTS: "/api/events",
    EVENT: (id: string) => `/api/events/${id}`,
    ATTENDEES: (eventId: string) => `/api/events/${eventId}/attendees`,
} as const;

// Query keys for TanStack Query
export const QUERY_KEYS = {
    EVENTS: ["events"] as const,
    EVENT: (id: string) => ["events", id] as const,
} as const;

// Toast messages
export const TOAST_MESSAGES = {
    EVENT_CREATED: "Event created successfully",
    ATTENDEE_REGISTERED: "Successfully registered for the event",
    EVENT_FULL: "Event has reached maximum capacity",
    ALREADY_REGISTERED: "You are already registered for this event",
    ERROR_GENERIC: "Something went wrong. Please try again.",
    ERROR_EVENT_NOT_FOUND: "Event not found",
} as const;

// Limits
export const LIMITS = {
    TITLE_MIN: 1,
    TITLE_MAX: 100,
    DESCRIPTION_MAX: 500,
    NAME_MIN: 1,
    NAME_MAX: 50,
    MIN_CAPACITY: 1,
    MAX_CAPACITY: 1000,
} as const;

// Form field labels
export const FORM_LABELS = {
    TITLE: "Title",
    DESCRIPTION: "Description",
    DATE: "Date",
    CAPACITY: "Capacity",
    NAME: "Name",
    EMAIL: "Email",
} as const;

// Form placeholders
export const FORM_PLACEHOLDERS = {
    TITLE: "Enter event title",
    DESCRIPTION: "Enter event description",
    NAME: "Enter your name",
    EMAIL: "Enter your email",
} as const;

// Empty state messages
export const EMPTY_STATES = {
    NO_EVENTS: "No events yet. Create your first event!",
    NO_ATTENDEES: "No attendees yet. Be the first to register!",
} as const;
