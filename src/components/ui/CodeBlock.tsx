"use client";

import { useState } from "react";
import { DynamicCodeBlock } from "fumadocs-ui/components/dynamic-codeblock";
import { cn } from "cn";
import { Window } from "./Window";

export interface CodeVariant {
  lang: string; // shiki lang, also the id: "gdscript" | "csharp" | "ansi" ...
  label: string;
  code: string;
}

interface LangSwitcherProps {
  variants: Pick<CodeVariant, "lang" | "label">[];
  active: string;
  onChange: (lang: string) => void;
}

export function LangSwitcher({
  variants,
  active,
  onChange,
}: LangSwitcherProps) {
  return (
    <div
      role="tablist"
      aria-label="Language"
      className="inline-flex items-center gap-gutter-xs rounded-sm bg-code-bg p-0.5"
    >
      {variants.map((v) => (
        <button
          key={v.lang}
          type="button"
          role="tab"
          aria-selected={v.lang === active}
          onClick={() => onChange(v.lang)}
          className={cn(
            "shrink-0 cursor-pointer whitespace-nowrap rounded-sm px-2.5 py-1 font-code text-[12px] leading-4.5 font-medium transition-colors duration-150",
            v.lang === active
              ? "bg-light-primary text-light-on-primary"
              : "text-code-muted hover:text-on-code",
          )}
        >
          {v.label}
        </button>
      ))}
    </div>
  );
}

export function CodeBody({ variant }: { variant: CodeVariant }) {
  return (
    <DynamicCodeBlock
      key={variant.lang}
      lang={variant.lang}
      code={variant.code}
      codeblock={{
        keepBackground: false,
        className:
          "my-0 rounded-none overflow-auto border-0 bg-transparent shadow-none",
      }}
    />
  );
}

interface CodeBlockProps {
  title: string;
  variants: CodeVariant[];
  showSwitcher?: boolean; // default true; auto-hidden for a single variant
  className?: string;
}

export function CodeBlock({
  title,
  variants,
  showSwitcher = true,
  className,
}: CodeBlockProps) {
  const [lang, setLang] = useState(variants[0].lang);
  const current = variants.find((v) => v.lang === lang) ?? variants[0];

  return (
    <Window
      title={title}
      className={className}
      actions={
        showSwitcher && variants.length > 1 ? (
          <LangSwitcher
            variants={variants}
            active={current.lang}
            onChange={setLang}
          />
        ) : null
      }
    >
      <CodeBody variant={current} />
    </Window>
  );
}
