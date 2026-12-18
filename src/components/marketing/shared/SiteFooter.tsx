import Link from "next/link";
import AuthorLink from "@/components/brand/AuthorLink";
import { baseOptions } from "@/lib/layout.shared";
import { latestVersion, storeUrl } from "@/lib/shared";
import { cn } from "@/lib/cn";

const muted = "text-light-on-surface-variant dark:text-dark-on-surface-variant";
const linkCls =
  "transition-colors duration-state-change hover:text-light-primary dark:hover:text-dark-primary";

interface FooterLinkItem {
  label: string;
  href: string;
}

export interface SiteFooterProps {
  className?: string;
  links?: FooterLinkItem[];
}

export default function SiteFooter({ className, links }: SiteFooterProps) {
  const items: FooterLinkItem[] = links ?? [
    { label: "GODOT ASSET STORE", href: storeUrl },
    { label: "GITHUB REPO", href: baseOptions().githubUrl ?? "/" },
    { label: "DOCS", href: "/docs" + latestVersion.url },
  ];

  return (
    <footer
      className={cn(
        "w-full border-t border-light-outline-variant dark:border-dark-outline-variant",
        className,
      )}
    >
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-xl py-gutter-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-sm font-label text-label-sm text-left">
        <p className={muted}>
          © {new Date().getFullYear()} DCKIT ADDON · MAINTAINED BY{" "}
          <AuthorLink className="uppercase" />
        </p>

        <nav
          aria-label="Footer"
          className={cn("flex flex-wrap items-center gap-gutter-sm", muted)}
        >
          {items.map((l, i) => {
            const external = /^https?:\/\//.test(l.href);
            return (
              <span key={l.label} className="flex items-center gap-gutter-sm">
                {i > 0 && <span aria-hidden="true">·</span>}
                <Link
                  href={l.href}
                  className={linkCls}
                  {...(external && {
                    target: "_blank",
                    rel: "noopener noreferrer",
                  })}
                >
                  {l.label}
                </Link>
              </span>
            );
          })}
        </nav>
      </div>
    </footer>
  );
}
