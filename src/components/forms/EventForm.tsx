import { useForm } from "@tanstack/react-form";
import { Field, FieldLabel, FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { EventFormData, EventFormProps } from "@/types/forms";
import { eventFormSchema } from "@/lib/validations/forms";
import { eventsService } from "@/lib/services/eventsService";
import { toast } from "sonner";
import { Save, ArrowLeft } from "lucide-react";
import { useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";

export function EventForm({ event, eventId, type = "create" }: EventFormProps) {
  const eventFn = useServerFn(
    type === "create" ? eventsService.createEvent : eventsService.updateEvent
  );
  const router = useRouter();
  // TanStack Form setup
  const form = useForm({
    defaultValues: {
      title: event?.title || "",
      description: event?.description,
      startDate: event?.startDate
        ? new Date(event.startDate).toISOString().split("T")[0]
        : "",
      endDate: event?.endDate
        ? new Date(event.endDate).toISOString().split("T")[0]
        : "",
      location: event?.location,
      status: event?.status,
      bookingLink: event?.bookingLink || undefined,
      imageUrl: event?.imageUrl || undefined,
    } as EventFormData,
    validators: {
      onSubmit: ({ value }) => {
        const result = eventFormSchema.safeParse(value);
        if (!result.success) {
          return result.error.flatten().fieldErrors;
        }
        return;
      },
    },
    onSubmit: async ({ value }) => {
      try {
        if (type === "create") {
          await eventFn({ data: value });
        } else {
          await eventFn({ data: { ...value, eventId: eventId! } });
        }

        toast.success(
          type === "create"
            ? `Event erfolgreich erstellt!`
            : `Event erfolgreich aktualisiert!`
        );
        router.navigate({ to: "/admin/events" });
      } catch (error) {
        console.error("Event form submission error:", error);
        toast.error(
          type === "create"
            ? "Fehler beim Erstellen des Events"
            : "Fehler beim Aktualisieren des Events",
          {
            description: "Bitte versuche es später erneut.",
          }
        );
      }
    },
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        form.handleSubmit();
      }}
      className="space-y-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <form.Field
          name="title"
          validators={{
            onChange: eventFormSchema.shape.title,
          }}
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;
            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Event Titel *</FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  placeholder="z.B. Yoga am Morgen"
                  className={isInvalid ? "border-destructive" : ""}
                  aria-invalid={isInvalid}
                />
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        />
      </div>

      <form.Field
        name="description"
        validators={{
          onChange: eventFormSchema.shape.description,
        }}
        children={(field) => {
          const isInvalid =
            field.state.meta.isTouched && !field.state.meta.isValid;
          return (
            <Field data-invalid={isInvalid}>
              <FieldLabel htmlFor={field.name}>Beschreibung</FieldLabel>
              <Textarea
                id={field.name}
                name={field.name}
                value={field.state.value ?? ""}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                placeholder="Beschreibe dein Event..."
                rows={4}
                className={isInvalid ? "border-destructive" : ""}
                aria-invalid={isInvalid}
              />
              {isInvalid && <FieldError errors={field.state.meta.errors} />}
            </Field>
          );
        }}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <form.Field
          name="startDate"
          validators={{
            onChange: eventFormSchema.shape.startDate,
          }}
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;
            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Start *</FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  type="date"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  className={isInvalid ? "border-destructive" : ""}
                  aria-invalid={isInvalid}
                />
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        />

        <form.Field
          name="endDate"
          validators={{
            onChange: eventFormSchema.shape.endDate,
          }}
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;
            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Ende *</FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  type="date"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  className={isInvalid ? "border-destructive" : ""}
                  aria-invalid={isInvalid}
                />
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        />

        <form.Field
          name="location"
          validators={{
            onChange: eventFormSchema.shape.location,
          }}
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;
            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Ort *</FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  placeholder="z.B. Studio München"
                  className={isInvalid ? "border-destructive" : ""}
                  aria-invalid={isInvalid}
                />
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <form.Field
          name="bookingLink"
          validators={{
            onChange: eventFormSchema.shape.bookingLink,
          }}
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;
            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Buchungslink</FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  type="url"
                  value={field.state.value ?? ""}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  placeholder="https://deine-website.de/buchen"
                  className={isInvalid ? "border-destructive" : ""}
                  aria-invalid={isInvalid}
                />
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        />

        <form.Field
          name="imageUrl"
          validators={{
            onChange: eventFormSchema.shape.imageUrl,
          }}
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;
            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Imagelink</FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  type="url"
                  value={field.state.value as string}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  placeholder="https://deine-website.de/image.jpg"
                  className={isInvalid ? "border-destructive" : ""}
                  aria-invalid={isInvalid}
                />
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        />
      </div>

      <form.Field
        name="status"
        validators={{
          onChange: ({ value }) => {
            if (
              !value ||
              !["draft", "published", "cancelled"].includes(value)
            ) {
              return "Gültiger Status ist erforderlich";
            }
            return undefined;
          },
        }}
        children={(field) => {
          const isInvalid =
            field.state.meta.isTouched && !field.state.meta.isValid;
          return (
            <Field data-invalid={isInvalid}>
              <FieldLabel htmlFor={field.name}>Status *</FieldLabel>
              <select
                id={field.name}
                name={field.name}
                value={field.state.value ?? "draft"}
                onBlur={field.handleBlur}
                onChange={(e) =>
                  field.handleChange(
                    e.target.value as "draft" | "published" | "cancelled"
                  )
                }
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <option value="draft">Entwurf</option>
                <option value="published">Veröffentlicht</option>
                <option value="cancelled">Abgesagt</option>
              </select>
              {isInvalid && (
                <FieldError>{field.state.meta.errors?.[0]}</FieldError>
              )}
            </Field>
          );
        }}
      />

      <div className="flex space-x-4">
        <Button
          type="submit"
          disabled={form.state.isSubmitting}
          className="bg-pink hover:bg-pink/90"
        >
          <Save className="w-4 h-4 mr-2" />
          {form.state.isSubmitting
            ? type === "create"
              ? "Erstelle..."
              : "Speichere..."
            : type === "create"
              ? "Event erstellen"
              : "Event speichern"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => router.history.back()}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Abbrechen
        </Button>
      </div>
    </form>
  );
}
