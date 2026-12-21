import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const VARIANTS = {
  primary:
    "bg-light-primary-container text-light-on-primary-container dark:bg-dark-primary-container dark:text-dark-on-primary-container",
  outline:
    "border border-light-on-surface bg-light-surface-container-lowest text-light-on-surface dark:border-dark-outline-variant dark:bg-dark-surface-container-low dark:text-dark-on-surface",
  muted:
    "border border-light-outline-variant bg-light-surface-container text-light-on-surface-variant dark:border-dark-outline-variant dark:bg-dark-surface-container dark:text-dark-on-surface-variant",
  stamp:
    "torn-note px-gutter-md shadow-sm bg-light-inverse-surface text-light-inverse-on-surface dark:bg-dark-inverse-surface dark:text-dark-inverse-on-surface",
} as const;

export function Badge({
  variant = "outline",
  children,
}: {
  variant?: keyof typeof VARIANTS;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-block px-gutter-sm py-gutter-xs font-label text-label-sm! uppercase",
        VARIANTS[variant],
      )}
    >
      {children}
    </span>
  );
}

export function BadgeRow({ children }: { children: ReactNode }) {
  return (
    <div className="my-gutter-md flex flex-wrap items-center gap-gutter-sm">
      {children}
    </div>
  );
}
