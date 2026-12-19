import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const variants = {
  primary:
    "bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary",
  inverse:
    "bg-light-inverse-surface text-light-inverse-on-surface dark:bg-dark-inverse-surface dark:text-dark-inverse-on-surface",
  surface:
    "bg-light-surface-container-low text-light-on-surface dark:bg-dark-surface-container-low dark:text-dark-on-surface",
};

type Props = {
  variant?: keyof typeof variants;
  className?: string;
  children: ReactNode;
} & (
  | { href: string; onClick?: never }
  | { href?: undefined; onClick: () => void }
);

export function TornButton({
  href,
  variant = "primary",
  className,
  children,
  ...props
}: Props) {
  const cls = cn(
    "torn-btn inline-flex items-center justify-center px-gutter-xl py-gutter-md font-label text-label-lg uppercase tracking-wider shadow-md whitespace-nowrap transition-transform duration-state-change ease-state-change hover:-translate-y-0.5",
    variants[variant],
    className,
  );

  if (!href)
    return (
      <button type="button" onClick={props.onClick} className={cls}>
        {children}
      </button>
    );
  const external = /^https?:\/\//.test(href);
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {children}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
