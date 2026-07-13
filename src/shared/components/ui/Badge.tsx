import { cn } from "@/shared/lib/cn";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

/** Small pill used for tech-stack tags. */
export function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-border bg-surface",
        "px-3 py-1 text-xs font-medium text-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}
