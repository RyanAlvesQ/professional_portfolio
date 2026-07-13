import { Clock, ExternalLink, FileText, Star } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import type { Project } from "@/features/projects/types/project";
import { Badge } from "@/shared/components/ui/Badge";
import { GithubIcon } from "@/shared/components/ui/BrandIcon";
import { cn } from "@/shared/lib/cn";

interface ProjectCardProps {
  project: Project;
}

const LINK_CLASSES = cn(
  "inline-flex items-center gap-1.5 text-sm font-medium text-muted cursor-pointer",
  "transition-colors duration-200 hover:text-primary focus-visible:outline-none",
  "focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
  "focus-visible:ring-offset-surface rounded-sm",
);

export function ProjectCard({ project }: ProjectCardProps) {
  const t = useTranslations("projects");
  const locale = useLocale();

  return (
    <article
      className={cn(
        "relative flex h-full flex-col rounded-xl border bg-surface p-6",
        "transition-colors duration-200",
        project.featured
          ? "border-accent/40 hover:border-accent"
          : "border-border hover:border-primary/50",
      )}
    >
      {project.featured ? (
        <span className="absolute right-4 top-4 inline-flex items-center text-accent">
          <Star className="h-5 w-5 fill-accent" aria-hidden="true" />
          <span className="sr-only">{t("featured")}</span>
        </span>
      ) : null}

      <h3 className="pr-8 font-display text-xl font-semibold text-foreground">
        {project.title}
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        {project.description[locale]}
      </p>

      <ul className="mt-5 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <li key={tech}>
            <Badge>{tech}</Badge>
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-6">
        {project.paperUrl ? (
          <a
            href={project.paperUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("paperAria", { project: project.title })}
            className={cn(LINK_CLASSES, "text-accent hover:text-accent/80")}
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            {t("viewPaper")}
          </a>
        ) : null}
        {project.demoUrl ? (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("demoAria", { project: project.title })}
            className={LINK_CLASSES}
          >
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            {t("viewDemo")}
          </a>
        ) : null}
        {project.repoUrl ? (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("repoAria", { project: project.title })}
            className={LINK_CLASSES}
          >
            <GithubIcon className="h-4 w-4" aria-hidden="true" />
            {t("viewCode")}
          </a>
        ) : null}
        {!project.paperUrl && !project.demoUrl && !project.repoUrl ? (
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-muted">
            <Clock className="h-4 w-4" aria-hidden="true" />
            {t("comingSoon")}
          </span>
        ) : null}
      </div>
    </article>
  );
}
