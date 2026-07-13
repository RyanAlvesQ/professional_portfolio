import { cn } from "./cn";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

interface ButtonVariantOptions {
  variant?: Variant;
  size?: Size;
  className?: string;
}

const BASE =
  "inline-flex items-center justify-center gap-2 rounded-lg font-medium " +
  "cursor-pointer whitespace-nowrap transition-colors duration-200 " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary " +
  "focus-visible:ring-offset-2 focus-visible:ring-offset-background " +
  "disabled:pointer-events-none disabled:opacity-60";

const VARIANTS: Record<Variant, string> = {
  primary: "bg-primary text-primary-foreground hover:bg-primary/90",
  secondary:
    "border border-border bg-surface text-foreground hover:border-primary/70 hover:text-primary",
  ghost: "text-muted hover:text-foreground",
};

// Heights >= 44px keep touch targets accessible.
const SIZES: Record<Size, string> = {
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base",
};

/** Returns the class string for a button-styled element (button/link/anchor). */
export function buttonVariants({
  variant = "primary",
  size = "md",
  className,
}: ButtonVariantOptions = {}): string {
  return cn(BASE, VARIANTS[variant], SIZES[size], className);
}
