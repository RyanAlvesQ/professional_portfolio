import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { buttonVariants } from "@/shared/lib/buttonVariants";

export default function LocaleNotFound() {
  const t = useTranslations("notFound");

  return (
    <section className="mx-auto flex min-h-[70svh] max-w-6xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6 lg:px-8">
      <p className="font-display text-6xl font-bold text-primary sm:text-7xl">404</p>
      <h1 className="mt-4 font-display text-2xl font-semibold text-foreground sm:text-3xl">
        {t("title")}
      </h1>
      <p className="mt-3 max-w-md text-muted">{t("description")}</p>
      <Link
        href="/"
        className={buttonVariants({ variant: "primary", className: "mt-8" })}
      >
        {t("back")}
      </Link>
    </section>
  );
}
