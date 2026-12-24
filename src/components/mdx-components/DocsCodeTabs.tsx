import type { ComponentProps } from "react";
import {
  CodeBlockTab,
  CodeBlockTabs,
  CodeBlockTabsList,
  CodeBlockTabsTrigger,
} from "fumadocs-ui/components/codeblock";
import { cn } from "cn";

type WithClass<T> = Omit<T, "className"> & { className?: string };
type TabsProps = WithClass<ComponentProps<typeof CodeBlockTabs>>;
type ListProps = WithClass<ComponentProps<typeof CodeBlockTabsList>>;
type TriggerProps = WithClass<ComponentProps<typeof CodeBlockTabsTrigger>>;

/** Tabbed variant of DocsPre. Authoring (remarkCodeTab turns consecutive fences into tabs):
 *  ```bash tab="pnpm"  …  ```  followed by  ```bash tab="npm"  …  ```
 *  Inner <DocsPre> frames are flattened so the tab group owns the border. */
export function DocsCodeTabs({ className, ...props }: TabsProps) {
  return (
    <CodeBlockTabs
      {...props}
      className={cn(
        "my-gutter-lg overflow-hidden rounded-none border-2 border-light-on-surface bg-code-bg text-on-code dark:border-dark-outline-variant dark:bg-dark-surface-container",
        "[&_figure]:my-0 [&_figure]:rounded-none [&_figure]:border-0 [&_figure]:bg-transparent",
        className,
      )}
    />
  );
}

export function DocsCodeTabsList({ className, ...props }: ListProps) {
  return (
    <CodeBlockTabsList
      {...props}
      className={cn("gap-gutter-xs bg-light-surface-container-low px-gutter-sm py-gutter-xs dark:bg-black/30", className)}
    />
  );
}

export function DocsCodeTabsTrigger({ className, ...props }: TriggerProps) {
  return (
    <CodeBlockTabsTrigger
      {...props}
      className={cn(
        "cursor-pointer rounded-sm px-2.5 py-1 font-code text-[12px] leading-4.5 font-medium text-code-muted hover:text-on-code",
        "data-active:bg-light-primary data-active:text-light-on-primary [&>div]:hidden",
        className,
      )}
    />
  );
}

export const DocsCodeTab = CodeBlockTab;
