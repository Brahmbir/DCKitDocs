"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { ChevronDown, Contrast } from "lucide-react";
import { useHomeLayout } from "fumadocs-ui/layouts/home";
import { isLinkItemActive } from "fumadocs-ui/layouts/shared";
import { cn } from "@/lib/cn";

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary";

type NavItem = ReturnType<typeof useHomeLayout>["navItems"][number];
type IconItem = Extract<NavItem, { type: "icon" }>;

function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const dark = mounted && resolvedTheme === "dark";

  return (
    <div className={cn("relative shrink-0 pl-gutter-sm", className)}>
      <div
        aria-hidden="true"
        className="masking-tape pointer-events-none absolute -top-2 left-1/2 h-3 w-10 -translate-x-1/2 -rotate-2 bg-light-tape/85 dark:bg-dark-tape/85"
      />
      <button
        type="button"
        onClick={() => setTheme(dark ? "light" : "dark")}
        aria-label="Toggle light and dark print theme"
        className={cn(
          "torn-note inline-flex shrink-0 cursor-pointer items-center gap-gutter-xs whitespace-nowrap px-gutter-sm py-gutter-xs font-label text-label-sm uppercase shadow-md rotate-1 transition-transform duration-state-change hover:-translate-y-0.5",
          "bg-light-inverse-surface text-light-inverse-on-surface dark:bg-dark-inverse-surface dark:text-dark-inverse-on-surface",
          focus,
        )}
      >
        <Contrast className="size-4 shrink-0" aria-hidden="true" />
        <span className="min-w-[14ch]">
          {dark ? "INVERTED PRINT" : "AGED PAPER"}
        </span>
      </button>
    </div>
  );
}
function IconLink({ item }: { item: IconItem }) {
  const external = "external" in item && item.external;

  return (
    <Link
      href={item.url}
      aria-label={typeof item.text === "string" ? item.text : undefined}
      {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
      className={cn(
        "[&_svg]:size-5 shrink-0 rounded-sm focus-visible:ring-2 focus-visible:ring-fd-ring hover:bg-fd-accent hover:text-fd-accent-foreground p-1.5 focus-visible:outline-none transition-colors duration-100 disabled:pointer-events-none disabled:opacity-50",
        focus,
      )}
    >
      {item.icon}
    </Link>
  );
}

function isLinkItem(item: NavItem): item is Extract<NavItem, { url: string }> {
  return "url" in item && typeof item.url === "string";
}

export default function SiteHeader() {
  const pathname = usePathname();
  const { navItems, slots } = useHomeLayout();
  const [open, setOpen] = useState(false);

  const links = navItems.filter(
    (i) => (i.type ?? "main") === "main" && "url" in i && "text" in i,
  );
  const iconItems = navItems.filter(
    (i): i is IconItem => i.type === "icon" && "url" in i,
  );

  // Close the menu on navigation
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Reset when growing into the desktop layout (menu is hidden there)
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <header className="sticky top-0 z-30 w-full border-b-2 border-light-on-surface bg-light-surface/95 backdrop-blur-[2px] transition-colors duration-state-change dark:border-dark-outline-variant dark:bg-dark-surface/95">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-gutter-md px-gutter-md py-gutter-sm sm:px-gutter-xl">
        <div className="flex items-center gap-gutter-xl">
          {slots.navTitle && (
            <slots.navTitle className="inline-flex shrink-0 items-center gap-gutter-sm" />
          )}
          {/* Nav links: tablet + desktop */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-gutter-lg pt-1 md:flex"
          >
            {links.filter(isLinkItem).map((item) => {
              const active = isLinkItemActive(item, pathname);

              return (
                <Link
                  key={item.url}
                  href={item.url}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "shrink-0 whitespace-nowrap border-b-2 font-label text-label-lg uppercase transition-colors duration-state-change",
                    focus,
                    active
                      ? "border-light-primary text-light-primary dark:border-dark-primary dark:text-dark-primary"
                      : "border-transparent text-light-on-surface-variant hover:text-light-on-surface dark:text-dark-on-surface-variant dark:hover:text-dark-on-surface",
                  )}
                >
                  {item.text}
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="flex items-center gap-gutter-md lg:gap-gutter-lg">
          {/* Search: full on desktop, compact below */}
          {slots.searchTrigger && (
            <>
              <slots.searchTrigger.full
                hideIfDisabled
                className="hidden w-52 lg:flex"
              />
              <slots.searchTrigger.sm hideIfDisabled className="lg:hidden" />
            </>
          )}

          {/* Icon links + theme: desktop only */}
          <div className="hidden items-center gap-gutter-sm lg:flex">
            <ThemeToggle />
            {iconItems.map((item) => (
              <IconLink
                key={item.url}
                item={item}

                //
              />
            ))}
          </div>

          {/* Menu toggle: mobile + tablet */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            aria-controls="site-menu"
            className={cn(
              "inline-flex size-9 shrink-0 cursor-pointer items-center justify-center border-2 border-light-on-surface text-light-on-surface lg:hidden dark:border-dark-outline-variant dark:text-dark-on-surface",
              focus,
            )}
          >
            <ChevronDown
              className={cn(
                "size-5 transition-transform duration-state-change",
                open && "rotate-180",
              )}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {/* Expanding panel: mobile + tablet */}
      <div
        id="site-menu"
        className={cn(
          "grid transition-[grid-template-rows,visibility] duration-state-change lg:hidden",
          open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          <div className="mx-auto flex max-w-7xl flex-col px-gutter-md pb-gutter-md sm:px-gutter-xl">
            {/* Nav links: mobile only (tablet keeps them in the header) */}
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col md:hidden"
            >
              {links.filter(isLinkItem).map((item) => {
                const active = isLinkItemActive(item, pathname);

                return (
                  <Link
                    key={item.url}
                    href={item.url}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "border-t border-light-on-surface/20 py-gutter-md font-label text-label-lg uppercase transition-colors duration-state-change dark:border-dark-outline-variant",
                      focus,
                      active
                        ? "text-light-primary dark:text-dark-primary"
                        : "text-light-on-surface-variant hover:text-light-on-surface dark:text-dark-on-surface-variant dark:hover:text-dark-on-surface",
                    )}
                  >
                    {item.text}
                  </Link>
                );
              })}
            </nav>

            {/* Icon links + theme: mobile and tablet */}
            <div className="flex items-center justify-between gap-gutter-md border-t border-light-on-surface/20 pt-gutter-lg pb-gutter-xs pr-gutter-xs md:border-t-0 md:pt-gutter-sm dark:border-dark-outline-variant">
              <div className="flex items-center gap-gutter-sm">
                {iconItems.map((item) => (
                  <IconLink key={item.url} item={item} />
                ))}
              </div>
              <ThemeToggle className="pl-0" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
