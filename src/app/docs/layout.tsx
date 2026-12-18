import { source } from "@/lib/source";
import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { baseOptions } from "@/lib/layout.shared";
import { ThemeToggle } from "@/components/ui/ThemeSwitch";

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
        banner: (
          <div
            key={"dckit_banner"}
            className="sm:inline hidden px-4 py-2 border-b border-[#2a2a2a] light:border-slate-200"
          >
            <h1 className="text-lg font-semibold">DCKit</h1>
            <p className="text-sm text-neutral-400">
              A Godot 4.5+ plugin for In-Game Console.
            </p>
          </div>
        ),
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
