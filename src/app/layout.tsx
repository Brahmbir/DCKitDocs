import type { Metadata } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { Provider } from "@/components/util/provider";
import "./global.css";
import { basePath, siteUrl } from "@/lib/shared";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "DCKit — Modular In-Game Developer Console for Godot 4",
  description:
    "Modular In-Game Developer Console for Godot 4 — lexer, parser, semantic analyzer, and interactive documentation.",

  icons: {
    icon: basePath + "/logos/icon.svg",
  },

  openGraph: {
    title: "DCKit — Modular In-Game Developer Console for Godot 4",
    description:
      "Modular In-Game Developer Console for Godot 4 — lexer, parser, semantic analyzer, and interactive documentation.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DCKit — Modular In-Game Developer Console for Godot 4",
    description:
      "Modular In-Game Developer Console for Godot 4 — lexer, parser, semantic analyzer, and interactive documentation.",
  },
};

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="flex flex-col min-h-screen">
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
