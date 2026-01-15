import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
    return (
        <main className="min-h-screen bg-background">
            <div className="container mx-auto px-4 py-8 max-w-6xl">
                <Skeleton className="h-10 w-48 mb-2" />
                <Skeleton className="h-6 w-64 mb-8" />
                <div className="grid gap-8 lg:grid-cols-3">
                    <div className="lg:col-span-1">
                        <Skeleton className="h-96 w-full" />
                    </div>
                    <div className="lg:col-span-2">
                        <Skeleton className="h-8 w-48 mb-4" />
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
                            {Array.from({ length: 4 }).map((_, i) => (
                                <Skeleton key={i} className="h-40 w-full" />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
