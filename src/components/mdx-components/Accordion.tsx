import { useId, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

/** Fumadocs-compatible API: <Accordions type="single"><Accordion title="…">…</Accordion></Accordions>
 *  Native <details>: no client JS, keyboard/a11y for free. `single` uses the shared `name` attr for exclusivity. */
export function Accordions({
  type = "single",
  children,
}: {
  type?: "single" | "multiple";
  children: ReactNode;
}) {
  const group = useId();
  return (
    <div
      data-group={type === "single" ? group : undefined}
      className="my-gutter-lg divide-y divide-light-outline-variant border-2 border-light-on-surface bg-light-surface-container-lowest shadow-sm dark:divide-dark-outline-variant dark:border-dark-outline-variant dark:bg-dark-surface-container-low"
    >
      {children}
    </div>
  );
}

export function Accordion({
  title,
  defaultOpen,
  name,
  children,
}: {
  title: ReactNode;
  defaultOpen?: boolean;
  name?: string;
  children: ReactNode;
}) {
  return (
    <details name={name} open={defaultOpen} className="group">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-gutter-md px-gutter-md py-gutter-sm font-title text-title-md! text-light-on-surface transition-colors duration-state-change hover:bg-light-surface-container-low dark:text-dark-on-surface dark:hover:bg-dark-surface-container [&::-webkit-details-marker]:hidden">
        {title}
        <ChevronDown
          aria-hidden="true"
          className={cn(
            "size-5 shrink-0 text-light-on-surface-variant transition-transform group-open:rotate-180 group-open:text-light-primary dark:text-dark-on-surface-variant dark:group-open:text-dark-primary",
          )}
        />
      </summary>
      <div className="px-gutter-md pb-gutter-md font-body text-body-md! text-pretty text-light-on-surface-variant dark:text-dark-on-surface-variant [&_code]:font-code [&_p]:m-0 [&_strong]:text-light-on-surface dark:[&_strong]:text-dark-on-surface">
        {children}
      </div>
    </details>
  );
}
