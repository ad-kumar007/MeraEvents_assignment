import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { attendeeSchema } from "@/lib/validators";
import { TOAST_MESSAGES } from "@/lib/constants";

export async function POST(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id: eventId } = await params;
        const body = await request.json();
        const parsed = attendeeSchema.safeParse(body);

        if (!parsed.success) {
            return NextResponse.json(
                { error: parsed.error.issues[0]?.message || TOAST_MESSAGES.ERROR_GENERIC },
                { status: 400 }
            );
        }

        const event = await prisma.event.findUnique({
            where: { id: eventId },
            include: {
                _count: {
                    select: { attendees: true },
                },
            },
        });

        if (!event) {
            return NextResponse.json(
                { error: TOAST_MESSAGES.ERROR_EVENT_NOT_FOUND },
                { status: 404 }
            );
        }

        if (event._count.attendees >= event.capacity) {
            return NextResponse.json(
                { error: TOAST_MESSAGES.EVENT_FULL },
                { status: 400 }
            );
        }

        const attendee = await prisma.attendee.create({
            data: {
                name: parsed.data.name,
                email: parsed.data.email,
                eventId,
            },
        });

        return NextResponse.json(attendee, { status: 201 });
    } catch (error) {
        if (
            error instanceof Error &&
            error.message.includes("Unique constraint")
        ) {
            return NextResponse.json(
                { error: TOAST_MESSAGES.ALREADY_REGISTERED },
                { status: 400 }
            );
        }
        return NextResponse.json(
            { error: TOAST_MESSAGES.ERROR_GENERIC },
            { status: 500 }
        );
    }
}
