// if (!process.env.SENTRY_DSN) {
//   throw new Error("SENTRY is missing ");
// }
// Server-side config (sensitive data, Node.js only)
export const serverConfig = {
  appWrite: {
    endpoint:
      process.env.APPWRITE_ENDPOINT || import.meta.env.VITE_APPWRITE_ENDPOINT!,
    projectId:
      process.env.APPWRITE_PROJECT_ID ||
      import.meta.env.VITE_APPWRITE_PROJECT_ID!,
    apiKey: process.env.APPWRITE_API_KEY!, // Server-only, never expose to client
    database: {
      id: process.env.APPWRITE_DATABASE_ID!,
      eventsTableId: process.env.APPWRITE_EVENTS_TABLE_ID!,
      usersTableId: process.env.APPWRITE_USERS_TABLE_ID!,
    },
  },
};
