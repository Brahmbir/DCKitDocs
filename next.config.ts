import { createMDX } from "fumadocs-mdx/next";
import type { NextConfig } from "next";
import { basePath } from "@/lib/shared";

const withMDX = createMDX();

const config: NextConfig = {
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: { unoptimized: true },
  output: "export",
  reactStrictMode: true,
};

export default withMDX(config);
