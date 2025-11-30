import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Create a console logger for quick use that logs to the browser console
export const browserLogger = (lvl: string, msg: string, file: string) => {
  const timestamp = new Date().toISOString();
  switch (lvl) {
    case "info":
      console.info[`[${timestamp}] [${file}] ${msg}`];
      break;
    case "warn":
      console.warn[`[${timestamp}] [${file}] ${msg}`];
      break;
    case "error":
      console.error[`[${timestamp}] [${file}] ${msg}`];
      break;
    default:
      console.log[`[${timestamp}] [${file}] ${msg}`];
  }
};
