import { TornButton } from "@/components/ui/TornButton";
import { cn } from "@/lib/cn";
import { latestVersion, storeUrl } from "@/lib/shared";

export interface FinalBannerProps {
  className?: string;
  tagLine?: string;
  heading?: string;
  description?: string;
  storeHref?: string;
  docsHref?: string;
}

export function FinalBanner({
  className,
  tagLine = "GODOT 4 ASSET LIBRARY",
  heading = "Your game’s debugging toolkit, ready when you are.",
  description = "Bring powerful in-game tools to your Godot 4 projects with DCKit. Explore the addon, customize your setup, and integrate with confidence.",
  storeHref = storeUrl ?? "/",
  docsHref = "/docs" + latestVersion.url,
}: FinalBannerProps) {
  return (
    <section
      className={cn(
        "relative flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-xl p-gutter-xl text-left shadow-xl border bg-light-primary-container dark:bg-dark-primary-container border-light-outline-variant dark:border-dark-outline-variant",
        className,
      )}
    >
      <div className="flex flex-col gap-gutter-sm max-w-xl">
        <span className="font-label text-label-sm uppercase tracking-widest text-light-on-primary-container dark:text-dark-on-primary-container">
          {tagLine}
        </span>
        <h2 className="font-display text-headline-lg-mobile sm:text-headline-lg uppercase text-balance text-light-on-primary-container dark:text-dark-on-primary-container">
          {heading}
        </h2>
        <p className="font-body text-body-md text-pretty text-light-on-primary-container dark:text-dark-on-primary-container">
          {description}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-gutter-md shrink-0">
        <TornButton href={storeHref} variant="surface">
          GODOT ASSET STORE
        </TornButton>
        <TornButton href={docsHref} variant="inverse">
          EXPLORE GUIDES →
        </TornButton>
      </div>
    </section>
  );
}
