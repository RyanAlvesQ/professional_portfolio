"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { NAV_LINKS, SITE } from "@/shared/config/site";
import { LanguageSwitcher } from "@/shared/components/LanguageSwitcher";
import { cn } from "@/shared/lib/cn";

const MOBILE_MENU_ID = "mobile-menu";

export function Header() {
  const t = useTranslations("nav");
  const [isOpen, setIsOpen] = useState(false);

  const close = useCallback(() => setIsOpen(false), []);

  // Close the mobile menu on Escape.
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, close]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 md:h-24 lg:px-8">
        <Link
          href="/"
          aria-label={t("home")}
          className="inline-flex shrink-0 items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <Image
            src="/brand/signature.png"
            alt={SITE.name}
            width={1807}
            height={870}
            priority
            className="h-14 w-auto sm:h-16 md:h-20"
          />
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          <nav aria-label={t("projects")} className="hidden md:block">
            <ul className="flex items-center gap-1">
              {NAV_LINKS.map(({ key, href }) => (
                <li key={key}>
                  <a
                    href={href}
                    className="inline-flex items-center rounded-md px-3 py-2 text-sm font-medium text-muted transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    {t(key)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <LanguageSwitcher />

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-controls={MOBILE_MENU_ID}
            aria-label={isOpen ? t("closeMenu") : t("openMenu")}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-surface text-foreground transition-colors duration-200 hover:border-primary/70 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background md:hidden cursor-pointer"
          >
            {isOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div
        id={MOBILE_MENU_ID}
        hidden={!isOpen}
        className="border-t border-border bg-background md:hidden"
      >
        <nav aria-label={t("projects")}>
          <ul className="mx-auto flex max-w-6xl flex-col px-4 py-2 sm:px-6">
            {NAV_LINKS.map(({ key, href }) => (
              <li key={key}>
                <a
                  href={href}
                  onClick={close}
                  className={cn(
                    "flex min-h-[44px] items-center rounded-md px-2 py-3 text-base font-medium text-muted",
                    "transition-colors duration-200 hover:text-foreground focus-visible:outline-none",
                    "focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  )}
                >
                  {t(key)}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
