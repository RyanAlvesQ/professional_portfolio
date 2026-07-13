interface SectionTitleProps {
  /** Element id used as the section's `aria-labelledby` target. */
  id: string;
  /** Small overline label above the title. */
  eyebrow?: string;
  title: string;
  subtitle?: string;
}

/** Consistent section heading: an accent eyebrow, an h2, and an optional subtitle. */
export function SectionTitle({ id, eyebrow, title, subtitle }: SectionTitleProps) {
  return (
    <div className="max-w-2xl">
      {eyebrow ? (
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">
          {eyebrow}
        </p>
      ) : null}
      <h2
        id={id}
        className="font-display text-3xl font-semibold text-foreground sm:text-4xl"
      >
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-4 text-base text-muted sm:text-lg">{subtitle}</p>
      ) : null}
    </div>
  );
}
