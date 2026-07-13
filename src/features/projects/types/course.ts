import type { LocalizedText } from "./project";

/**
 * A master's-degree course (disciplina) with its public repository.
 * Unlike `Project`, the title is localized — course names differ per language.
 */
export interface Course {
  /** Stable, unique slug used as the React key. */
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  /** Technologies, rendered as badges. */
  stack: string[];
  repoUrl: string;
}
