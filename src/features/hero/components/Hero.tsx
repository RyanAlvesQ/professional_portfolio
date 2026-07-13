import Image from "next/image";
import { useTranslations } from "next-intl";
import { SITE } from "@/shared/config/site";
import { buttonVariants } from "@/shared/lib/buttonVariants";
import { DownloadCvButton } from "./DownloadCvButton";

export function Hero() {
  const t = useTranslations("hero");

  // "Data Scientist | AI & Machine Learning | Full-Stack Developer"
  const roles = t("role")
    .split("|")
    .map((role) => role.trim())
    .filter(Boolean);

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
            {/* The signature IS the headline — the alt text keeps the name
                available to screen readers and search engines. */}
            <h1 id="hero-heading">
              <Image
                src="/brand/signature.png"
                alt={SITE.name}
                width={1807}
                height={870}
                priority
                className="h-28 w-auto sm:h-40 lg:h-56"
              />
            </h1>

            {/* Flex-wrap so the roles break BETWEEN titles on narrow screens:
                each title stays whole, and a new line never starts with a "|". */}
            <p
              id="hero-roles"
              className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 font-display text-lg font-medium text-foreground sm:text-xl lg:text-2xl"
            >
              {roles.map((role, index) => (
                <span key={role} className="whitespace-nowrap">
                  {role}
                  {index < roles.length - 1 ? (
                    <span aria-hidden="true" className="ml-3 text-accent">
                      |
                    </span>
                  ) : null}
                </span>
              ))}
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
