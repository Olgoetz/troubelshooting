import { createServerFn } from "@tanstack/react-start";
import { redirect } from "@tanstack/react-router";
import { createSessionClient } from "../appwrite/server";
import { serverConfig } from "../server-config";
import { Events, EventsStatus } from "../../../types/appwrite";
import { devDebug, devLog, prodError } from "../client-logger";
import { authAdminMiddleware } from "../middleware";
import { eventFormSchema } from "../validations/forms";
import { Query } from "node-appwrite";
import { z } from "zod";

const getEvents = createServerFn({ method: "GET" })
  .middleware([authAdminMiddleware])
  .handler(async ({ context }) => {
    try {
      const { session, user } = context;
      const { tablesDB } = createSessionClient(session);
      const events = await tablesDB.listRows<Events>({
        databaseId: serverConfig.appWrite.database.id,
        tableId: serverConfig.appWrite.database.eventsTableId,
        queries: [Query.equal("userId", user.userId)],
      });
      return events;
    } catch (error) {
      prodError("SERVER", "eventsService.tsx", "Error fetching events", error);
      // Return empty result instead of rethrowing
      throw Error("Failed to load events");
    }
  });

const getEventById = createServerFn({ method: "GET" })
  .middleware([authAdminMiddleware])
  .inputValidator((data: { eventId: string }) => {
    return data;
  })
  .handler(async ({ context, data }) => {
    const { session, user } = context;
    const { eventId } = data;

    const { tablesDB } = createSessionClient(session);
    try {
      const response = await tablesDB.getRow<Events>({
        databaseId: serverConfig.appWrite.database.id,
        tableId: serverConfig.appWrite.database.eventsTableId,
        rowId: eventId,
      });

      const event = {
        ...response,
        description: response.description ?? undefined,
        bookingLink: response.bookingLink ?? undefined,
        imageUrl: response.imageUrl ?? undefined,
      };

      return event;
    } catch (error) {
      prodError(
        "SERVER",
        "eventsService.ts/getEventById",
        "Failed to load event for editing",
        error
      );
      throw Error("Event not found");
    }
  });

const createEvent = createServerFn({ method: "POST" })
  .middleware([authAdminMiddleware])
  .inputValidator(eventFormSchema)
  .handler(async ({ data, context }) => {
    devLog("SERVER", "eventsService.ts", `Creating event ${data.title}...`);
    const { session, user } = context;
    const { tablesDB } = createSessionClient(session);

    try {
      const event = await tablesDB.createRow<Events>({
        databaseId: serverConfig.appWrite.database.id,
        tableId: serverConfig.appWrite.database.eventsTableId,
        data: {
          ...data,
          userId: user.userId, // STILL AN ERROR HERE
          status: data.status as EventsStatus,
        },
      });
      throw redirect({
        to: "/admin",
      });
    } catch (error) {
      prodError("SERVER", "eventsService.ts", "Error creating event", error);
    }
  });

const updateEvent = createServerFn({ method: "POST" })
  .middleware([authAdminMiddleware])
  .inputValidator(
    eventFormSchema.extend({
      eventId: z.string(),
    })
  )
  .handler(async ({ data, context }) => {
    devLog("SERVER", "eventsService.ts", `Updating event ${data.eventId}...`);
    const { eventId, ...updateData } = data;
    console.log("Update data:", updateData);

    try {
      const { session, user } = context;
      const { tablesDB } = createSessionClient(session);

      // First, verify the user owns this event before updating
      // const existingEvents = await tablesDB.listRows<Events>({
      //   databaseId: serverConfig.appWrite.database.id,
      //   tableId: serverConfig.appWrite.database.eventsTableId,
      //   queries: [
      //     Query.equal("userId", user.userId),
      //     Query.equal("$id", data.eventId),
      //   ],
      // });

      // if (existingEvents.rows.length === 0) {
      //   throw Error("Event not found or access denied");
      // }

      await tablesDB.updateRow<Events>({
        databaseId: serverConfig.appWrite.database.id,
        tableId: serverConfig.appWrite.database.eventsTableId,
        rowId: data.eventId,

        data: {
          ...updateData,
          status: updateData.status as EventsStatus,
        },
      });
    } catch (error) {
      prodError("SERVER", "eventsService.ts", "Error updating event", error);
      throw Error("Failed to update event");
    }
  });

export const eventsService = {
  getEvents,
  getEventById,
  createEvent,
  updateEvent,
};
