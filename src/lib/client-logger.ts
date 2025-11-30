const isDevelopment = process.env.NODE_ENV === "development";

const logFormat = (
  type: string,
  level: string,
  context: string,
  message: string
) => {
  return `[${type}] [${level}] (${context}) ${message}`;
};

export const devLog = (
  type: string,
  context: string,
  message: string,
  ...args: any[]
): void => {
  if (isDevelopment) {
    console.log(logFormat(type, "info", context, message), ...args);
  }
};

export const devDebug = (
  type: string,
  context: string,
  message: string,
  ...args: any[]
): void => {
  if (isDevelopment) {
    console.debug(`🐛 ${logFormat(type, "debug", context, message)}`, ...args);
  }
};

export const devSuccess = (
  type: string,
  context: string,
  message: string,
  ...args: any[]
): void => {
  if (isDevelopment) {
    console.log(`✅ ${logFormat(type, "success", context, message)}`, ...args);
  }
};

export const prodError = (
  type: string,
  context: string,
  message: string,
  ...args: any[]
): void => {
  console.error(`❌ ${logFormat(type, "error", context, message)}`, ...args);

  // TODO: Add Sentry integration here
  // Sentry.captureException(error, { extra: { type, context, message } });
};
