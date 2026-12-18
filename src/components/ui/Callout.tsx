import type { ReactNode } from "react";
import { cn } from "cn";
import {
  Lightbulb,
  Info,
  AlertTriangle,
  AlertCircle,
  MessageSquareWarning,
} from "lucide-react";

type CalloutType = "default" | "info" | "warning" | "error" | "important";

interface CalloutProps {
  type?: CalloutType;
  emoji?: ReactNode;
  title?: string;
  children: ReactNode;
}
const VARIANTS = {
  default: {
    box: "bg-success-container text-on-success-container selection:bg-success selection:text-on-success",
    icon: "text-success",
    Icon: Lightbulb,
  },
  info: {
    box: "bg-info-container text-on-info-container selection:bg-info selection:text-on-info",
    icon: "text-info",
    Icon: Info,
  },
  warning: {
    box: "bg-warning-container text-on-warning-container selection:bg-warning selection:text-on-warning",
    icon: "text-warning",
    Icon: AlertTriangle,
  },
  error: {
    box: "bg-error-container text-on-error-container selection:bg-error selection:text-on-error",
    icon: "text-error",
    Icon: AlertCircle,
  },
  important: {
    box: "bg-important-container text-on-important-container selection:bg-important selection:text-on-important",
    icon: "text-important",
    Icon: MessageSquareWarning,
  },
} satisfies Record<
  CalloutType,
  { box: string; icon: string; Icon: React.ElementType }
>;

export function Callout({
  type = "default",
  emoji,
  title,
  children,
}: CalloutProps) {
  const { box, icon, Icon } = VARIANTS[type];

  return (
    <div
      role={type === "error" || type === "warning" ? "alert" : "note"}
      className={cn(
        "my-6 flex p-4 text-left gap-3 rounded-md antialiased",
        box,
      )}
    >
      <span
        className={cn(
          "mt-0.5 shrink-0 justify-center text-base leading-none",
          icon,
        )}
        aria-hidden="true"
      >
        {emoji ?? <Icon className="size-5" />}
      </span>

      <div
        className={cn(
          "min-w-0 flex-1 flex flex-col",
          "[&_h1]:font-headline [&_h2]:font-headline",
          "[&_h1]:text-xl [&_h2]:text-lg",
          "[&_h1]:leading-7 [&_h2]:leading-6",
          "[&_h1]:font-bold [&_h2]:font-semibold",
          "[&_h1]:text-current [&_h2]:text-current",
        )}
      >
        {title && (
          <h1 className="my-0! pb-1.5 font-semibold text-current">{title}</h1>
        )}
        <div
          className={cn(
            "font-body leading-5.75 text-pretty text-current",
            "*:first:mt-0 *:last:mb-0",
            "[&_code]:text-current  [&_p]:text-current [&_li]:text-current [&_strong]:text-current",
            "[&_a]:text-current [&_a]:underline [&_a]:underline-offset-2",
          )}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
