import { Download } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { getCvFileName, getCvPath } from "@/shared/lib/cv";
import { buttonVariants } from "@/shared/lib/buttonVariants";

/** Secondary CTA: downloads the résumé PDF matching the active locale. */
export function DownloadCvButton() {
  const t = useTranslations("hero");
  const locale = useLocale();

  return (
    <a
      href={getCvPath(locale)}
      download={getCvFileName(locale)}
      aria-label={t("cvAria")}
      className={buttonVariants({
        variant: "secondary",
        size: "lg",
        className: "w-full sm:w-auto",
      })}
    >
      <Download className="h-5 w-5" aria-hidden="true" />
      {t("cvCta")}
    </a>
  );
}
