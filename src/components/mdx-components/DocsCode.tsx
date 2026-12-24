"use client";

import {
  DynamicCodeBlock,
  type DynamicCodeblockProps,
} from "fumadocs-ui/components/dynamic-codeblock";

import { cn } from "cn";
import { DOCS_CODE_FRAME, DOCS_CODE_HEADER } from "./docs-code-style";

type DocsCodeProps = Omit<DynamicCodeblockProps, "codeblock"> & {
  title?: string;
  className?: string;
};

export function DocsCode({
  title,
  className,
  lang = "text",
  code = "",
  ...props
}: DocsCodeProps) {
  return (
    <DynamicCodeBlock
      {...props}
      lang={lang}
      code={code}
      codeblock={{
        title,
        className: cn(DOCS_CODE_FRAME, DOCS_CODE_HEADER, className),
      }}
    />
  );
}
