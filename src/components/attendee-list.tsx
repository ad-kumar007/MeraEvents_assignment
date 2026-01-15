import { EMPTY_STATES } from "@/lib/constants";

interface Attendee {
    id: string;
    name: string;
    email: string;
    createdAt: string;
}

interface AttendeeListProps {
    attendees: Attendee[];
}

export function AttendeeList({ attendees }: AttendeeListProps) {
    if (attendees.length === 0) {
        return (
            <div className="text-center py-6 text-muted-foreground">
                {EMPTY_STATES.NO_ATTENDEES}
            </div>
        );
    }

    return (
        <div className="space-y-2">
            {attendees.map((attendee) => (
                <div
                    key={attendee.id}
                    className="flex items-center gap-3 p-3 border rounded-lg"
                >
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-medium">
                        {attendee.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                        <p className="font-medium">{attendee.name}</p>
                        <p className="text-sm text-muted-foreground">{attendee.email}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}
