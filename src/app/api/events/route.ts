import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { eventSchema } from "@/lib/validators";
import { TOAST_MESSAGES } from "@/lib/constants";

export async function GET() {
    try {
        const events = await prisma.event.findMany({
            include: {
                _count: {
                    select: { attendees: true },
                },
            },
            orderBy: { createdAt: "desc" },
        });

        return NextResponse.json(events);
    } catch {
        return NextResponse.json(
            { error: TOAST_MESSAGES.ERROR_GENERIC },
            { status: 500 }
        );
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const parsed = eventSchema.safeParse(body);

        if (!parsed.success) {
            return NextResponse.json(
                { error: parsed.error.issues[0]?.message || TOAST_MESSAGES.ERROR_GENERIC },
                { status: 400 }
            );
        }

        const event = await prisma.event.create({
            data: {
                title: parsed.data.title,
                description: parsed.data.description,
                date: new Date(parsed.data.date),
                capacity: parsed.data.capacity,
            },
        });

        return NextResponse.json(event, { status: 201 });
    } catch {
        return NextResponse.json(
            { error: TOAST_MESSAGES.ERROR_GENERIC },
            { status: 500 }
        );
    }
}
