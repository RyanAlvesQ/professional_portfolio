import type { Locale } from "@/i18n/routing";

/** Localized project description — one string per supported locale. */
export type LocalizedText = Record<Locale, string>;

/** A portfolio project. Data lives in `content/projects.ts`, never in components. */
export interface Project {
  /** Stable, unique slug used as the React key. */
  id: string;
  title: string;
  description: LocalizedText;
  /** Technologies, rendered as badges. */
  stack: string[];
  /** Public source repository. Omit to hide the "view code" link. */
  repoUrl?: string;
  /** Live site / demo. Omit while the project isn't deployed yet. */
  demoUrl?: string;
  /** Published paper (e.g. Zenodo). Rendered first, ahead of the other links. */
  paperUrl?: string;
  /** Highlights the card with a star — reserved for the most important work. */
  featured?: boolean;
}
