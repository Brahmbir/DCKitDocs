"use client";

import { useMemo, useState } from "react";
import { PanelLeft, Folder, FileCode } from "lucide-react";
import { cn } from "cn";
import { Window } from "./Window";
import { CodeBody, LangSwitcher, type CodeVariant } from "./CodeBlock";

export interface EditorFile {
  name: string;
  variants: CodeVariant[];
}
export interface EditorFolder {
  name: string;
  children: EditorNode[];
}
export type EditorNode = EditorFile | EditorFolder;

const isFolder = (n: EditorNode): n is EditorFolder => "children" in n;

function flatten(nodes: EditorNode[], parent = ""): [string, EditorFile][] {
  return nodes.flatMap((n) => {
    const path = parent ? `${parent}/${n.name}` : n.name;
    return isFolder(n)
      ? flatten(n.children, path)
      : [[path, n] as [string, EditorFile]];
  });
}

interface TreeProps {
  nodes: EditorNode[];
  active: string;
  onSelect: (path: string) => void;
  parent?: string;
  depth?: number;
}

function Tree({ nodes, active, onSelect, parent = "", depth = 0 }: TreeProps) {
  return (
    <ul>
      {nodes.map((n) => {
        const path = parent ? `${parent}/${n.name}` : n.name;
        const pad = { paddingLeft: 12 + depth * 12 };
        if (isFolder(n)) {
          return (
            <li key={path}>
              <div
                style={pad}
                className="flex items-center gap-gutter-sm py-1.5 font-code text-[12px] text-code-muted"
              >
                <Folder className="size-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">{n.name}</span>
              </div>
              <Tree
                nodes={n.children}
                active={active}
                onSelect={onSelect}
                parent={path}
                depth={depth + 1}
              />
            </li>
          );
        }
        return (
          <li key={path}>
            <button
              type="button"
              onClick={() => onSelect(path)}
              style={{ ...pad, paddingRight: 12 }}
              className={cn(
                "flex w-full cursor-pointer items-center gap-gutter-sm py-1.5 text-left font-code text-[12px] transition-colors",
                path === active
                  ? "bg-light-primary/20 text-on-code"
                  : "text-code-muted hover:text-on-code",
              )}
            >
              <FileCode className="size-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">{n.name}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

interface CodeEditorProps {
  files: EditorNode[];
  showSwitcher?: boolean;
  className?: string;
}

export function CodeEditor({
  files,
  showSwitcher = true,
  className,
}: CodeEditorProps) {
  const flat = useMemo(() => flatten(files), [files]);
  const [activePath, setActivePath] = useState(flat[0][0]);
  const [lang, setLang] = useState(flat[0][1].variants[0].lang);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopOpen, setDesktopOpen] = useState(true);

  const file = (flat.find(([p]) => p === activePath) ?? flat[0])[1];
  const variant =
    file.variants.find((v) => v.lang === lang) ?? file.variants[0];

  const langs = useMemo(() => {
    const map = new Map<string, CodeVariant>();
    flat.forEach(([, f]) =>
      f.variants.forEach((v) => map.has(v.lang) || map.set(v.lang, v)),
    );
    return [...map.values()];
  }, [flat]);

  const toggle = () =>
    window.matchMedia("(min-width: 768px)").matches
      ? setDesktopOpen((v) => !v)
      : setMobileOpen((v) => !v);

  return (
    <Window
      title={file.name}
      className={className}
      bodyClassName="flex min-h-72 max-h-128 overflow-hidden"
      leading={
        <button
          type="button"
          aria-label="Toggle file list"
          aria-expanded={mobileOpen || desktopOpen}
          onClick={toggle}
          className="inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-sm bg-code-bg transition-colors hover:bg-light-primary hover:text-light-on-primary"
        >
          <PanelLeft className="size-3.5" aria-hidden="true" />
        </button>
      }
      actions={
        showSwitcher && langs.length > 1 ? (
          <LangSwitcher
            variants={langs}
            active={variant.lang}
            onChange={setLang}
          />
        ) : null
      }
    >
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close file list"
          onClick={() => setMobileOpen(false)}
          className="absolute inset-0 z-10 bg-black/50 md:hidden"
        />
      )}

      <aside
        className={cn(
          "absolute inset-y-0 left-0 z-20 w-56 overflow-y-auto border-r border-light-outline-variant/25 bg-code-bg transition-transform duration-200",
          "md:static md:z-auto md:shrink-0 md:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
          !desktopOpen && "md:hidden",
        )}
      >
        <Tree
          nodes={files}
          active={activePath}
          onSelect={(p) => {
            setActivePath(p);
            setMobileOpen(false);
          }}
        />
      </aside>

      <div className="min-w-0 flex-1 overflow-auto">
        <CodeBody variant={variant} />
      </div>
    </Window>
  );
}
