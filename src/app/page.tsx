import { EventForm } from "@/components/event-form";
import { EventList } from "@/components/event-list";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <header className="mb-8">
          <h1 className="text-4xl font-bold tracking-tight">MeraEvents</h1>
          <p className="text-muted-foreground mt-2">
            Create and manage events with ease
          </p>
        </header>

        <div className="grid gap-8 lg:grid-cols-3">
          <aside className="lg:col-span-1">
            <EventForm />
          </aside>
          <section className="lg:col-span-2">
            <h2 className="text-2xl font-semibold mb-4">Upcoming Events</h2>
            <EventList />
          </section>
        </div>
      </div>
    </main>
  );
}
