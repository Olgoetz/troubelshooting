import * as Sentry from "@sentry/node";
import { createLogger, format, transports } from "winston";
import Transport from "winston-transport";

const SentryWinstonTransport = Sentry.createSentryWinstonTransport(Transport);
const logger = createLogger({
  level: process.env.LOG_LEVEL || "info",

  transports: [
    // new SentryWinstonTransport(),
    new transports.Console({
      format: format.combine(
        format.colorize({ all: true }),
        format.errors({ stack: true }),
        format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
        format.align(),
        format.printf(({ timestamp, level, message, file }) => {
          const filename = file ? `${file}` : "unknown";
          return `${timestamp} [${level}] (${filename}) ${message}`;
        })
      ),
    }),
  ],
});

// Helper function to create file-specific loggers
export const createFileLogger = (filename: string) => {
  return logger.child({ file: filename });
};

export { logger };
