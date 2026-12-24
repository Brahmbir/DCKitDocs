import defaultMdxComponents from "fumadocs-ui/mdx";
import type { ComponentProps, ComponentType } from "react";
import { cn } from "@/lib/cn";

type WithClass = { className?: string };

// Keeps the base element/component (anchors, scroll wrappers) and only adds classes.
function style<P extends WithClass>(
  Base: ComponentType<P> | string,
  cls: string,
) {
  const Component = Base as ComponentType<WithClass>;
  return function Styled(props: P) {
    return <Component {...props} className={cn(cls, props.className)} />;
  };
}

const ink = "text-light-on-surface dark:text-dark-on-surface";
const muted = "text-light-on-surface-variant dark:text-dark-on-surface-variant";
const rule = "border-light-on-surface dark:border-dark-outline-variant";
const soft = "border-light-outline-variant dark:border-dark-outline-variant";

export const mdxElements = {
  h1: style(
    defaultMdxComponents.h1,
    `mt-gutter-xl mb-gutter-md font-headline text-headline-lg-mobile sm:text-headline-lg ${ink}`,
  ),
  h2: style(
    defaultMdxComponents.h2,
    `mt-gutter-xl mb-gutter-md border-b-2 pb-gutter-xs font-headline text-headline-lg-mobile sm:text-headline-md ${rule} ${ink}`,
  ),
  h3: style(
    defaultMdxComponents.h3,
    `mt-gutter-lg mb-gutter-sm font-title text-title-lg ${ink}`,
  ),
  h4: style(
    defaultMdxComponents.h4,
    `mt-gutter-lg mb-gutter-sm font-title text-title-md ${ink}`,
  ),
  h5: style(
    defaultMdxComponents.h5,
    `mt-gutter-md mb-gutter-xs font-label text-label-lg uppercase ${ink}`,
  ),
  h6: style(
    defaultMdxComponents.h6,
    `mt-gutter-md mb-gutter-xs font-label text-label-sm uppercase ${muted}`,
  ),

  p: style<ComponentProps<"p">>(
    "p",
    `my-gutter-md font-body text-body-md ${ink}`,
  ),
  a: style(
    defaultMdxComponents.a,
    "font-medium text-light-primary underline decoration-1 underline-offset-4 transition-colors duration-state-change hover:decoration-2 dark:text-dark-primary",
  ),
  strong: style<ComponentProps<"strong">>("strong", `font-semibold ${ink}`),

  ul: style<ComponentProps<"ul">>(
    "ul",
    "my-gutter-md list-disc space-y-gutter-xs ps-gutter-lg marker:text-light-primary dark:marker:text-dark-primary",
  ),
  ol: style<ComponentProps<"ol">>(
    "ol",
    "my-gutter-md list-decimal space-y-gutter-xs ps-gutter-lg marker:font-label marker:text-light-primary dark:marker:text-dark-primary",
  ),
  li: style<ComponentProps<"li">>(
    "li",
    `ps-gutter-xs font-body text-body-md ${ink}`,
  ),

  blockquote: style<ComponentProps<"blockquote">>(
    "blockquote",
    `my-gutter-lg border-s-4 border-light-primary bg-light-surface-container-low py-gutter-sm ps-gutter-md pe-gutter-md font-body text-body-md dark:border-dark-primary dark:bg-dark-surface-container-low ${muted} [&>p]:my-gutter-xs`,
  ),
  hr: style<ComponentProps<"hr">>(
    "hr",
    `my-gutter-xl border-0 border-t-2 ${rule}`,
  ),

  table: style(
    defaultMdxComponents.table,
    "font-body text-body-md  rounded-sm",
  ),
  thead: style<ComponentProps<"thead">>(
    "thead",
    "bg-light-surface-container-low dark:bg-dark-surface-container-low",
  ),
  th: style<ComponentProps<"th">>(
    "th",
    `border px-gutter-md py-gutter-sm text-start font-label text-label-lg uppercase ${soft} ${ink}`,
  ),
  td: style<ComponentProps<"td">>(
    "td",
    `border px-gutter-md py-gutter-sm ${soft} ${ink}`,
  ),

  // inline code only: code inside <pre> keeps the code-block styling
  code: style<ComponentProps<"code">>(
    "code",
    "not-in-[pre]:rounded-none not-in-[pre]:bg-light-surface-container not-in-[pre]:px-1.5 not-in-[pre]:py-0.5 not-in-[pre]:font-code not-in-[pre]:text-code-md not-in-[pre]:text-light-on-surface dark:not-in-[pre]:bg-dark-surface-container dark:not-in-[pre]:text-dark-on-surface",
  ),
};
