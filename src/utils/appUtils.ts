import camelcaseKeys from "camelcase-keys";
import type { ClassValue } from "clsx";
import { clsx } from "clsx";
import md5 from "md5";
import snakecaseKeys from "snakecase-keys";
import { twMerge } from "tailwind-merge";
import { UserType } from "@/types/auth";

/**
 * Returns the display name based on firstName, lastName, or email.
 */
export function getDisplayName(
  firstName?: string,
  lastName?: string,
  email?: string,
): string {
  if (firstName && lastName) {
    return `${firstName} ${lastName}`;
  }
  if (firstName) {
    return firstName;
  }
  if (lastName) {
    return lastName;
  }
  return email || "Unknown User";
}

/**
 * Redirects the user to the appropriate path based on their role.
 */
export function redirectByRole(role: UserType): string {
  switch (role) {
    case UserType.DIVING_USER:
      return "diving";
    case UserType.ADMIN:
    case UserType.SUPER_ADMIN:
    default:
      return "admin";
  }
}

/**
 * Utility function for merging Tailwind CSS classes
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Hash string using MD5
 */
export function hashMD5(input: string): string {
  return md5(input);
}

/**
 * Convert object keys to snake_case
 */
export function toSnakeCase<T extends Record<string, unknown>>(obj: T): T {
  if (obj instanceof FormData) {
    return obj;
  }

  if (obj === null || typeof obj !== "object") {
    return obj;
  }

  if (Array.isArray(obj)) {
    return obj.map(toSnakeCase) as unknown as T;
  }

  return snakecaseKeys(obj, { deep: true }) as T;
}

/**
 * Convert object keys to camelCase
 */
export function toCamelCase<T extends Record<string, unknown>>(obj: T): T {
  if (obj === null || typeof obj !== "object") {
    return obj;
  }

  if (Array.isArray(obj)) {
    return obj.map(toCamelCase) as unknown as T;
  }

  return camelcaseKeys(obj, { deep: true }) as T;
}
