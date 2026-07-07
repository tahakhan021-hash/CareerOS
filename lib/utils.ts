import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function daysBetween(start: string, end = new Date()) {
  const s = new Date(start).getTime();
  const e = end.getTime();
  return Math.max(0, Math.ceil((e - s) / (1000 * 60 * 60 * 24)));
}
