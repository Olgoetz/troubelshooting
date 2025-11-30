import { Button } from "@/components/ui/button";
import { eventsService } from "@/lib/services/eventsService";
import { cn } from "@/lib/utils";
import { createFileRoute, Link, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/(protected)/admin/events/")({
  loader: async () => eventsService.getEvents(),
  component: RouteComponent,
  onError: ({ error }) => {
    // Log the error for debugging/monitoring
    console.error("CLIENT ❌ events.tsx Failed to load events", error);
  },
  errorComponent: ({ error }) => {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <p> {error.message}</p>
      </div>
    );
  },
});

function RouteComponent() {
  const data = Route.useLoaderData();
  const events = data.rows;
  let stats = {
    totalEvents: 0,
    publishedEvents: 0,
    draftEvents: 0,
  };

  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-card rounded-lg p-6 border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Gesamt Events
              </p>
              <p className="text-3xl font-bold">{stats.totalEvents}</p>
            </div>
            <div className="text-4xl">🗓️</div>
          </div>
        </div>

        <div className="bg-card rounded-lg p-6 border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Veröffentlicht
              </p>
              <p className="text-3xl font-bold text-green-600">
                {stats.publishedEvents}
              </p>
            </div>
            <div className="text-4xl">✅</div>
          </div>
        </div>

        <div className="bg-card rounded-lg p-6 border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Entwürfe
              </p>
              <p className="text-3xl font-bold text-yellow-600">
                {stats.draftEvents}
              </p>
            </div>
            <div className="text-4xl">📝</div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-card rounded-lg p-6 border">
        <h2 className="text-xl font-semibold mb-4">Schnellaktionen</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link to="/admin/events/create">
            <Button className="w-full bg-pink hover:bg-pink/90">
              🗓️ Neues Event erstellen
            </Button>
          </Link>
          <Button variant="outline" className="w-full" disabled>
            🏃‍♀️ Neuen Kurs hinzufügen
            <span className="ml-2 text-xs bg-muted px-2 py-1 rounded">
              Bald
            </span>
          </Button>
          <Button variant="outline" className="w-full" disabled>
            👥 Teilnehmer verwalten
            <span className="ml-2 text-xs bg-muted px-2 py-1 rounded">
              Bald
            </span>
          </Button>
          <Button variant="outline" className="w-full" disabled>
            📊 Berichte anzeigen
            <span className="ml-2 text-xs bg-muted px-2 py-1 rounded">
              Bald
            </span>
          </Button>
        </div>
      </div>

      {/* Recent Events */}
      <div className="bg-card rounded-lg p-6 border">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Aktuelle Events</h2>
        </div>

        {events.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <p>Noch keine Events erstellt.</p>
            <Link to="/admin/events/create">
              <Button className="mt-4 bg-pink hover:bg-pink/90">
                Erstes Event erstellen
              </Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {events.map((event) => (
              <div
                key={event.$id}
                className="flex items-center justify-between p-4 border rounded-lg"
              >
                <div>
                  <h3 className="font-medium">{event.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {new Date(event.startDate).toLocaleDateString("de-DE")} •{" "}
                    {event.location}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <span
                    className={cn(
                      "px-2 py-1 rounded-full text-xs",
                      event.status === "published" &&
                        "bg-green-100 text-green-800",
                      event.status === "draft" &&
                        "bg-yellow-100 text-yellow-800",
                      event.status === "cancelled" && "bg-red-100 text-red-800"
                    )}
                  >
                    {event.status === "published" && "Veröffentlicht"}
                    {event.status === "draft" && "Entwurf"}
                    {event.status === "cancelled" && "Abgesagt"}
                  </span>
                  <Link
                    to={`/admin/events/$eventId/edit`}
                    params={{ eventId: event.$id }}
                  >
                    <Button variant="outline" size="sm">
                      Bearbeiten
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
