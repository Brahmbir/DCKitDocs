import type { Metadata } from "next";
import AuthorLink from "@/components/brand/AuthorLink";
import { TapedSurface } from "@/components/marketing/shared/TornPaper";
import { TornButton } from "@/components/ui/TornButton";
import { baseOptions } from "@/lib/layout.shared";
import { latestVersion } from "@/lib/shared";

export const metadata: Metadata = {
  title: "About — DCKit",
  description:
    "Architecture and design philosophy behind DCKit, the in-game developer console add-on for Godot 4.",
};

const COLUMNS = [
  {
    eyebrow: "01 // WHY DCKIT EXISTS",
    heading: "Zero-friction debugging",
    body: "Drops into your project as a self-contained add-on. Command pipeline, syntax-highlighted input, autocompletion, reactive variable binding, and batch scripting work out of the box.",
  },
  {
    eyebrow: "02 // DUAL LANGUAGE",
    heading: "GDScript & C# parity",
    body: "Whether your project is pure GDScript or Godot .NET, DCKit provides strongly typed callback bindings, natural lambda delegates, and seamless cross-language variable sharing.",
  },
  {
    eyebrow: "03 // OPEN SOURCE",
    heading: "MIT & community driven",
    body: "Feedback, issues, feature requests, and pull requests are welcome on the official GitHub repository.",
  },
];

const SPECS = [
  { label: "ENGINE VERSION", value: "Godot 4.5+" },
  {
    label: "RELEASE STAGE",
    value: latestVersion.label.toUpperCase(),
    accent: true,
  },
  { label: "LANGUAGES", value: "GDScript & C#" },
  { label: "LICENSE", value: "MIT License" },
];

const rule = "border-light-on-surface dark:border-dark-outline-variant";
const eyebrow =
  "font-label text-label-sm uppercase text-light-primary dark:text-dark-primary";
const muted = "text-light-on-surface-variant dark:text-dark-on-surface-variant";

export default function AboutPage() {
  const githubUrl = baseOptions().githubUrl ?? "/";

  return (
    <main className="flex-1 w-full max-w-5xl mx-auto px-gutter-md sm:px-gutter-xl pt-24 pb-section flex flex-col gap-section text-left">
      <section
        className={`flex flex-col gap-gutter-md border-b-2 pb-gutter-xl ${rule}`}
      >
        <span className={eyebrow}>PROJECT OVERVIEW // ARCHITECTURE</span>
        <h1 className="font-display text-display-md-mobile sm:text-display-md uppercase text-balance text-light-on-surface dark:text-dark-on-surface">
          Built for Godot projects that ship.
        </h1>
        <p
          className={`font-body text-body-lg max-w-prose text-pretty ${muted}`}
        >
          DCKit is an extensible, full-featured in-game developer console for
          Godot 4, developed and maintained by <AuthorLink variant="link" />. It
          stays out of your way during development and disappears cleanly in
          release builds.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl">
        {COLUMNS.map((c) => (
          <article
            key={c.eyebrow}
            className={`flex flex-col gap-gutter-sm border-t-2 pt-gutter-lg ${rule}`}
          >
            <span className={eyebrow}>{c.eyebrow}</span>
            <h2 className="font-headline text-headline-md uppercase text-light-on-surface dark:text-dark-on-surface">
              {c.heading}
            </h2>
            <p className={`font-body text-body-md text-pretty ${muted}`}>
              {c.body}
            </p>
          </article>
        ))}
      </section>

      <section aria-label="Engine specifications">
        <dl
          className={`grid grid-cols-2 sm:grid-cols-4 gap-gutter-lg border-y-2 py-gutter-lg ${rule}`}
        >
          {SPECS.map((s) => (
            <div key={s.label} className="flex flex-col gap-gutter-xs">
              <dt className={`font-label text-label-sm ${muted}`}>{s.label}</dt>
              <dd
                className={`font-label text-label-lg ${
                  s.accent
                    ? "text-light-primary dark:text-dark-primary"
                    : "text-light-on-surface dark:text-dark-on-surface"
                }`}
              >
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <TapedSurface
        className="-rotate-1 max-w-2xl"
        tapeClassName="-top-3 left-10 w-24 h-5 -rotate-2 shadow-sm"
      >
        <article className="torn-card flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-lg p-gutter-xl shadow-lg border bg-light-surface-container-low dark:bg-dark-surface-container-low border-light-outline-variant dark:border-dark-outline-variant">
          <div className="flex flex-col gap-gutter-xs">
            <span className={eyebrow}>CREATED BY</span>
            <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              <AuthorLink />
            </h3>
            <p className={`font-body text-body-md ${muted}`}>
              Building game development and runtime diagnostic tooling for Godot
              4.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-md shrink-0">
            <TornButton href={githubUrl} variant="inverse">
              GITHUB →
            </TornButton>
            <TornButton href={"/docs" + latestVersion.url} variant="primary">
              DOCS
            </TornButton>
          </div>
        </article>
      </TapedSurface>
    </main>
  );
}
