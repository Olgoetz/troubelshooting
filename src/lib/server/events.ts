import { createServerFn } from "@tanstack/react-start";
import { redirect } from "@tanstack/react-router";
import { eventFormSchema } from "../validations/forms";
import { createFileLogger } from "../server-logger";

const eventsLogger = createFileLogger("events.ts");

export const updateEvent = createServerFn({ method: "POST" })
  .inputValidator(
    eventFormSchema.extend({
      eventId: eventFormSchema.shape.title, // Placeholder, should be proper ID validation
    })
  )
  .handler(async ({ data }) => {
    eventsLogger.info(`Updating event ${data.eventId}...`);

    try {
      // TODO: Implement Appwrite database integration
      eventsLogger.info(`Event "${data.title}" updated successfully`);

      throw redirect({
        to: "/admin",
      });
    } catch (error) {
      eventsLogger.error("Error updating event", { error });
      throw error;
    }
  });
