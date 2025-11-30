import { Button } from "@/components/ui/button";
import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/(protected)/admin/")({
  component: AdminComponent,
});
function AdminComponent() {
  const { user } = Route.useRouteContext();
  let events: Event[] = [];
  let stats = {
    totalEvents: 0,
    publishedEvents: 0,
    draftEvents: 0,
  };
  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div>
        <h1 className="text-3xl font-bold">Willkommen zurück, {user?.name}!</h1>
        <p className="text-muted-foreground mt-2">
          Hier ist eine Übersicht über deine Fitness-Plattform
        </p>
      </div>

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
          <h2 className="text-xl font-semibold">Neueste Events</h2>
          <Link to="/admin/events">
            <Button variant="outline" size="sm">
              Alle anzeigen
            </Button>
          </Link>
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
            {/* {events.map((event) => (
              <div
                key={event.$id}
                className="flex items-center justify-between p-4 border rounded-lg"
              >
                <div>
                  <h3 className="font-medium">{event.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {new Date(event.date).toLocaleDateString("de-DE")} •{" "}
                    {event.location}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <span
                    className={`px-2 py-1 rounded-full text-xs ${
                      event.status === "published"
                        ? "bg-green-100 text-green-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {event.status === "published"
                      ? "Veröffentlicht"
                      : "Entwurf"}
                  </span>
                  <Link to={`/admin/events/${event.$id}`}>
                    <Button variant="outline" size="sm">
                      Bearbeiten
                    </Button>
                  </Link>
                </div>
              </div>
            ))} */}
          </div>
        )}
      </div>
    </div>
  );
}
