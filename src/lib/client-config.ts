// Client-side config (safe to expose to browser)
export const clientConfig = {
  appWrite: {
    endpoint: import.meta.env.VITE_APPWRITE_ENDPOINT!,
    projectId: import.meta.env.VITE_APPWRITE_PROJECT_ID!,
  },
  sentry: {
    dsn: import.meta.env.VITE_SENTRY_DSN,
  },
};
