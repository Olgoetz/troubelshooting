import { AdminLoginFormData } from "@/types/forms";
import { useForm } from "@tanstack/react-form";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel, FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { adminLoginFormSchema } from "@/lib/validations/forms";

import { toast } from "sonner";

import { useServerFn } from "@tanstack/react-start";
import { authService } from "@/lib/services/authService";
import { ca } from "zod/v4/locales";

export function AdminLoginForm() {
  const login = useServerFn(authService.createAdminSession);

  // TanStack Form setup
  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
    } as AdminLoginFormData,

    onSubmit: async ({ value }) => {
      try {
        await login({ data: value });
      } catch (error) {
        toast.error("Fehler beim Anmelden", {
          description:
            "Bitte überprüfe deine Anmeldedaten und versuche es erneut.",
        });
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
      {/* {error && (
        <div className="bg-destructive/10 border border-destructive/50 text-destructive px-4 py-3 rounded-lg">
          {error}
        </div>
      )} */}

      <div className="grid grid-cols-1 gap-4">
        {/* Email Field */}
        <form.Field
          name="email"
          validators={{
            onChange: adminLoginFormSchema.shape.email,
          }}
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;
            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>E-Mail</FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  type="email"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  placeholder="Deine E-Mail-Adresse"
                  className={isInvalid ? "border-destructive" : ""}
                  aria-invalid={isInvalid}
                />
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            );
          }}
        />
        {/* Password Field */}
        <form.Field
          name="password"
          validators={{
            onChange: adminLoginFormSchema.shape.password,
          }}
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid;
            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Password</FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  type="password"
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
      </div>

      <Button type="submit" className="w-full bg-pink hover:bg-pink/90">
        Anmelden
      </Button>
    </form>
  );
}
