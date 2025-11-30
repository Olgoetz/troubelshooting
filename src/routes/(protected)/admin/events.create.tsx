import { createFileRoute } from "@tanstack/react-router";
import { EventForm } from "@/components/forms";
import { toast } from "sonner";
import { devDebug, prodError } from "@/lib/client-logger";
export const Route = createFileRoute("/(protected)/admin/events/create")({
  component: RouteComponent,
  onError: ({ error }) => {
    prodError(
      "CLIENT",
      "events.create.tsx",
      "Failed to load create event page",
      error
    );
    toast.error("Fehler beim Erstellen des Events", {
      description: "Bitte versuche es erneut.",
    });
  },
  errorComponent: ({ error }) => {
    // Render an error messagel
    return <div>{error.message}</div>;
  },
});

function RouteComponent() {
  return (
    <div className="max-w-2xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Neues Event erstellen</h1>
        <p className="text-muted-foreground mt-2">Erstelle ein neues Event</p>
      </div>

      <EventForm />
    </div>
  );
}
