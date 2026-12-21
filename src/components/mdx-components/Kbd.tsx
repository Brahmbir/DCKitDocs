import type { ReactNode } from "react";
import { Fragment } from "react";
import { cn } from "@/lib/cn";

/** Inline keycap: <Kbd>~</Kbd> */
export function Kbd({
  children,
  size = "sm",
}: {
  children: ReactNode;
  size?: "sm" | "md";
}) {
  return (
    <kbd
      className={cn(
        "inline-flex items-center justify-center font-code text-code-md leading-3 mx-0.5",
        size === "sm"
          ? "border border-light-outline-variant bg-light-surface-container-lowest px-gutter-xs dark:border-dark-outline-variant dark:bg-dark-surface-container-low"
          : "min-w-7 border-2 border-light-on-surface bg-light-surface-container-low px-gutter-sm py-gutter-xs shadow-[2px_2px_0_0_var(--color-light-on-surface)] dark:border-dark-outline-variant dark:bg-dark-surface-container dark:shadow-none",
      )}
    >
      {children}
    </kbd>
  );
}

export interface KbdBinding {
  label: string;
  keys: string[];
}

/** Table of shortcuts. Keys render as keycaps joined by "+". */
export function KbdList({ bindings }: { bindings: KbdBinding[] }) {
  return (
    <div className="my-gutter-lg divide-y divide-light-outline-variant border-2 border-light-on-surface bg-light-surface-container-lowest shadow-sm dark:divide-dark-outline-variant dark:border-dark-outline-variant dark:bg-dark-surface-container-low">
      {bindings.map((b) => (
        <div
          key={b.label}
          className="flex items-center justify-between gap-gutter-md px-gutter-lg py-gutter-sm"
        >
          <span className="font-body text-body-md! text-light-on-surface dark:text-dark-on-surface">
            {b.label}
          </span>
          <span className="flex shrink-0 items-center gap-gutter-xs">
            {b.keys.map((k, i) => (
              <Fragment key={i}>
                {i > 0 && (
                  <span className="font-label text-label-sm! text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    +
                  </span>
                )}
                <Kbd size="md">{k}</Kbd>
              </Fragment>
            ))}
          </span>
        </div>
      ))}
    </div>
  );
}
