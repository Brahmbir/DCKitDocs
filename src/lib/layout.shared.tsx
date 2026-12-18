import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";
import { appName, gitConfig, latestVersion } from "./shared";
import { BrandLogo } from "@/components/brand/BrandLogo";

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: <BrandLogo name={appName} />,
    },
    links: [
      {
        text: "DOCS",
        url: "/docs" + latestVersion.url,
        on: "nav",
        active: "nested-url",
      },
      {
        text: "API REFERENCE",
        url: "/docs" + latestVersion.url + "/api_reference",
        on: "nav",
        active: "nested-url",
      },
      { text: "ABOUT", url: "/about", on: "all" },
    ],
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
  };
}
