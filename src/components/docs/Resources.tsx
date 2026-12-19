import { ExternalLink } from "lucide-react";
import { storeUrl } from "@/lib/shared";
import { baseOptions } from "@/lib/layout.shared";
import Link from "next/link";

const linkCls =
  "flex items-center gap-1.5 font-body text-body-md text-light-on-surface-variant transition-colors duration-state-change hover:text-light-primary dark:text-dark-on-surface-variant dark:hover:text-dark-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary";

export default function Resources() {
  return (
    <div className="mt-4 space-y-2 border-t-2 border-light-on-surface pt-3 dark:border-dark-outline-variant">
      <div className="font-label text-label-sm uppercase text-light-on-surface dark:text-dark-on-surface">
        Resources
      </div>
      <Link
        href={storeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={linkCls}
      >
        <ExternalLink
          className="size-3.5 shrink-0"
          strokeWidth={2}
          aria-hidden="true"
        />
        <span>Godot Asset Library</span>
      </Link>
      <Link
        href={baseOptions().githubUrl + "/issues"}
        target="_blank"
        rel="noopener noreferrer"
        className={linkCls}
      >
        <ExternalLink
          className="size-3.5 shrink-0"
          strokeWidth={2}
          aria-hidden="true"
        />
        <span>Report an Issue</span>
      </Link>
    </div>
  );
}
