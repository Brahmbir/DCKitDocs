"use client";

import { useTranslations } from "@fuma-translate/react";
import { cn } from "../../../../lib/cn";
import { isActive } from "../../../../lib/urls";
import { useFooterItems } from "fumadocs-ui/utils/use-footer-items";
import { usePathname } from "fumadocs-core/framework";
import Link from "fumadocs-core/link";
import type * as PageTree from "fumadocs-core/page-tree";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { type ComponentProps, useMemo } from "react";

type Item = Pick<PageTree.Item, "name" | "description" | "url">;

export interface FooterProps extends ComponentProps<"div"> {
  /**
   * Items including information for the next and previous page
   */
  items?: {
    previous?: Item;
    next?: Item;
  };
}

export function Footer({ items, children, className, ...props }: FooterProps) {
  const footerList = useFooterItems();
  const pathname = usePathname();
  const { previous, next } = useMemo(() => {
    if (items) return items;

    const idx = footerList.findIndex((item) => isActive(item.url, pathname));

    if (idx === -1) return {};
    return {
      previous: footerList[idx - 1],
      next: footerList[idx + 1],
    };
  }, [footerList, items, pathname]);

  return (
    <>
      <div
        className={cn(
          "@container grid gap-4",
          previous && next ? "grid-cols-2" : "grid-cols-1",
          className,
        )}
        {...props}
      >
        {previous && <FooterItem item={previous} index={0} />}
        {next && <FooterItem item={next} index={1} />}
      </div>
      {children}
    </>
  );
}

function FooterItem({ item, index }: { item: Item; index: 0 | 1 }) {
  const t = useTranslations({ note: "pagination" });
  const Icon = index === 0 ? ChevronLeft : ChevronRight;

  return (
    <Link
      href={item.url}
      className={cn(
        "flex flex-col gap-2 rounded-md border p-4 text-sm transition-colors hover:bg-fd-accent/80 hover:text-fd-accent-foreground @max-lg:col-span-full",
        index === 1 && "text-end",
      )}
    >
      <div
        className={cn(
          "inline-flex items-center gap-1.5 font-label text-label-lg uppercase text-light-primary dark:text-dark-primary",
          index === 1 && "flex-row-reverse",
        )}
      >
        <Icon
          className={cn(
            "-mx-1 size-4 shrink-0 transition-transform duration-state-change rtl:rotate-180",
            index === 0
              ? "group-hover:-translate-x-0.5"
              : "group-hover:translate-x-0.5",
          )}
        />
        <p className="font-title text-title-md normal-case text-light-on-surface dark:text-dark-on-surface">
          {item.name}
        </p>
      </div>
      <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
        {item.description ??
          (index === 0 ? t("Previous Page") : t("Next Page"))}
      </p>
    </Link>
  );
}
