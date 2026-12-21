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
  children: ReactNode;
  size?: WindowSize;
  fixed?: boolean; // fixed height instead of max-height
  className?: string;
}

export function Window({
  children,
  size = "auto",
  fixed = false,
  className,
}: WindowProps) {
  return (
    <div
      className={cn(
        "relative min-w-0 overflow-auto rounded-md border border-light-outline-variant bg-code-bg text-left text-xs text-on-code sm:text-sm dark:border-dark-outline-variant",
        fixed ? FIXED_H[size] : MAX_H[size],
        className,
      )}
    >
      {children}
    </div>
  );
}
