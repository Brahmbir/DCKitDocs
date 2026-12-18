import type { ReactNode } from "react";
import { TapedSurface } from "@/components/marketing/shared/TornPaper";
import { cn } from "@/lib/cn";

type Pillar = {
  title: string;
  description: ReactNode;
  metaLeft: string;
  metaRight: string;
  rotation: string;
  tape: string;
  surface: string;
};

const low = "bg-light-surface-container-low dark:bg-dark-surface-container-low";
const lowest =
  "bg-light-surface-container-lowest dark:bg-dark-surface-container-low";

const code = "font-code text-light-primary dark:text-dark-primary";

const PILLARS: Pillar[] = [
  {
    title: "Command History & Autocomplete",
    description:
      "Speed up your workflow with command suggestions and instant completion. Recall previous commands, navigate execution history, and discover available commands without leaving the console.",
    metaLeft: "REACTIVE SYNC",
    metaRight: "· HISTORY RECALL",
    rotation: "-rotate-1",
    tape: "-top-3 left-8 w-20 h-6 -rotate-2",
    surface: low,
  },
  {
    title: "Batch Runner",
    description: (
      <>
        Script complex sequences, chain commands with semicolons, and run
        automated <code className={code}>.txt</code> batch files for
        reproducible QA testing, stress passes, and automated scenarios.
      </>
    ),
    metaLeft: "SCRIPT CHAINS",
    metaRight: "· AUTOMATION MACROS",
    rotation: "rotate-1",
    tape: "-top-3 right-10 w-20 h-5 rotate-2",
    surface: lowest,
  },
  {
    title: "Simple Syntax",
    description: (
      <>
        Ergonomic, forgiving parser supporting positional arguments, fallbacks{" "}
        <code className={code}>{'${name:"default_name"}'}</code>, constructors,
        quoted strings, and inline comments (<code className={code}>#</code>).
      </>
    ),
    metaLeft: "ZERO FRICTION",
    metaRight: "· FAILSAFE PARSING",
    rotation: "-rotate-1",
    tape: "-top-3 left-1/2 -translate-x-1/2 w-20 h-6 rotate-1",
    surface: low,
  },
];

const ruled = "border-light-outline-variant dark:border-dark-outline-variant";

export interface PillarCardsProps {
  className?: string;
}
export function PillarCards({ className }: PillarCardsProps) {
  return (
    <section
      className={cn(
        className,
        "flex flex-col gap-gutter-lg text-left border-t-2 border-light-on-surface dark:border-dark-outline-variant pt-gutter-xl",
      )}
    >
      <div className="flex items-center justify-between gap-gutter-md">
        <span className="font-label text-label-sm uppercase text-light-primary dark:text-dark-primary">
          CORE ARCHITECTURE // THREE PILLARS
        </span>
        <span className="font-label text-label-sm uppercase tabular-nums text-light-on-surface-variant dark:text-dark-on-surface-variant">
          PIL-01 — PIL-03
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl items-stretch">
        {PILLARS.map((p, i) => (
          <TapedSurface
            key={p.title}
            className={cn("flex", p.rotation)}
            tapeClassName={p.tape}
          >
            <article
              className={cn(
                "torn-card flex flex-1 flex-col justify-between gap-gutter-md p-gutter-xl border shadow-md",
                p.surface,
                ruled,
              )}
            >
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-label text-label-sm uppercase text-light-primary dark:text-dark-primary">
                  {`PIL-0${i + 1}`}
                </span>
                <h3 className="font-headline text-headline-md uppercase text-light-on-surface dark:text-dark-on-surface">
                  {p.title}
                </h3>
                <p className="font-body text-body-md text-pretty text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {p.description}
                </p>
              </div>
              <div
                className={cn(
                  "flex flex-wrap gap-gutter-sm pt-gutter-sm border-t",
                  ruled,
                )}
              >
                <span className="font-label text-label-sm uppercase text-light-on-surface dark:text-dark-on-surface">
                  {p.metaLeft}
                </span>
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {p.metaRight}
                </span>
              </div>
            </article>
          </TapedSurface>
        ))}
      </div>
    </section>
  );
}
