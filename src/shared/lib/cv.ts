/**
 * Resolves the résumé/CV PDF for the active locale. The files live in
 * `public/cv/` and are served statically, so the download never 404s once the
 * placeholders there are replaced with the real PDFs.
 */
const CV_PATHS = {
  pt: "/cv/cv-pt.pdf",
  en: "/cv/cv-en.pdf",
} as const;

export type CvLocale = keyof typeof CV_PATHS;

export function getCvPath(locale: CvLocale): string {
  return CV_PATHS[locale];
}

/** Suggested download filename per locale. */
export function getCvFileName(locale: CvLocale): string {
  return locale === "pt" ? "curriculo-pt.pdf" : "resume-en.pdf";
}
