import { cn } from "cn";
import { TapedSurface } from "../shared/TornPaper";
import { TornButton } from "@/components/ui/TornButton";

const border =
  "border border-light-outline-variant dark:border-dark-outline-variant";
const cream =
  "bg-light-surface-container-low dark:bg-dark-surface-container-low";

type Feature = { title: string; text: string };

export type HeroProps = {
  version?: string;
  platforms?: string;
  title?: string;
  tagline?: string;
  statusLabel?: string;
  statusText?: string;
  features?: Feature[];
  docsHref?: string;
  addonHref?: string;
  className?: string;
};

const defaults: Required<Omit<HeroProps, "className">> = {
  version: "v1.0.0 // GODOT 4.5+",
  platforms: "GDSCRIPT + C#",
  title: "DCKIT",
  tagline:
    "The high-performance, extensible in-game developer console for Godot 4.",
  statusLabel: "RELEASE 1.0.0 // MIT LICENSE",
  statusText: "Copy \\dckit into \\addons · Enable in Project Settings",
  features: [
    {
      title: "01. Drop-in setup",
      text: "Wires up its autoload singleton, variable store, and UI automatically.",
    },
    {
      title: "02. Autocomplete & batching",
      text: "Syntax-highlighted input, history recall, and .txt batch scripts.",
    },
    {
      title: "03. Release-safe",
      text: "Spawns in debug builds and stays disabled in release exports.",
    },
  ],
  docsHref: "/docs",
  addonHref: "https://github.com/Brahmbir/DCKit",
};

export function Hero(props: HeroProps) {
  const p = { ...defaults, ...props };
  return (
    <section
      className={cn(
        "grid grid-cols-12 gap-gutter-xl items-center",
        props.className,
      )}
    >
      <div
        className={`col-span-12 lg:col-span-7 relative min-h-96 overflow-hidden flex flex-col justify-between p-gutter-xl shadow-xl bg-light-primary-container dark:bg-dark-primary-container ${border}`}
      >
        <div
          aria-hidden
          className="absolute inset-y-0 right-16 flex gap-gutter-md pointer-events-none"
        >
          {["w-6", "w-10", "w-4"].map((w) => (
            <div key={w} className={`${w} ${cream}`} />
          ))}
        </div>
        <div
          aria-hidden
          className="absolute bottom-0 left-12 h-36 flex gap-gutter-sm pointer-events-none"
        >
          {["w-4", "w-8"].map((w) => (
            <div key={w} className={`${w} ${cream}`} />
          ))}
        </div>

        <div className="relative z-10 flex items-center justify-between gap-gutter-sm">
          <span className="font-label text-label-sm uppercase tracking-widest text-light-on-primary-container dark:text-dark-on-primary-container">
            {p.version}
          </span>
          <span className="px-gutter-sm py-gutter-xs font-label text-label-sm uppercase whitespace-nowrap bg-light-inverse-surface text-light-inverse-on-surface dark:bg-dark-surface-container-lowest dark:text-dark-on-surface">
            {p.platforms}
          </span>
        </div>

        <div className="relative z-10 -mx-gutter-xl my-gutter-xl px-gutter-xl py-gutter-lg shadow-lg bg-light-inverse-surface dark:bg-dark-surface-container-lowest">
          <h1 className="font-display text-[72px] sm:text-display-lg uppercase tracking-tight leading-none text-light-inverse-on-surface dark:text-dark-on-surface">
            {p.title}
          </h1>
        </div>

        <div
          className={`relative z-10 max-w-lg px-gutter-md py-gutter-sm shadow-md border border-light-on-surface dark:border-dark-outline-variant ${cream}`}
        >
          <p className="font-body text-body-lg text-pretty text-light-on-surface dark:text-dark-on-surface">
            {p.tagline}
          </p>
        </div>
      </div>

      <div className="col-span-12 lg:col-span-5 flex flex-col gap-gutter-xl">
        <TapedSurface
          className="self-start -rotate-1"
          tapeClassName="-top-3 left-6 w-20 h-5 -rotate-3 shadow-sm"
        >
          <div
            className={`torn-note px-gutter-lg py-gutter-md shadow-md ${cream} ${border}`}
          >
            <p className="font-label text-label-sm uppercase text-light-primary dark:text-dark-primary">
              {p.statusLabel}
            </p>
            <p className="mt-gutter-xs font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {p.statusText}
            </p>
          </div>
        </TapedSurface>

        <TapedSurface
          className="rotate-1"
          tapeClassName="-top-3 right-8 w-24 h-5 rotate-2 shadow-sm"
        >
          <article
            className={`torn-card flex flex-col gap-gutter-md p-gutter-xl shadow-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low ${border}`}
          >
            {p.features.map((f, i) => (
              <p
                key={f.title}
                className={`font-body text-body-md text-light-on-surface dark:text-dark-on-surface ${
                  i < p.features.length - 1
                    ? "pb-gutter-sm border-b border-light-outline-variant dark:border-dark-outline-variant"
                    : ""
                }`}
              >
                <span className="font-label text-label-lg text-light-primary dark:text-dark-primary">
                  {f.title}
                </span>{" "}
                — {f.text}
              </p>
            ))}
          </article>
        </TapedSurface>

        <div className="flex flex-wrap items-center gap-gutter-md">
          <TornButton href={p.docsHref}>READ DOCS →</TornButton>
          <TornButton href={p.addonHref} variant="inverse">
            GET ADDON
          </TornButton>
        </div>
      </div>
    </section>
  );
}
