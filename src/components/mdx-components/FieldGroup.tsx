import type { ReactNode } from "react";
import { Badge } from "./Badge";

export function FieldGroup({ title, subtitle, children }: { title: string; subtitle?: string; children: ReactNode }) {
  return (
    <div className="my-gutter-lg border-2 border-light-on-surface bg-light-surface-container-lowest shadow-sm dark:border-dark-outline-variant dark:bg-dark-surface-container-low">
      <div className="flex items-center justify-between gap-gutter-md border-b-2 border-light-on-surface bg-light-surface-container-low px-gutter-lg py-gutter-sm dark:border-dark-outline-variant dark:bg-dark-surface-container">
        <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">{title}</span>
        {subtitle && <span className="truncate font-code text-code-md text-light-on-surface-variant dark:text-dark-on-surface-variant">{subtitle}</span>}
      </div>
      <div role="list" className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant">{children}</div>
    </div>
  );
}

export function Field({ name, type, optional, defaultValue, children }: { name: string; type: string; optional?: boolean; defaultValue?: string; children?: ReactNode }) {
  return (
    <div role="listitem" className="flex flex-col gap-gutter-xs px-gutter-lg py-gutter-md">
      <div className="flex flex-wrap items-center gap-gutter-sm">
        <span className="font-code text-code-md text-light-primary dark:text-dark-primary">{name}</span>
        <Badge variant="muted">{type}</Badge>
        {optional && <Badge variant="primary">Optional</Badge>}
        {defaultValue && <span className="font-label text-label-sm uppercase tabular-nums text-light-on-surface-variant dark:text-dark-on-surface-variant">{defaultValue}</span>}
      </div>
      <div className="font-body text-body-md text-pretty text-light-on-surface-variant dark:text-dark-on-surface-variant [&_p]:m-0">{children}</div>
    </div>
  );
}
