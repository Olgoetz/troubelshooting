import { createMiddleware } from "@tanstack/react-start";
import { getCookie } from "@tanstack/react-start/server";
import { redirect } from "@tanstack/react-router";
import { devLog } from "./client-logger";
import { authService } from "./services/authService";

export const authAdminMiddleware = createMiddleware().server(
  async ({ next }) => {
    const response = await authService.getLoggedInUser();

    if (!response) {
      throw redirect({
        to: "/admin/login",
      });
    }
    const { session, user } = response;

    if (!session) {
      throw redirect({
        to: "/admin/login",
      });
    }

    const isAdmin = await authService.checkIsAdmin(user);
    console.log("Is Admin:", isAdmin);
    if (!isAdmin) {
      throw redirect({
        to: "/admin/login",
      });
    }

    const userId = await authService.getUserId(session, user);

    const userWithId = { ...user, userId };

    return await next({
      context: { session, user: userWithId, admin: true },
    });
  }
);
