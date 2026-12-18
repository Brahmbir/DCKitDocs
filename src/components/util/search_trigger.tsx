"use client";

import { useEffect, useState } from "react";
import type { FC } from "react";
import { Search } from "lucide-react";
import { useSearchContext } from "fumadocs-ui/contexts/search";
import type {
  FullSearchTriggerProps,
  SearchTriggerProps,
} from "fumadocs-ui/layouts/shared/slots/search-trigger";
import { cn } from "@/lib/cn";

const base =
  "cursor-pointer border transition-colors duration-state-change disabled:opacity-50 disabled:cursor-not-allowed " +
  "bg-light-surface-container-lowest dark:bg-dark-surface-container-low " +
  "border-light-outline-variant dark:border-dark-outline-variant " +
  "hover:border-light-on-surface dark:hover:border-dark-outline " +
  "text-light-on-surface-variant dark:text-dark-on-surface-variant";

function useIsMac() {
  const [isMac, setIsMac] = useState(false);
  useEffect(() => {
    setIsMac(/(Mac|iPhone|iPod|iPad)/i.test(navigator.userAgent));
  }, []);
  return isMac;
}

export const SearchTriggerSM: FC<SearchTriggerProps> = ({
  hideIfDisabled,
  color: _color,
  variant: _variant,
  size: _size,
  className,
  onClick,
  children: _children,
  ...props
}) => {
  const isMac = useIsMac();
  const { enabled, setOpenSearch } = useSearchContext();
  if (!enabled && hideIfDisabled) return null;

  return (
    <button
      {...props}
      type="button"
      disabled={!enabled}
      aria-label="Open search dialog"
      title={`Search (${isMac ? "⌘ K" : "Ctrl + K"})`}
      onClick={(e) => {
        onClick?.(e);
        setOpenSearch(true);
      }}
      className={cn(base, "flex size-8 items-center justify-center", className)}
    >
      <Search className="size-40" aria-hidden="true" />
    </button>
  );
};

export const SearchTriggerFull: FC<FullSearchTriggerProps> = ({
  hideIfDisabled,
  className,
  onClick,
  children: _children,
  ...props
}) => {
  const isMac = useIsMac();
  const { enabled, setOpenSearch } = useSearchContext();
  if (!enabled && hideIfDisabled) return null;

  return (
    <button
      {...props}
      type="button"
      disabled={!enabled}
      aria-label="Open search dialog"
      onClick={(e) => {
        onClick?.(e);
        setOpenSearch(true);
      }}
      className={cn(
        base,
        "flex w-full rounded-sm! items-center justify-between gap-gutter-sm px-gutter-md py-gutter-sm text-left",
        className,
      )}
    >
      <span className="flex min-w-0 items-center gap-gutter-sm">
        <Search className="size-4 shrink-0" aria-hidden="true" />
        <span className="truncate font-body text-body-md">Search docs...</span>
      </span>
      <kbd className="shrink-0 border border-light-outline-variant bg-light-surface-container px-gutter-xs font-label text-label-sm dark:border-dark-outline-variant dark:bg-dark-surface-container">
        {isMac ? "⌘K" : "Ctrl K"}
      </kbd>
    </button>
  );
};
