import type { Metadata } from "next";
import { Oswald, IBM_Plex_Sans, Red_Hat_Mono } from "next/font/google";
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

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-oswald",
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-ibm-plex-sans",
  display: "swap",
});

const redHatMono = Red_Hat_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-red-hat-mono",
  display: "swap",
});

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${oswald.variable} ${ibmPlexSans.variable} ${redHatMono.variable}`}
      suppressHydrationWarning
    >
      <body className="flex flex-col min-h-screen bg-fd-background text-fd-foreground paper-canvas font-body antialiased transition-colors duration-state-change">
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
