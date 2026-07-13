import { useTranslations } from "next-intl";
import { SITE } from "@/shared/config/site";
import { buttonVariants } from "@/shared/lib/buttonVariants";
import { DownloadCvButton } from "./DownloadCvButton";

export function Hero() {
  const t = useTranslations("hero");

  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden">
      {/* Decorative concentric rings (echoing the TMBC hero), slowly rotating.
          Hidden on small screens; the spin stops under prefers-reduced-motion. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-7rem] top-1/2 hidden -translate-y-1/2 opacity-70 sm:block lg:right-[-3rem]"
      >
        <div className="animate-spin-slow rounded-full border border-primary/10 p-16 lg:p-24">
          <div className="rounded-full border border-primary/10 p-16 lg:p-24">
            <div className="h-32 w-32 rounded-full border border-accent/20 lg:h-52 lg:w-52" />
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative flex min-h-[100svh] flex-col justify-center py-28 md:py-32">
          <div className="max-w-4xl animate-fade-up">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary sm:text-base">
              {t("greeting")}
            </p>
            <h1
              id="hero-heading"
              className="mt-4 break-words font-display text-5xl font-semibold tracking-tight text-foreground sm:text-6xl lg:text-7xl"
            >
              {SITE.name}
            </h1>
            <p className="mt-5 font-display text-2xl font-medium text-muted sm:text-3xl">
              {t("role")}
            </p>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {t("tagline")}
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <a
                href="#contact"
                className={buttonVariants({
                  variant: "primary",
                  size: "lg",
                  className: "w-full sm:w-auto",
                })}
              >
                {t("contactCta")}
              </a>
              <DownloadCvButton />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
