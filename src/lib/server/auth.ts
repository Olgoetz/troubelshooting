import { createServerFn } from "@tanstack/react-start";

import { adminLoginFormSchema } from "../validations/forms";
import { createAdminClient, createSessionClient } from "../appwrite/server";
import { redirect } from "@tanstack/react-router";
import {
  deleteCookie,
  getCookie,
  getRequest,
  setCookie,
} from "@tanstack/react-start/server";
import { set } from "zod";
import * as Sentry from "@sentry/node";
import { createFileLogger } from "@/lib/server-logger";
const authLogger = createFileLogger("auth.ts");
export const createAdminSession = createServerFn({ method: "POST" })
  .inputValidator(adminLoginFormSchema)
  .handler(async ({ data }) => {
    authLogger.info("Creating admin session...");

    const { email, password } = data;
    const { account } = createAdminClient();
    const session = await account.createEmailPasswordSession({
      email,
      password,
    });
    setCookie("appwrite-session", session.secret, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      maxAge: 60 * 60 * 24 * 30, // 30 days
      path: "/",
    });

    authLogger.info(`Admin session created for ${email}`);

    throw redirect({
      to: "/admin",
    });
  });

export const getLoggedInUser = createServerFn({ method: "GET" }).handler(
  async () => {
    authLogger.info("Fetching logged-in user...");
    try {
      const session = getCookie("appwrite-session");
      if (!session) {
        authLogger.info("No session cookie found");
        return null;
      }

      const { account } = createSessionClient(session);
      const user = await account.get();
      authLogger.info(`Logged-in user fetched: ${user.email}`);
      Sentry.logger.info(`User fetched: ${user.email}`);

      return { user };
    } catch (error) {
      authLogger.error("Error fetching session cookie", { error });
      return null;
    }
  }
);

export const deleteSession = createServerFn({ method: "POST" }).handler(
  async () => {
    const session = getCookie("appwrite-session");

    // Try to delete the session from Appwrite, but don't let errors block logout
    if (session) {
      try {
        const { account } = createSessionClient(session);
        await account.deleteSession({ sessionId: "current" });
        authLogger.info("Session deleted from Appwrite");
      } catch (error) {
        authLogger.warn(
          "Could not delete session from Appwrite (user will still be logged out locally)",
          { error }
        );
      }
    }

    // Always delete the local cookie regardless of Appwrite response
    deleteCookie("appwrite-session");
    authLogger.info("Local session cookie deleted");

    // Always redirect to home page
    throw redirect({
      to: "/",
    });
  }
);
// Expire immediately
