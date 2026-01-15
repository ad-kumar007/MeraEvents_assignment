import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { TOAST_MESSAGES } from "@/lib/constants";

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const event = await prisma.event.findUnique({
            where: { id },
            include: {
                attendees: {
                    orderBy: { createdAt: "desc" },
                },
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

        return NextResponse.json(event);
    } catch {
        return NextResponse.json(
            { error: TOAST_MESSAGES.ERROR_GENERIC },
            { status: 500 }
        );
    }
}
