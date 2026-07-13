"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/shared/lib/cn";

const LABEL_KEY = { pt: "pt", en: "en" } as const;
const ARIA_KEY = { pt: "switchToPt", en: "switchToEn" } as const;

/**
 * Text-only PT / EN switcher (no flags — flags don't represent languages).
 * Switching preserves the current route and scroll position.
 */
export function LanguageSwitcher() {
  const t = useTranslations("languageSwitcher");
  const activeLocale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  return (
    <div
      role="group"
      aria-label={t("label")}
      className="inline-flex items-center rounded-lg border border-border bg-surface p-0.5"
    >
      {routing.locales.map((locale) => {
        const isActive = locale === activeLocale;
        return (
          <button
            key={locale}
            type="button"
            onClick={() => router.replace(pathname, { locale, scroll: false })}
            aria-label={t(ARIA_KEY[locale])}
            aria-current={isActive ? "true" : undefined}
            disabled={isActive}
            className={cn(
              "inline-flex h-11 min-w-[2.75rem] items-center justify-center rounded-md px-3",
              "text-sm font-semibold transition-colors duration-200 cursor-pointer",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
              "focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
              isActive
                ? "bg-primary text-primary-foreground cursor-default"
                : "text-muted hover:text-foreground",
            )}
          >
            {t(LABEL_KEY[locale])}
          </button>
        );
      })}
    </div>
  );
}
