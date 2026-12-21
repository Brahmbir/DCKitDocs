import type { ElementType, ReactNode } from "react";
import {
  AlertCircle,
  AlertTriangle,
  Bookmark,
  Info,
  Lightbulb,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { TapedSurface } from "@/components/marketing/shared/TornPaper";

type Variant = "warning" | "info" | "tip" | "error" | "note";

const V: Record<
  Variant,
  {
    box: string;
    label: string;
    icon: string;
    Icon: ElementType;
    tilt: string;
    tape: string;
    role: string;
  }
> = {
  warning: {
    box: "bg-light-primary-container text-light-on-primary-container dark:bg-dark-primary-container dark:text-dark-on-primary-container",
    label: "",
    icon: "",
    Icon: AlertTriangle,
    role: "alert",
    tilt: "-rotate-1",
    tape: "-top-3 left-8 w-20 h-4 -rotate-3",
  },
  info: {
    box: "bg-light-surface-container-low text-light-on-surface dark:bg-dark-surface-container-low dark:text-dark-on-surface",
    label: "text-light-primary dark:text-dark-primary",
    icon: "text-light-primary dark:text-dark-primary",
    Icon: Info,
    role: "note",
    tilt: "rotate-1",
    tape: "-top-3 right-10 w-20 h-4 rotate-2",
  },
  tip: {
    box: "bg-light-surface-container-lowest text-light-on-surface dark:bg-dark-surface-container dark:text-dark-on-surface",
    label: "text-light-primary dark:text-dark-primary",
    icon: "text-light-primary dark:text-dark-primary",
    Icon: Lightbulb,
    role: "note",
    tilt: "-rotate-1",
    tape: "-top-3 left-1/2 -translate-x-1/2 w-20 h-4 rotate-1",
  },
  error: {
    box: "bg-light-error-container text-light-on-error-container dark:bg-dark-error-container dark:text-dark-on-error-container",
    label: "",
    icon: "",
    Icon: AlertCircle,
    role: "alert",
    tilt: "rotate-1",
    tape: "-top-3 left-12 w-20 h-4 -rotate-2",
  },
  note: {
    box: "bg-light-surface-container-low text-light-on-surface dark:bg-dark-surface-container dark:text-dark-on-surface border-l-4 border-light-primary dark:border-dark-primary shadow-md",
    label: "text-light-primary dark:text-dark-primary",
    icon: "text-light-primary dark:text-dark-primary",
    Icon: Bookmark,
    role: "note",
    tilt: "",
    tape: "-top-1 left-8 w-16 h-4 -rotate-2 z-10",
  },
};

interface TornCalloutProps {
  variant?: Variant;
  /** Short caps label, e.g. "RELEASE STRIPPING". Variant prefix is added automatically. */
  title?: string;
  /** Disable the playful rotation */
  flat?: boolean;
  children: ReactNode;
}

export function TornCallout({
  variant = "info",
  title,
  flat,
  children,
}: TornCalloutProps) {
  const v = V[variant];
  const Icon = v.Icon;
  return (
    <TapedSurface
      className={cn("my-gutter-lg", !flat && v.tilt)}
      tapeClassName={v.tape}
    >
      <div
        role={v.role}
        className={cn(
          "torn-note relative flex items-start gap-gutter-md p-gutter-lg",
          variant === "note" && "px-gutter-xl",
          v.box,
        )}
      >
        <Icon
          className={cn("mt-0.5 size-5 shrink-0", v.icon)}
          aria-hidden="true"
        />
        <div className="flex min-w-0 flex-1 flex-col gap-gutter-xs">
          {title && (
            <span
              className={cn("font-label text-label-sm! uppercase", v.label)}
            >
              {variant.toUpperCase()} // {title}
            </span>
          )}
          <div className="font-body text-body-md! text-pretty [&_code]:font-code [&_p]:m-0">
            {children}
          </div>
        </div>
      </div>
    </TapedSurface>
  );
}

const LEGACY = {
  info: "info",
  warn: "warning",
  warning: "warning",
  error: "error",
  success: "tip",
  idea: "tip",
} as const;

/** Fumadocs-compatible <Callout type="warn" title="…"> routed through the torn-paper design. */
export function Callout({
  type = "info",
  title,
  children,
}: {
  type?: keyof typeof LEGACY;
  title?: string;
  children: ReactNode;
}) {
  return (
    <TornCallout variant={LEGACY[type] ?? "info"} title={title} flat>
      {children}
    </TornCallout>
  );
}
