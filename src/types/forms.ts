import z from "zod";
import {
  adminLoginFormSchema,
  contactFormSchema,
  eventFormSchema,
} from "@/lib/validations/forms";

export type AdminLoginFormData = z.infer<typeof adminLoginFormSchema>;

export type ContactFormData = z.infer<typeof contactFormSchema>;

export type EventFormData = z.infer<typeof eventFormSchema>;

export type EventFormProps =
  | {
      type: "create";
      event?: undefined;
      eventId?: undefined;
    }
  | {
      type: "edit";
      event: EventFormData;
      eventId: string;
    };
