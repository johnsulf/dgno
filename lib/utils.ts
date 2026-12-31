import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** "2026-12-31" -> "31. desember 2026" */
export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("nb-NO", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
