"use client";

import { useTheme } from "next-themes";
import { Contrast } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

export function ThemeToggle({
  className,
  hidden = false,
}: {
  className?: string;
  hidden?: boolean;
}) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const dark = mounted && resolvedTheme === "dark";
  const focus = "focus-visible:outline-2";
  return (
    <div className={cn("relative shrink-0 pl-gutter-sm", className)}>
      <div
        aria-hidden="true"
        className="masking-tape pointer-events-none absolute -top-2 left-1/2 h-3 w-10 -translate-x-1/2 -rotate-2 bg-light-tape/85 dark:bg-dark-tape/85"
      />
      <button
        type="button"
        onClick={() => setTheme(dark ? "light" : "dark")}
        aria-label="Toggle light and dark print theme"
        className={cn(
          "torn-note inline-flex shrink-0 cursor-pointer items-center gap-gutter-xs whitespace-nowrap px-gutter-sm py-gutter-xs font-label text-label-sm uppercase shadow-md rotate-1 transition-transform duration-state-change hover:-translate-y-0.5",
          "bg-light-inverse-surface text-light-inverse-on-surface dark:bg-dark-inverse-surface dark:text-dark-inverse-on-surface",
          focus,
        )}
      >
        <Contrast className="size-4 shrink-0" aria-hidden="true" />
        <span className={cn("min-w-[14ch] inline-block", hidden && "hidden")}>
          {dark ? "INVERTED PRINT" : "AGED PAPER"}
        </span>
      </button>
    </div>
  );
}
export function ThemeToggleIcon({ className }: { className?: string }) {
  return <ThemeToggle className={className} hidden={true} />;
}
