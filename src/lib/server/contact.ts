import { createServerFn } from "@tanstack/react-start";
import { contactFormSchema } from "../validations/forms";

export const sendMessage = createServerFn({ method: "POST" })
  .inputValidator(contactFormSchema)
  .handler(async ({ data }) => {
    // Server-only logic
    console.log("Received contact form data:", data);
    return { success: true };
  });
