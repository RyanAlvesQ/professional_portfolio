import { useTranslations } from "next-intl";
import { PROJECTS } from "@content/projects";
import { SectionTitle } from "@/shared/components/ui/SectionTitle";
import { ProjectCard } from "./ProjectCard";
import { MastersCourses } from "./MastersCourses";

export function ProjectsSection() {
  const t = useTranslations("projects");

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-border py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          id="projects-heading"
          eyebrow="01"
          title={t("title")}
          subtitle={t("subtitle")}
        />
        <ul className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <li key={project.id} className="h-full">
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>

        <MastersCourses />
      </div>
    </section>
  );
}
