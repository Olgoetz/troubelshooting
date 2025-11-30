import { useForm } from "@tanstack/react-form";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { ContactFormData } from "@/types/forms";
import { sendMessage } from "@/lib/server/contact";
import { contactFormSchema } from "@/lib/validations/forms";

// Contact form schema

export function ContactForm() {
  // TanStack Query mutation for form submission
  const contactMutation = useMutation({
    mutationFn: sendMessage,
    onSuccess: () => {
      toast.success("Nachricht erfolgreich gesendet!", {
        description: "Ich werde mich baild bei dir melden.",
      });
      form.reset();
    },
    onError: (error) => {
      console.error("Contact form submission error:", error);
      toast.error("Fehler beim Senden", {
        description: "Bitte versuche es später erneut.",
      });
    },
  });

  // TanStack Form setup
  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    } as ContactFormData,
    validators: {
      onSubmit: contactFormSchema,
    },
    onSubmit: async ({ value }) => {
      contactMutation.mutate({ data: value });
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
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Name Field */}
        <form.Field
          name="name"
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;
            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Name *</FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  placeholder="Dein vollständiger Name"
                  className={isInvalid ? "border-destructive" : ""}
                  aria-invalid={isInvalid}
                />
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        />

        {/* Email Field */}
        <form.Field
          name="email"
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;
            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>E-Mail *</FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  type="email"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  placeholder="deine@email.de"
                  className={isInvalid ? "border-destructive" : ""}
                  aria-invalid={isInvalid}
                />
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Phone Field */}
        <form.Field
          name="phone"
          children={(field) => (
            <Field>
              <FieldLabel htmlFor={field.name}>Telefon (optional)</FieldLabel>
              <Input
                id={field.name}
                name={field.name}
                type="tel"
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                placeholder="+49 123 456 789"
              />
            </Field>
          )}
        />

        {/* Subject Field */}
        <form.Field
          name="subject"
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;
            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Betreff *</FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  placeholder="Worum geht es?"
                  className={isInvalid ? "border-destructive" : ""}
                  aria-invalid={isInvalid}
                />
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        />
      </div>

      {/* Message Field */}
      <form.Field
        name="message"
        children={(field) => {
          const isInvalid =
            field.state.meta.isTouched && !field.state.meta.isValid;
          return (
            <Field data-invalid={isInvalid}>
              <FieldLabel htmlFor={field.name}>Nachricht *</FieldLabel>
              <Textarea
                id={field.name}
                name={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                placeholder="Erzähl mir, wie ich dir helfen kann..."
                rows={5}
                className={isInvalid ? "border-destructive" : ""}
                aria-invalid={isInvalid}
              />
              {isInvalid && <FieldError errors={field.state.meta.errors} />}
            </Field>
          );
        }}
      />

      <Button
        type="submit"
        disabled={contactMutation.isPending || form.state.isSubmitting}
        className="w-full bg-pink hover:bg-pink/90"
      >
        {contactMutation.isPending || form.state.isSubmitting
          ? "Wird gesendet..."
          : "Nachricht senden"}
      </Button>
    </form>
  );
}
