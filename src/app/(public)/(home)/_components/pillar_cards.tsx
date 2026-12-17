import { cn } from "cn";
import { Layers, Terminal, ListClock } from "lucide-react";
import type { LucideIcon } from "lucide-react/types";

export interface IPillarCardsProps {}

export function PillarCards(props: IPillarCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* PIL-01: Command History & Autocomplete */}
      <Cards
        number={1}
        icon={ListClock}
        leftFooter="REACTIVE SYNC"
        rightFooter="HISTORY RECALL"
      >
        <h3 className="font-display font-bold text-xl sm:text-2xl text-fd-foreground mb-2">
          Command History & Autocomplete
        </h3>

        <p className="font-mono text-xs text-fd-muted-foreground leading-relaxed">
          Speed up your workflow with command suggestions and instant
          completion. Recall previous commands, navigate execution history, and
          discover available commands without leaving the console.
        </p>
      </Cards>
      {/* PIL-02: Batch Runner */}
      <Cards
        number={2}
        icon={Layers}
        leftFooter="SCRIPT CHAINS"
        rightFooter="AUTOMATION MACROS"
      >
        <h3 className="font-display font-bold text-xl sm:text-2xl text-fd-foreground mb-2">
          Batch Runner
        </h3>

        <p className="font-mono text-xs text-fd-muted-foreground leading-relaxed">
          Script complex sequences, chain commands with semicolons, and run
          automated <code className="text-pillar-2">.txt</code> batch files for
          reproducible QA testing, stress passes, and automated scenarios.
        </p>
      </Cards>
      {/* PIL-03: Simple Syntax */}
      <Cards
        number={3}
        icon={Terminal}
        leftFooter={"ZERO FRICTION"}
        rightFooter={"FAILSAFE PARSING"}
      >
        <h3 className="font-display font-bold text-xl sm:text-2xl text-fd-foreground mb-2">
          Simple Syntax
        </h3>
        <p className="font-mono text-xs text-fd-muted-foreground leading-relaxed">
          Ergonomic, forgiving parser supporting positional arguments, fallbacks
          <code className="text-pillar-3">{' ${name:"default_name"} '}</code>,
          constructors, quoted strings, and inline comments (
          <code className="text-pillar-3">#</code>).
        </p>
      </Cards>
    </div>
  );
}

interface ICardProps extends React.ComponentPropsWithoutRef<"div"> {
  number: number;
  icon: LucideIcon;
  leftFooter: string;
  rightFooter: string;
}

const pillarColors = {
  1: {
    text: "text-pillar-1",
    border: "hover:border-pillar-1",
    bg: "bg-pillar-1-bg",
  },
  2: {
    text: "text-pillar-2",
    border: "hover:border-pillar-2",
    bg: "bg-pillar-2-bg",
  },
  3: {
    text: "text-pillar-3",
    border: "hover:border-pillar-3",
    bg: "bg-pillar-3-bg",
  },
} as const;

const Cards = ({ icon: Icon, ...props }: ICardProps) => {
  const color =
    pillarColors[props.number as keyof typeof pillarColors] ?? pillarColors[1];

  return (
    <div
      className={cn(
        "p-6 sm:p-8 rounded-lg bg-fd-card text-fd-card-foreground border border-fd-border transition-all flex flex-col justify-between group shadow-lg",
        color.border,
      )}
    >
      <div>
        <div className="flex items-center justify-between mb-6">
          <span
            className={cn(
              "font-mono text-xs font-bold tracking-widest",
              color.text,
            )}
          >
            {"PIL-0" + props.number}
          </span>

          <div
            className={cn(
              "p-2 rounded group-hover:scale-110 transition-transform",
              color.bg,
              color.text,
            )}
          >
            <Icon className="w-5 h-5" />
          </div>
        </div>

        {props.children}
      </div>

      <div className="mt-8 pt-4 border-t border-fd-border flex items-center justify-between text-xs font-mono">
        <span className={cn(color.text, "font-semibold uppercase")}>
          {props.leftFooter}
        </span>

        <span className="text-fd-muted-foreground uppercase">
          {props.rightFooter}
        </span>
      </div>
    </div>
  );
};
