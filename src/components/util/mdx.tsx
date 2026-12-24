import type { ComponentProps } from "react";
import type { MDXComponents } from "mdx/types";
import defaultMdxComponents from "fumadocs-ui/mdx";
import { ImageZoom } from "fumadocs-ui/components/image-zoom";
import { CodeBlock } from "@/components/mdx-components/CodeBlock";
import { mdxElements } from "./mdx-elements";

// import { CodeEditor } from "@/components/ui/CodeEditor";
import {
  Steps,
  Step,
  TornCallout,
  Callout,
  Accordions,
  Accordion,
  Files,
  File,
  Folder,
  ParamTable,
  Kbd,
  KbdList,
  Badge,
  BadgeRow,
  FieldGroup,
  Field,
  DocsPre,
  DocsCodeTabs,
  DocsCodeTabsList,
  DocsCodeTabsTrigger,
  DocsCodeTab,
} from "@/components/mdx-components";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    ...mdxElements, // new: sits between the fumadocs defaults and your overrides
    pre: (props: ComponentProps<typeof DocsPre>) => <DocsPre {...props} />,
    CodeBlockTabs: DocsCodeTabs,
    CodeBlockTabsList: DocsCodeTabsList,
    CodeBlockTabsTrigger: DocsCodeTabsTrigger,
    CodeBlockTab: DocsCodeTab,
    CodeBlock,
    // CodeEditor,
    Callout,
    Accordions,
    Accordion,
    Files,
    File,
    Folder,
    Steps,
    Step,
    TornCallout,
    ParamTable,
    Kbd,
    KbdList,
    Badge,
    BadgeRow,
    FieldGroup,
    Field,
    img: ({ src, ...props }: ComponentProps<"img">) => {
      const resolved =
        typeof src === "string" && src.startsWith("/") ? `${base}${src}` : src;
      return (
        <ImageZoom
          {...(props as Omit<ComponentProps<typeof ImageZoom>, "src">)}
          src={resolved as string}
        />
      );
    },
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
