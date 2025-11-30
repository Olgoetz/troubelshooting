import { Client, Account, Users, TablesDB } from "node-appwrite";
import { serverConfig } from "@/lib/server-config";

const appwriteConfig = serverConfig.appWrite;

// Server-side client for API routes
export function createAdminClient() {
  const client = new Client();

  client
    .setEndpoint(appwriteConfig.endpoint)
    .setProject(appwriteConfig.projectId)
    .setKey(appwriteConfig.apiKey); // Server-side API key

  return {
    account: new Account(client),
    tablesDB: new TablesDB(client),

    users: new Users(client),
  };
}

// Session-based client for server
export function createSessionClient(session: string) {
  const client = new Client();

  client
    .setEndpoint(appwriteConfig.endpoint)
    .setProject(appwriteConfig.projectId)
    .setSession(session);

  return {
    account: new Account(client),
    tablesDB: new TablesDB(client),
    users: new Users(client),
  };
}
