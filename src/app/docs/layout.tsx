import { source } from "@/lib/source";
import { DocsLayout } from "@/layouts/docs";
import { baseOptions } from "@/lib/layout.shared";
import { ThemeToggleIcon } from "@/components/ui/ThemeSwitch";

import {
  SearchTriggerSM,
  SearchTriggerFull,
} from "@/components/util/search_trigger";

import type { Metadata } from "next";
import { siteUrl, basePath } from "@/lib/shared";

export default function Layout({ children }: LayoutProps<"/docs">) {
  const { ...Options } = baseOptions();
  return (
    <DocsLayout
      slots={{
        themeSwitch: ThemeToggleIcon,
        searchTrigger: { sm: SearchTriggerSM, full: SearchTriggerFull },
      }}
      {...Options}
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
