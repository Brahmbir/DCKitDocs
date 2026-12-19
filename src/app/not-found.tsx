import Link from "next/link";
import { ArrowRight, BookOpen, ExternalLink, Home } from "lucide-react";
import { gitConfig, latestVersion } from "@/lib/shared";

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary";
const rowCls = `group flex items-center justify-between gap-gutter-md py-gutter-xs text-light-on-surface transition-colors duration-state-change hover:text-light-primary dark:text-dark-on-surface dark:hover:text-dark-primary ${focus}`;

export default function NotFound() {
  const docs = `/docs${latestVersion.url}`;
  const github = `https://github.com/${gitConfig.user}/${gitConfig.repo}`;

  const suggested = [
    { title: "Quickstart Guide", href: docs },
    { title: "API Reference", href: `${docs}/api_reference` },
    { title: "About DCKit", href: "/about" },
  ];

  return (
    <main className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-12 items-center gap-gutter-lg px-gutter-md py-gutter-lg sm:gap-gutter-xl sm:px-gutter-xl sm:py-gutter-xl">
      {/* Poster */}
      <section
        aria-label="404 error poster"
        className="relative col-span-12 flex min-h-80 flex-col justify-between overflow-hidden border border-light-outline-variant bg-light-primary-container p-gutter-lg shadow-xl sm:min-h-96 sm:p-gutter-xl lg:col-span-7 dark:border-dark-outline-variant dark:bg-dark-primary-container"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-10 flex gap-gutter-md opacity-95 sm:right-16"
        >
          <div className="w-4 bg-light-surface-container-low sm:w-6 dark:bg-dark-surface-container-low" />
          <div className="w-7 bg-light-surface-container-low sm:w-10 dark:bg-dark-surface-container-low" />
        </div>

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-gutter-sm sm:gap-gutter-md">
          <span className="border border-light-on-surface bg-light-surface-container-lowest px-gutter-sm py-gutter-xs font-label text-label-sm uppercase text-light-on-surface dark:border-dark-outline-variant dark:bg-dark-surface-container-low dark:text-dark-on-surface">
            ERR // 404_NOT_FOUND
          </span>
          <span className="bg-light-inverse-surface px-gutter-sm py-gutter-xs font-label text-label-sm uppercase text-light-inverse-on-surface dark:bg-dark-inverse-surface dark:text-dark-inverse-on-surface">
            DCKIT DOCS
          </span>
        </div>

        <div className="relative z-10 -mx-gutter-lg my-gutter-lg bg-light-inverse-surface px-gutter-lg py-gutter-md shadow-lg sm:-mx-gutter-xl sm:my-gutter-xl sm:px-gutter-xl sm:py-gutter-lg dark:bg-dark-inverse-surface">
          <h1 className="font-display text-[80px] font-bold uppercase leading-19 tracking-tighter tabular-nums text-light-inverse-on-surface sm:text-display-lg dark:text-dark-inverse-on-surface">
            404
          </h1>
        </div>

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-gutter-sm sm:gap-gutter-md">
          <span className="font-label text-label-lg uppercase text-light-on-primary-container dark:text-dark-on-primary-container">
            MISSING DOCUMENTATION ROUTE
          </span>
          <span className="max-w-50 truncate bg-light-inverse-surface px-gutter-sm py-gutter-xs font-code text-code-md text-light-inverse-on-surface sm:max-w-70 dark:bg-dark-inverse-surface dark:text-dark-inverse-on-surface">
            ADDRESS_UNRESOLVED
          </span>
        </div>
      </section>

      {/* Recovery card */}
      <section
        aria-label="Recovery actions"
        className="relative col-span-12 pt-gutter-md lg:col-span-5"
      >
        <div
          aria-hidden="true"
          className="masking-tape pointer-events-none absolute left-10 top-1 z-20 h-5 w-20 -rotate-3 bg-light-tape/85 dark:bg-dark-tape/85"
        />
        <div
          aria-hidden="true"
          className="masking-tape pointer-events-none absolute right-10 top-1 z-20 h-5 w-16 rotate-2 bg-light-tape/85 dark:bg-dark-tape/85"
        />

        <div className="torn-card flex flex-col gap-gutter-lg border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg shadow-xl sm:p-gutter-xl md:-rotate-1 dark:border-dark-outline-variant dark:bg-dark-surface-container-low">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm uppercase text-light-primary dark:text-dark-primary">
              ROUTE NOT REGISTERED
            </span>
            <h2 className="text-balance font-headline text-headline-lg-mobile text-light-on-surface sm:text-headline-lg dark:text-dark-on-surface">
              Page Not Found
            </h2>
            <p className="text-pretty font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              The requested documentation path does not exist or has been
              relocated.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md">
            <Link
              href="/"
              className={`torn-btn inline-flex shrink-0 items-center gap-gutter-xs whitespace-nowrap bg-light-primary px-gutter-lg py-gutter-sm font-label text-label-lg uppercase text-light-on-primary shadow-md transition-transform duration-state-change hover:-translate-y-0.5 dark:bg-dark-primary dark:text-dark-on-primary ${focus}`}
            >
              <Home
                className="size-4 shrink-0"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span>Return Home</span>
            </Link>
            <Link
              href={docs}
              className={`inline-flex shrink-0 items-center gap-gutter-xs whitespace-nowrap border-2 border-light-on-surface bg-light-surface-container-low px-gutter-lg py-gutter-sm font-label text-label-lg uppercase text-light-on-surface transition-colors duration-state-change hover:bg-light-surface-container dark:border-dark-outline-variant dark:bg-dark-surface-container dark:text-dark-on-surface dark:hover:bg-dark-surface-container-low ${focus}`}
            >
              <BookOpen
                className="size-4 shrink-0"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span>Browse Docs</span>
            </Link>
          </div>

          <div className="flex flex-col gap-gutter-sm border-t border-light-outline-variant pt-gutter-md dark:border-dark-outline-variant">
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Suggested Pages
            </span>
            <div className="flex flex-col divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
              {suggested.map((l) => (
                <Link key={l.href} href={l.href} className={rowCls}>
                  <span className="font-title text-title-md">{l.title}</span>
                  <ArrowRight
                    className="size-4 shrink-0 transition-transform duration-state-change group-hover:translate-x-0.5"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </Link>
              ))}
              <a
                href={github}
                target="_blank"
                rel="noreferrer noopener"
                className={rowCls}
              >
                <span className="font-title text-title-md">
                  GitHub Repository
                </span>
                <ExternalLink
                  className="size-4 shrink-0 transition-transform duration-state-change group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
