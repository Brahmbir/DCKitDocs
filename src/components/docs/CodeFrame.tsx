import type { ReactNode } from "react";
import { cn } from "cn";
import { PanelLeft } from "lucide-react";

export interface CodeFrameTab<T extends string = string> {
  id: T;
  label: string;
}

interface CodeFrameProps<T extends string> {
  filename: string;
  children: ReactNode;
  tabs?: readonly CodeFrameTab<T>[];
  activeTab?: T;
  onTabChange?: (id: T) => void;
  tabsLabel?: string;
  sidebar?: ReactNode;
  sidebarOpen?: boolean;
  onSidebarToggle?: () => void;
  className?: string;
}

export function CodeFrame<T extends string>({
  filename,
  children,
  tabs,
  activeTab,
  onTabChange,
  tabsLabel = "Language",
  sidebar,
  sidebarOpen = true,
  onSidebarToggle,
  className,
}: CodeFrameProps<T>) {
  return (
    <figure
      className={cn(
        "overflow-hidden rounded-md border border-light-outline-variant/25 bg-code-bg text-on-code",
        className,
      )}
    >
      <figcaption className="flex flex-wrap items-center justify-between gap-gutter-md bg-light-inverse-surface px-gutter-md py-gutter-sm text-light-inverse-on-surface">
        <div className="flex min-w-0 items-center gap-gutter-sm">
          {sidebar && (
            <button
              type="button"
              aria-expanded={sidebarOpen}
              aria-label="Toggle file list"
              onClick={onSidebarToggle}
              className="inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-sm bg-code-bg text-light-inverse-on-surface transition-colors duration-150 hover:bg-light-primary hover:text-light-on-primary"
            >
              <PanelLeft className="size-3.5" aria-hidden="true" />
            </button>
          )}
          <span className="truncate font-code text-[12px] leading-4.5 font-medium">
            {filename}
          </span>
        </div>

        {tabs && (
          <div
            role="tablist"
            aria-label={tabsLabel}
            className="inline-flex items-center gap-gutter-xs rounded-sm bg-code-bg p-0.5"
          >
            {tabs.map((tab) => {
              const active = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onTabChange?.(tab.id)}
                  className={cn(
                    "shrink-0 cursor-pointer whitespace-nowrap rounded-sm px-2.5 py-1 font-code text-[12px] leading-4.5 font-medium transition-colors duration-150",
                    active
                      ? "bg-light-primary text-light-on-primary"
                      : "text-code-muted hover:text-on-code",
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        )}
      </figcaption>

      <div className="flex">
        {sidebar && sidebarOpen && (
          <aside className="w-48 shrink-0 border-r border-light-outline-variant/25">
            {sidebar}
          </aside>
        )}
        <div className="min-w-0 flex-1 overflow-auto text-left text-xs sm:text-sm">
          {children}
        </div>
      </div>
    </figure>
  );
}
