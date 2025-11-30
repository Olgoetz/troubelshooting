import * as z from "zod";
import { EventsStatus } from "@/types/client";

export const adminLoginFormSchema = z.object({
  email: z.email({ message: "Gültige E-Mail ist erforderlich" }),
  password: z.string().min(1, "Passwort ist erforderlich"),
});

export const contactFormSchema = z.object({
  name: z.string().min(1, "Name ist erforderlich"),
  email: z.email("Ungültige E-Mail-Adresse"),
  phone: z.string().optional(),
  subject: z.string().min(1, "Betreff ist erforderlich"),
  message: z.string().min(10, "Nachricht muss mindestens 10 Zeichen lang sein"),
});

export const eventFormSchema = z.object({
  title: z.string().min(1, "Event Titel ist erforderlich"),
  description: z.string().nullish(),
  startDate: z.string().min(1, "Startdatum ist erforderlich"),
  endDate: z.string().min(1, "Enddatum ist erforderlich"),
  location: z.string().min(1, "Ort ist erforderlich"),
  status: z.nativeEnum(EventsStatus),
  bookingLink: z.url("Ungültige URL").nullish(),
  imageUrl: z.url("Ungültige URL").nullish(),
});
