import { source } from "@/lib/source";
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  MarkdownCopyButton,
  ViewOptionsPopover,
} from "@/layouts/docs/page";
import { notFound, redirect } from "next/navigation";
import { getMDXComponents } from "@/components/util/mdx";
import type { Metadata } from "next";
import { createRelativeLink } from "fumadocs-ui/mdx";
import {
  docsRepo,
  getPageImageUrl,
  getPageMarkdownUrl,
  latestVersion,
} from "@/lib/shared";
import Resources from "@/components/docs/Resources";
import { mdxElements } from "@/components/util/mdx-elements";

export default async function Page(props: PageProps<"/docs/[[...slug]]">) {
  const params = await props.params;

  if (!params.slug?.length) {
    redirect(`/docs${latestVersion.url}`);
  }

  const page = source.getPage(params.slug);
  if (!page) notFound();

  const MDX = page.data.body;
  const markdownUrl = getPageMarkdownUrl(page).url;

  return (
    <DocsPage
      toc={page.data.toc}
      full={page.data.full}
      breadcrumb={{
        includeRoot: true,
        includePage: true,
        includeSeparator: true,
      }}
      tableOfContent={{
        footer: <Resources />,
      }}
    >
      <DocsTitle className="font-display text-display-md-mobile sm:text-display-md uppercase text-light-on-surface dark:text-dark-on-surface">
        {page.data.title}
      </DocsTitle>
      <DocsDescription className="mb-0 font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
        {page.data.description}
      </DocsDescription>
      <div className="flex flex-row gap-2 items-center pb-6 border-b-2 border-light-on-surface dark:border-dark-outline-variant">
        <MarkdownCopyButton
          className="[&_svg]:text-current"
          markdownUrl={markdownUrl}
        />
        <ViewOptionsPopover
          markdownUrl={markdownUrl}
          githubUrl={`https://github.com/${docsRepo.user}/${docsRepo.repo}/blob/${docsRepo.branch}/content/docs/${page.path}`}
        />
      </div>
      <DocsBody>
        <MDX
          components={getMDXComponents({
            // this allows you to link to other pages with relative file paths
            a: createRelativeLink(source, page, mdxElements.a),
          })}
        />
      </DocsBody>
    </DocsPage>
  );
}

export async function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata(
  props: PageProps<"/docs/[[...slug]]">,
): Promise<Metadata> {
  const params = await props.params;

  const page = source.getPage(params.slug);
  if (!page) notFound();

  return {
    title: page.data.title,
    description: page.data.description,
    openGraph: {
      images: getPageImageUrl(page).url,
    },
  };
}
