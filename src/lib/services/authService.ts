import { createServerFn } from "@tanstack/react-start";
import { adminLoginFormSchema } from "../validations/forms";
import { createAdminClient, createSessionClient } from "../appwrite/server";
import { getCookie, setCookie, useSession } from "@tanstack/react-start/server";
import { Models, Query } from "node-appwrite";
import { redirect } from "@tanstack/react-router";
import { devDebug, devLog } from "../client-logger";
import { serverConfig } from "../server-config";
import { get } from "http";
import { Users } from "../../../types/appwrite";

const createAdminSession = createServerFn({ method: "POST" })
  .inputValidator(adminLoginFormSchema)
  .handler(async ({ data }) => {
    const { email, password } = data;
    const { account } = createAdminClient();

    try {
      const session = await account.createEmailPasswordSession({
        email,
        password,
      });

      setCookie("appwrite-session", session.secret, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production" ? true : false,
        sameSite: "strict",
        maxAge: 60 * 60 * 24 * 30, // 30 days
        path: "/",
      });
    } catch (error) {
      console.log(process.env.NODE_ENV);
      devLog(
        "SERVER",
        "authService.ts/createAdminSession",
        "Login failed",
        error
      );
      throw Error("Invalid email or password");
    }

    // Only redirect on successful login
    throw redirect({
      to: "/admin",
    });
  });

const getLoggedInUser = createServerFn({ method: "GET" }).handler(async () => {
  try {
    const session = getCookie("appwrite-session");
    if (!session) {
      devLog(
        "SERVER",
        "authService.ts/getLoggedInUser",
        "No session cookie found"
      );
      return null;
    }

    const { account } = createSessionClient(session);
    const user: Models.User = await account.get();
    // devDebug(
    //   "SERVER",
    //   "authService.ts/getLoggedInUser",
    //   "User successfully fetched: ",
    //   user
    // );

    return { session, user };
  } catch (error) {
    devLog(
      "SERVER",
      "authService.ts/getLoggedInUser",
      "Error fetching session cookie",
      error
    );
    return null;
  }
});

const getUserId = async (session: string, user: Models.User) => {
  try {
    const { tablesDB } = createSessionClient(session);
    const users = await tablesDB.listRows<Users>({
      databaseId: serverConfig.appWrite.database.id,
      tableId: serverConfig.appWrite.database.usersTableId,
      queries: [Query.equal("authId", user.$id)],
    });

    if (users.total === 0) {
      throw new Error("User row not found");
    }

    const userId: string = users.rows[0].$id;
    return userId;
  } catch (error) {
    devDebug(
      "SERVER",
      "authService.ts/getUserId",
      "Error fetching user ID",
      error
    );
    throw new Error("Failed to get user id");
  }
};

const checkIsAdmin = async (user: Models.User) => {
  const labels = user.labels;
  return labels.includes("admin");
};

export const authService = {
  createAdminSession,
  checkIsAdmin,
  getUserId,
  getLoggedInUser,
};
