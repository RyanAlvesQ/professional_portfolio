import Image from "next/image";
import { useTranslations } from "next-intl";
import { SKILLS } from "@/shared/config/site";
import { Badge } from "@/shared/components/ui/Badge";

export function AboutSection() {
  const t = useTranslations("about");

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-border py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="order-2 lg:order-1">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">
              02
            </p>
            <h2
              id="about-heading"
              className="font-display text-3xl font-semibold text-foreground sm:text-4xl"
            >
              {t("title")}
            </h2>
            <p className="mt-6 font-display text-xl font-medium text-foreground sm:text-2xl">
              {t("lead")}
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted">
              {t("body")}
            </p>

            <h3 className="mt-8 text-sm font-semibold uppercase tracking-wider text-foreground">
              {t("techTitle")}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {SKILLS.map((skill) => (
                <li key={skill}>
                  <Badge>{skill}</Badge>
                </li>
              ))}
            </ul>
          </div>

          <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
            <div className="relative w-full max-w-sm overflow-hidden rounded-2xl border border-border">
              <Image
                src="/brand/profile.png"
                alt={t("photoAlt")}
                width={1023}
                height={1537}
                sizes="(min-width: 1024px) 24rem, (min-width: 640px) 24rem, 85vw"
                className="h-auto w-full object-cover"
              />
              {/* Subtle gradient to seat the portrait into the dark layout. */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/40 to-transparent"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
