import type { ReactNode } from "react";
import { cn } from "cn";

export type WindowSize = "auto" | "sm" | "md" | "lg" | "xl";

// Static strings so Tailwind can see them.
const MAX_H: Record<WindowSize, string> = {
  auto: "",
  sm: "max-h-64 md:max-h-72",
  md: "max-h-80 md:max-h-96",
  lg: "max-h-96 md:max-h-128",
  xl: "max-h-128 md:max-h-160",
};
const FIXED_H: Record<WindowSize, string> = {
  auto: "",
  sm: "h-64 md:h-72",
  md: "h-80 md:h-96",
  lg: "h-96 md:h-128",
  xl: "h-128 md:h-160",
};

interface WindowProps {
  title?: ReactNode;
  leading?: ReactNode; // before title (e.g. menu button)
  actions?: ReactNode; // right side of header
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}

export function Window({
  title,
  leading,
  actions,
  children,
  className,
  bodyClassName,
}: WindowProps) {
  return (
    <figure
      className={cn(
        "my-0 overflow-hidden rounded-md border border-light-outline-variant/25 bg-code-bg text-on-code",
        className,
      )}
    >
      <figcaption className="flex flex-wrap items-center justify-between gap-gutter-md bg-light-inverse-surface px-gutter-md py-gutter-sm text-light-inverse-on-surface">
        <div className="flex min-w-0 items-center gap-gutter-sm">
          {leading}
          <span className="truncate font-code text-[12px] leading-4.5 font-medium">
            {title}
          </span>
        </div>
        {actions}
      </figcaption>
      <div
        className={cn(
          "relative min-w-0 overflow-auto text-left text-xs sm:text-sm",
          bodyClassName,
        )}
      >
        {children}
      </div>
    </figure>
  );
}
