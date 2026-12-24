"use client";

import {
  DynamicCodeBlock,
  type DynamicCodeblockProps,
} from "fumadocs-ui/components/dynamic-codeblock";
import { cn } from "cn";
import { DOCS_CODE_FRAME, DOCS_CODE_HEADER } from "./docs-code-style";

/** DocsPre for code held in a string (marketing pages, props): <DocsCode lang="gdscript" code={src} title="file.gd" /> */
export function DocsCode({
  title,
  className,
  ...props
}: Omit<DynamicCodeblockProps, "codeblock"> & {
  title?: string;
  className?: string;
}) {
  return (
    <DynamicCodeBlock
      {...props}
      codeblock={{
        title,
        className: cn(DOCS_CODE_FRAME, DOCS_CODE_HEADER, className),
      }}
    />
  );
}
