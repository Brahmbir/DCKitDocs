// Shared look for DocsPre (MDX fences) and DocsCode (string API).
// Fumadocs only renders the header bar when a title is set; restyle it (first child of the figure).
export const DOCS_CODE_HEADER =
  "[&>div:first-child]:bg-light-surface-container-low! [&>div:first-child]:font-code [&>div:first-child]:text-label-sm [&>div:first-child]:font-medium [&>div:first-child]:text-on-code [&>div:first-child]:dark:bg-black/30!";

export const DOCS_CODE_FRAME =
  "my-gutter-lg overflow-hidden rounded-none border-2 border-light-on-surface bg-code-bg text-on-code shadow-none dark:border-dark-outline-variant dark:bg-dark-surface-container";
