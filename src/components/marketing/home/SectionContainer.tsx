import { cn } from "cn";
import * as React from "react";

export default function Section(
  props: React.ComponentPropsWithoutRef<"section">,
) {
  return (
    <section
      className={cn(
        "w-full max-w-6xl mx-auto px-4 sm:px-6 py-12 grid gap-4",
        props.className,
      )}
      {...props}
    >
      {props.children}
    </section>
  );
}

export interface IHeadingProps extends Omit<
  React.ComponentPropsWithoutRef<"div">,
  "children"
> {
  heading?: String;
  tagLine?: String;
}
export const Heading = (props: IHeadingProps) => {
  return (
    <>
      {props.heading && (
        <div className="flex flex-col justify-self-start">
          {props.tagLine && (
            <span className="uppercase text-xs ml-2 mr-auto leading-4 font-semibold tracking-widest text-fd-primary">
              {props.tagLine}
            </span>
          )}

          <h2 className="mt-1 font-display text-2xl leading-8 md:leading-10.5 font-bold tracking-[-0.7px] text-fd-foreground sm:text-3xl">
            {props.heading}
          </h2>
        </div>
      )}
    </>
  );
};
