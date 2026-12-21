"use client";

import { TapedSurface } from "@/components/marketing/shared/TornPaper";
import { CodeBlock } from "@/components/mdx-components/CodeBlock";
import { cn } from "@/lib/cn";

export interface ApiPreviewSectionProps {
  gdscriptCode?: string;
  csharpCode?: string;
  className?: string;
  codeClassName?: string;
  tagLine?: string;
  heading?: string;
  description?: string;
  noteTitle?: string;
  noteText?: string;
}

export function ApiPreviewSection({
  gdscriptCode = "",
  csharpCode = "",
  className,
  codeClassName,
  tagLine = "ZERO-FRICTION INTEGRATION",
  heading = "Register commands in one call.",
  description = "Enable the plugin in Project Settings and DCKit wires up its autoload singleton, variable store, and console UI automatically. Register commands anywhere in your scene tree or run them programmatically.",
  noteTitle = "RELEASE-SAFE BY DEFAULT",
  noteText = "The console UI spawns automatically in debug builds and stays disabled in release exports unless explicitly enabled.",
}: ApiPreviewSectionProps) {
  return (
    <section
      className={cn(
        "grid grid-cols-12 gap-gutter-xl items-start text-left border-t-2 border-light-on-surface dark:border-dark-outline-variant pt-gutter-xl",
        className,
      )}
    >
      <div className="col-span-12 lg:col-span-5 flex flex-col gap-gutter-lg">
        <span className="font-label text-label-sm uppercase text-light-primary dark:text-dark-primary">
          {tagLine}
        </span>
        <h2 className="font-display text-display-md-mobile sm:text-display-md uppercase text-balance text-light-on-surface dark:text-dark-on-surface">
          {heading}
        </h2>
        <p className="font-body text-body-md text-pretty text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {description}
        </p>

        <TapedSurface
          className="rotate-1"
          tapeClassName="-top-3 left-6 w-20 h-6 -rotate-2"
        >
          <div
            role="note"
            className="torn-note flex flex-col gap-gutter-xs p-gutter-lg shadow-md border bg-light-surface-container-low dark:bg-dark-surface-container-low border-light-outline-variant dark:border-dark-outline-variant"
          >
            <span className="font-label text-label-sm uppercase text-light-primary dark:text-dark-primary">
              {noteTitle}
            </span>
            <span className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
              {noteText}
            </span>
          </div>
        </TapedSurface>
      </div>

      <div className="col-span-12 lg:col-span-7 min-w-0">
        <CodeBlock
          title="camera_rig"
          className={codeClassName}
          variants={[
            { lang: "gdscript", label: "GDScript", code: gdscriptCode },
            { lang: "csharp", label: "C#", code: csharpCode },
          ]}
        />
      </div>
    </section>
  );
}
