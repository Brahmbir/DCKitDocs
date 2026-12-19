import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";
import { cn } from "@/lib/cn";

interface StepProps {
  title: string;
  children?: ReactNode;
  /** injected by <Steps> */
  index?: number;
  last?: boolean;
}

export function Step({ title, children, index = 0, last }: StepProps) {
  return (
    <li className="relative">
      <span
        className={cn(
          "absolute -left-11 top-0 flex size-7 items-center justify-center font-label text-label-sm",
          last
            ? "bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary"
            : "bg-light-inverse-surface text-light-inverse-on-surface dark:bg-dark-inverse-surface dark:text-dark-inverse-on-surface",
        )}
        aria-hidden="true"
      >
        {String(index + 1).padStart(2, "0")}
      </span>
      <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">{title}</h3>
      <div className="mt-gutter-xs font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant [&_code]:font-code">
        {children}
      </div>
    </li>
  );
}

export function Steps({ children }: { children: ReactNode }) {
  const items = Children.toArray(children).filter(isValidElement) as ReactElement<StepProps>[];
  return (
    <ol className="relative my-gutter-md ml-gutter-md flex list-none flex-col gap-gutter-lg border-l-2 border-light-on-surface pl-gutter-xl dark:border-dark-outline-variant">
      {items.map((el, i) => cloneElement(el, { index: i, last: i === items.length - 1 }))}
    </ol>
  );
}
