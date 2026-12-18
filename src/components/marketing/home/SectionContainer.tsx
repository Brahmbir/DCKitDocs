import { cn } from "cn";
import * as React from "react";

export default function Section(
  props: React.ComponentPropsWithoutRef<"section">,
) {
  return (
    <section
      className={cn(
        "w-full max-w-6xl mx-auto px-4 grid gap-4",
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

  rightComp?: React.ReactNode;
}
export const Heading = (props: IHeadingProps) => {
  return (
    <>
      {props.heading && (
        <div className="flex flex-col justify-self-start ">
          {props.tagLine && (
            <span className="font-label text-xs leading-4 tracking-widest font-semibold uppercase ml-2 text-left text-fd-primary">
              {props.tagLine}
            </span>
          )}

          <h2 className="font-headline text-3xl text-left leading-8 md:text-4xl md:leading-10.5 font-bold tracking-wider text-fd-foreground text-balance">
            {props.heading}
          </h2>
        </div>
      )}
    </>
  );
};
