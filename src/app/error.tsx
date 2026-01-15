"use client";

import { Button } from "@/components/ui/button";
import { TOAST_MESSAGES } from "@/lib/constants";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return (
        <main className="min-h-screen bg-background flex items-center justify-center">
            <div className="text-center px-4">
                <h1 className="text-4xl font-bold text-red-500 mb-4">
                    Something went wrong
                </h1>
                <p className="text-muted-foreground mb-6">
                    {error.message || TOAST_MESSAGES.ERROR_GENERIC}
                </p>
                <Button onClick={reset}>Try Again</Button>
            </div>
        </main>
    );
}
