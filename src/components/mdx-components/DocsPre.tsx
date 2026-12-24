import type { ComponentProps } from "react";
import {
  CodeBlock as FdCodeBlock,
  Pre,
} from "fumadocs-ui/components/codeblock";
import { cn } from "cn";
import { DOCS_CODE_FRAME, DOCS_CODE_HEADER } from "./docs-code-style";

/** Default renderer for ```fenced``` code in MDX (registered as `pre`).
 *  Keeps Fumadocs' Shiki highlighting, line numbers, copy button and title="" support. */
export function DocsPre({
  className,
  children,
  ...props
}: ComponentProps<typeof FdCodeBlock>) {
  return (
    <FdCodeBlock
      {...props}
      className={cn(DOCS_CODE_FRAME, DOCS_CODE_HEADER, className)}
    >
      <Pre>{children}</Pre>
    </FdCodeBlock>
  );
}
