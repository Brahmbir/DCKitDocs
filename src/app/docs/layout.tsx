import { source } from "@/lib/source";
import { DocsLayout } from "@/layouts/docs";
import { baseOptions } from "@/lib/layout.shared";
// import { ThemeToggle } from "@/components/ui/ThemeSwitch";

import {
  SearchTriggerSM,
  SearchTriggerFull,
} from "@/components/util/search_trigger";

import type { Metadata } from "next";
import { siteUrl, basePath } from "@/lib/shared";

export default function Layout({ children }: LayoutProps<"/docs">) {
  const { githubUrl, ...Options } = baseOptions();
  return (
    <DocsLayout
      containerProps={{}}
      slots={{
        themeSwitch: false,
        searchTrigger: { sm: SearchTriggerSM, full: SearchTriggerFull },
      }}
      {...Options}
      sidebar={{
        footer: <>fucking Test</>,
      }}
      tabMode="top"
      tree={source.getPageTree()}
    >
      {children}
    </DocsLayout>
  );
}

export const metadata: Metadata = {
  metadataBase: new URL(`${siteUrl}${basePath}/`),
};
