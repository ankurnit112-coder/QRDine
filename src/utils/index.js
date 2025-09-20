import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge multiple class names and ensure there are no Tailwind CSS conflicts
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

/**
 * Create a URL for a given page name
 */
export function createPageUrl(pageName) {
  if (!pageName) return "/";
  if (pageName === "Home") return "/";
  return `/${pageName.toLowerCase()}`;
}