import { ContactForm } from "@/components/forms";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/kontakt")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="max-w-3xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">Kontakt</h1>
        <p className="text-lg text-muted-foreground">
          Hast du Fragen zu meinen Kursen oder Events? Ich freue mich auf deine
          Nachricht!
        </p>
      </div>

      {/* Contact Info */}
      <div className="bg-card rounded-lg p-6 space-y-4">
        <h2 className="text-xl font-semibold">Weitere Kontaktmöglichkeiten</h2>
        <div className="space-y-2 text-sm">
          <p>
            <strong>E-Mail:</strong> michaela@fitness-platform.de
          </p>
          <p>
            <strong>Telefon:</strong> +49 123 456 789
          </p>
          <p>
            <strong>Instagram:</strong> @michaela_fitness
          </p>
        </div>
      </div>

      {/* Contact Form */}
      <div className="bg-card rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-6">
          Schreib mir eine Nachricht
        </h2>

        <ContactForm />

        {/* Additional Info */}
        <div className="text-center text-sm text-muted-foreground mt-4">
          <p>
            Ich antworte in der Regel innerhalb von 24 Stunden. Bei dringenden
            Fragen kannst du mich auch direkt anrufen.
          </p>
        </div>
      </div>
    </div>
  );
}
