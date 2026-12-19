"use client";

import type { ComponentProps } from "react";
import { useDocsLayout } from "../client";
import { cn } from "../../../lib/cn";
import { SidebarIcon } from "lucide-react";
import { buttonVariants } from "../../../components/ui/button";

export function Header(props: ComponentProps<"header">) {
  const {
    isNavTransparent,
    slots,
    props: { nav },
  } = useDocsLayout();

  return (
    <header
      id="nd-subnav"
      data-transparent={isNavTransparent}
      {...props}
      className={cn(
        "[grid-area:header] sticky top-(--fd-docs-row-1) z-30 flex items-center ps-gutter-md pe-gutter-sm h-(--fd-header-height) border-b-2 border-light-on-surface bg-light-surface/95 backdrop-blur-[2px] transition-colors duration-state-change md:hidden max-md:layout:[--fd-header-height:--spacing(16)] dark:border-dark-outline-variant dark:bg-dark-surface/95",
        props.className,
      )}
    >
      {slots.navTitle && (
        <slots.navTitle className="inline-flex items-center gap-2.5 font-semibold" />
      )}
      <div className="flex-1">{nav?.children}</div>
      <div className="flex gap-2">
        {slots.searchTrigger && (
          <slots.searchTrigger.sm hideIfDisabled className="p-2" />
        )}
        {slots.sidebar && (
          <slots.sidebar.trigger
            className={cn(
              buttonVariants({
                variant: "ghost",
                size: "icon-sm",
                className: "p-2",
              }),
            )}
          >
            <SidebarIcon />
          </slots.sidebar.trigger>
        )}
      </div>
    </header>
  );
}
