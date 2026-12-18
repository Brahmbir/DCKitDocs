import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function MaskingTape({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "masking-tape absolute z-20 pointer-events-none bg-light-tape/85 dark:bg-dark-tape/85",
        className,
      )}
    />
  );
}

export function TapedSurface({
  children,
  className,
  tapeClassName = "-top-3 left-8 w-20 h-6 -rotate-2",
}: {
  children: ReactNode;
  className?: string;
  tapeClassName?: string;
}) {
  return (
    <div className={cn("relative", className)}>
      <MaskingTape className={tapeClassName} />
      {children}
    </div>
  );
}
