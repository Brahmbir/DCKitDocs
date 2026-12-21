import type { ReactNode } from "react";
import {
  Code2,
  FileText,
  Folder as FolderIcon,
  FolderOpen,
  SlidersHorizontal,
} from "lucide-react";
import { cn } from "@/lib/cn";

const CODE = /\.(gd|cs|ts|tsx|js|jsx|py|rs|go|json)$/i;
const CONFIG = /\.(cfg|ini|toml|ya?ml|env)$/i;
const muted = "text-light-on-surface-variant dark:text-dark-on-surface-variant";

function Note({ note, accent }: { note?: string; accent?: boolean }) {
  if (!note) return null;
  return (
    <span
      className={cn(
        "font-label text-label-sm! uppercase",
        accent ? "text-light-primary dark:text-dark-primary" : muted,
      )}
    >
      {note}
    </span>
  );
}

/** Root frame. <Files root="res://addons/dckit/"> … </Files> */
export function Files({
  root,
  children,
}: {
  root?: string;
  children: ReactNode;
}) {
  return (
    <div className="my-gutter-lg border-2 border-light-on-surface bg-light-surface-container-lowest p-gutter-lg font-code text-code-md shadow-sm dark:border-dark-outline-variant dark:bg-dark-surface-container-low">
      {root && (
        <div className="flex items-center gap-gutter-sm text-light-on-surface dark:text-dark-on-surface">
          <FolderOpen
            className="size-4 shrink-0 text-light-primary dark:text-dark-primary"
            aria-hidden="true"
          />
          <span>{root}</span>
        </div>
      )}
      <div
        className={cn(
          "flex flex-col gap-gutter-xs",
          root &&
            "ml-gutter-md mt-gutter-sm border-l border-light-outline-variant pl-gutter-md dark:border-dark-outline-variant",
        )}
      >
        {children}
      </div>
    </div>
  );
}

export function File({
  name,
  note,
  accent,
}: {
  name: string;
  note?: string;
  accent?: boolean;
}) {
  const Icon = CODE.test(name)
    ? Code2
    : CONFIG.test(name)
      ? SlidersHorizontal
      : FileText;
  return (
    <div className="flex items-center justify-between gap-gutter-md py-gutter-xs text-light-on-surface dark:text-dark-on-surface">
      <span className="flex items-center gap-gutter-sm">
        <Icon className={cn("size-4 shrink-0", muted)} aria-hidden="true" />
        {name}
      </span>
      <Note note={note} accent={accent} />
    </div>
  );
}

/** Collapsible via native <details>. */
export function Folder({
  name,
  note,
  accent,
  defaultOpen = true,
  children,
}: {
  name: string;
  note?: string;
  accent?: boolean;
  defaultOpen?: boolean;
  children?: ReactNode;
}) {
  return (
    <details open={defaultOpen} className="group">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-gutter-md py-gutter-xs text-light-on-surface dark:text-dark-on-surface [&::-webkit-details-marker]:hidden">
        <span className="flex items-center gap-gutter-sm">
          <FolderIcon
            className={cn("size-4 shrink-0 group-open:hidden", muted)}
            aria-hidden="true"
          />
          <FolderOpen
            className={cn("hidden size-4 shrink-0 group-open:block", muted)}
            aria-hidden="true"
          />
          {name}
        </span>
        <Note note={note} accent={accent} />
      </summary>
      <div className="ml-gutter-md flex flex-col gap-gutter-xs border-l border-light-outline-variant pl-gutter-md dark:border-dark-outline-variant">
        {children}
      </div>
    </details>
  );
}
