import { Clock } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { MASTERS_COURSES } from "@content/masters";
import { Badge } from "@/shared/components/ui/Badge";
import { GithubIcon } from "@/shared/components/ui/BrandIcon";
import { cn } from "@/shared/lib/cn";

const LINK_CLASSES = cn(
  "inline-flex items-center gap-1.5 text-sm font-medium text-muted cursor-pointer",
  "transition-colors duration-200 hover:text-primary focus-visible:outline-none",
  "focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
  "focus-visible:ring-offset-surface rounded-sm",
);

/**
 * Sub-section of Projects: repositories for each course of the (ongoing)
 * Applied Computing master's at Brazil's National Institute for Space
 * Research (INPE).
 */
export function MastersCourses() {
  const t = useTranslations("projects");
  const locale = useLocale();

  return (
    <div className="mt-20 border-t border-border pt-14">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
        <h3
          id="masters-heading"
          className="font-display text-2xl font-semibold text-foreground sm:text-3xl"
        >
          {t("mastersTitle")}
        </h3>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          {t("inProgress")}
        </span>
      </div>
      <p className="mt-4 max-w-2xl text-base text-muted">
        {t("mastersSubtitle")}
      </p>

      <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {MASTERS_COURSES.map((course) => (
          <li key={course.id} className="h-full">
            <article className="flex h-full flex-col rounded-lg border border-border bg-surface/60 p-5 transition-colors duration-200 hover:border-primary/50">
              <h4 className="font-display text-base font-semibold text-foreground">
                {course.title[locale]}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {course.description[locale]}
              </p>

              <ul className="mt-4 flex flex-wrap gap-2">
                {course.stack.map((tech) => (
                  <li key={tech}>
                    <Badge>{tech}</Badge>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-5">
                <a
                  href={course.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t("repoAria", { project: course.title[locale] })}
                  className={LINK_CLASSES}
                >
                  <GithubIcon className="h-4 w-4" aria-hidden="true" />
                  {t("viewCode")}
                </a>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
