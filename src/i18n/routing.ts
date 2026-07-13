import { defineRouting } from "next-intl/routing";

/** Locales and routing strategy. `/pt` is the default; prefixes are always shown. */
export const routing = defineRouting({
  locales: ["pt", "en"],
  defaultLocale: "pt",
  localePrefix: "always",
});

export type Locale = (typeof routing.locales)[number];
