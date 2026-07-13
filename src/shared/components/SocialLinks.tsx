import { useTranslations } from "next-intl";
import { SOCIAL_LINKS } from "@/shared/config/site";
import { GithubIcon, LinkedinIcon } from "@/shared/components/ui/BrandIcon";
import { cn } from "@/shared/lib/cn";

interface SocialLinksProps {
  className?: string;
}

/** GitHub + LinkedIn icon links, sourced from site config. */
export function SocialLinks({ className }: SocialLinksProps) {
  const t = useTranslations("contact");

  const links = [
    { href: SOCIAL_LINKS.github, label: t("githubAria"), Icon: GithubIcon },
    { href: SOCIAL_LINKS.linkedin, label: t("linkedinAria"), Icon: LinkedinIcon },
  ];

  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {links.map(({ href, label, Icon }) => (
        <li key={href}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className={cn(
              "inline-flex h-11 w-11 items-center justify-center rounded-lg",
              "border border-border bg-surface text-muted cursor-pointer",
              "transition-colors duration-200 hover:border-primary/70 hover:text-primary",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
              "focus-visible:ring-offset-2 focus-visible:ring-offset-background",
            )}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
