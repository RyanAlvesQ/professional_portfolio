import { ArrowUp } from "lucide-react";
import { useTranslations } from "next-intl";
import { SITE } from "@/shared/config/site";
import { SocialLinks } from "@/shared/components/SocialLinks";

export function Footer() {
  const t = useTranslations("footer");
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6 md:flex-row md:items-end md:justify-between lg:px-8">
        <div className="space-y-2">
          <p className="font-display text-xl font-semibold tracking-tight text-foreground">
            {SITE.name}
          </p>
          <p className="text-sm text-muted">{t("tagline")}</p>
          <p className="text-sm text-muted">{t("rights", { year, name: SITE.name })}</p>
        </div>

        <div className="flex flex-col items-start gap-4 md:items-end">
          <SocialLinks />
          <a
            href="#main"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors duration-200 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background cursor-pointer"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
            {t("backToTop")}
          </a>
        </div>
      </div>
    </footer>
  );
}
