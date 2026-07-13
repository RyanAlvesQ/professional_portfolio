import { Mail } from "lucide-react";
import { useTranslations } from "next-intl";
import { getMailtoHref } from "@/shared/config/site";
import { SocialLinks } from "@/shared/components/SocialLinks";
import { buttonVariants } from "@/shared/lib/buttonVariants";

export function ContactSection() {
  const t = useTranslations("contact");

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-border py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">
            03
          </p>
          <h2
            id="contact-heading"
            className="font-display text-3xl font-semibold text-foreground sm:text-4xl"
          >
            {t("title")}
          </h2>
          <p className="mt-4 text-base text-muted sm:text-lg">{t("body")}</p>

          <a
            href={getMailtoHref()}
            aria-label={t("emailAria")}
            className={buttonVariants({
              variant: "primary",
              size: "lg",
              className: "mt-8 w-full sm:w-auto",
            })}
          >
            <Mail className="h-5 w-5" aria-hidden="true" />
            {t("emailCta")}
          </a>

          <SocialLinks className="mt-8 justify-center" />
        </div>
      </div>
    </section>
  );
}
