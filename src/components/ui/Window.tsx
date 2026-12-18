import type { ReactNode } from "react";
import { cn } from "cn";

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
