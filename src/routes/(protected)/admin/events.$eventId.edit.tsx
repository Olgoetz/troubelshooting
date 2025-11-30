import { eventsService } from "@/lib/services/eventsService";
import { Button } from "@/components/ui/button";
import { createFileRoute, Link } from "@tanstack/react-router";
import { prodError } from "@/lib/client-logger";
import { EventForm } from "@/components/forms";

const ErrorComponent = () => {
  return (
    <div className="flex items-center justify-center">
      <div className="bg-card rounded-lg p-8 border max-w-md w-full mx-4">
        <div className="text-center">
          <div className="text-6xl mb-4">⚠️</div>
          <h2 className="text-xl font-semibold mb-2">Event nicht gefunden</h2>
          <p className="text-muted-foreground mb-6">
            Das Event konnte nicht geladen werden. Es wurde möglicherweise
            gelöscht oder Sie haben keine Berechtigung darauf zuzugreifen.
          </p>
          <div className="flex flex-col gap-y-4">
            <Link to="/admin/events">
              <Button className="w-full bg-pink hover:bg-pink/90">
                ← Zurück zu Events
              </Button>
            </Link>
            <Link to="/admin">
              <Button variant="outline" className="w-full">
                Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
export const Route = createFileRoute("/(protected)/admin/events/$eventId/edit")(
  {
    loader: async ({ params: { eventId } }) => {
      console.log("Loading event with ID:", eventId);
      const event = await eventsService.getEventById({ data: { eventId } });
      return { event };
    },
    errorComponent: ErrorComponent,
    component: EditEventComponent,
  }
);

function EditEventComponent() {
  const { event } = Route.useLoaderData();
  const { eventId } = Route.useParams();
  return (
    <div className="max-w-2xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Event bearbeiten</h1>
        <p className="text-muted-foreground mt-2">
          Bearbeite <span className="font-bold">{event?.title}</span>
        </p>
      </div>

      <EventForm event={event} eventId={eventId} type="edit" />
    </div>
  );
}
