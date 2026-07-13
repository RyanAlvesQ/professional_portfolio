import type { Locale } from "@/i18n/routing";

/**
 * Single source of truth for personal data and links.
 * >>> REPLACE the placeholders below with your real details. <<<
 */
export const SITE = {
  /** Proper noun — language-neutral, so it lives here rather than in messages. */
  name: "Ryan Alves",
  email: "ryan246.contato@gmail.com",
  /** Absolute site URL used for metadata / Open Graph / sitemap.
   *  Update this if you attach a custom domain. */
  url: "https://portfolio-ryan-alves.vercel.app",
} as const;

/** External social profiles. Order is preserved wherever they render. */
export const SOCIAL_LINKS = {
  github: "https://github.com/RyanAlvesQ",
  linkedin: "https://www.linkedin.com/in/ryanalvesquadros/",
} as const;

export type SocialKey = keyof typeof SOCIAL_LINKS;

/** Core technologies shown as badges in the About section (proper nouns, not translated). */
export const SKILLS = [
  "Python",
  "TypeScript",
  "JavaScript",
  "React",
  "Next.js",
  "Node.js",
  "Machine Learning",
  "Deep Learning",
  "Pandas",
  "Flask",
  "Tailwind CSS",
  "Git",
] as const;

/** In-page anchor navigation. `key` maps to a `nav.*` translation. */
export const NAV_LINKS = [
  { key: "projects", href: "#projects" },
  { key: "about", href: "#about" },
  { key: "contact", href: "#contact" },
] as const;

/** Convenience `mailto:` built from the configured e-mail. */
export function getMailtoHref(): string {
  return `mailto:${SITE.email}`;
}

/** BCP-47 tags per locale, used for `<html lang>` refinement and hreflang. */
export const HTML_LANG: Record<Locale, string> = {
  pt: "pt-BR",
  en: "en",
};
