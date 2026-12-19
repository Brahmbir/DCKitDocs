import { cva, type VariantProps } from "class-variance-authority";

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary";

const primary =
  "bg-light-primary text-light-on-primary hover:-translate-y-0.5 dark:bg-dark-primary dark:text-dark-on-primary";

const variants = {
  default: primary,
  primary,
  outline:
    "border-2 border-light-on-surface text-light-on-surface hover:bg-light-surface-container-low dark:border-dark-outline-variant dark:text-dark-on-surface dark:hover:bg-dark-surface-container-low",
  ghost:
    "text-light-on-surface-variant dark:text-dark-on-surface-variant focus-visible:ring-fd-ring hover:bg-fd-accent hover:text-fd-accent-foreground",
  secondary:
    "bg-light-inverse-surface text-light-inverse-on-surface hover:-translate-y-0.5 dark:bg-dark-inverse-surface dark:text-dark-inverse-on-surface [&_svg]:text-current",
} as const;

export const buttonVariants = cva(
  `inline-flex items-center justify-center rounded-none p-2 font-label text-label-sm uppercase whitespace-nowrap transition-[transform,background-color,color] duration-state-change disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-hidden ${focus}`,
  {
    variants: {
      variant: variants,
      color: variants,
      size: {
        sm: "gap-1 px-2 py-1.5 text-xs",
        icon: "p-1.5 [&_svg]:size-5",
        "icon-sm": "p-1.5 [&_svg]:size-4.5",
        "icon-xs": "p-1 [&_svg]:size-4",
      },
    },
  },
);

export type ButtonProps = VariantProps<typeof buttonVariants>;
