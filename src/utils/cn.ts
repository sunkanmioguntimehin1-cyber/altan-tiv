// lib/utils.ts  (or src/lib/utils.ts)

import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * cn = className helper
 * Combines clsx (for conditional classes) + tailwind-merge (to remove conflicting Tailwind classes)
 * Example: cn("p-4", isActive && "bg-blue-500", "rounded-lg")
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
