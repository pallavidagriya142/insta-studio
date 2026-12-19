// Language settings shared by the whole app.

export const locales = ["en", "hi"] as const;
export type Locale = (typeof locales)[number];

// Used when we can't tell what language the visitor prefers.
export const defaultLocale: Locale = "en";

// The browser remembers the chosen language in this cookie (for one year).
export const LOCALE_COOKIE = "NEXT_LOCALE";
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (locales as readonly string[]).includes(value);
}
