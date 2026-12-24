import type { ComponentProps } from "react";
import {
  CodeBlock as FdCodeBlock,
  Pre,
} from "fumadocs-ui/components/codeblock";
import { cn } from "cn";

// Fumadocs only renders the header bar when the fence has title="…".
// Restyle it (first child of the figure) to match <CodeBlock>'s figcaption.

/** Default renderer for ```fenced``` code in MDX (registered as `pre`).
 *  Keeps Fumadocs' Shiki highlighting, line numbers, copy button and title="" support. */
export function DocsPre({
  className,
  children,
  ...props
}: ComponentProps<typeof FdCodeBlock>) {
  const HEADER = [
    "h-auto",
    "border-0",
    "bg-light-surface-container-low!",
    "px-gutter-sm",
    "py-gutter-xs",
    "font-code",
    "text-label-sm",
    "font-medium",
    "text-on-code",
    "dark:bg-black/30",
  ]
    .map((c) => `[&>div:first-child]:${c}`)
    .join(" ");
  return (
    <FdCodeBlock
      {...props}
      className={cn(
        "my-gutter-lg overflow-hidden rounded-none border-2 border-light-on-surface bg-code-bg text-on-code shadow-none dark:border-dark-outline-variant dark:bg-dark-surface-container",
        HEADER,
        className,
      )}
    >
      <Pre>{children}</Pre>
    </FdCodeBlock>
  );
}
