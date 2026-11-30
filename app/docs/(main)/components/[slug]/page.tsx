import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CopyCommand } from "@/components/docs/copy-command";
import { PageHeader } from "@/components/docs/page-header";
import { Pager } from "@/components/docs/pager";
import { DocHeading, PropsTable } from "@/components/docs/preview";
import { docs } from "@/content/components";
import { groupOf } from "@/content/nav";
import { pageMetadata } from "@/content/site";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return docs.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = docs.find((d) => d.slug === slug);
  if (!doc) return {};
  return pageMetadata({
    title: doc.title,
    description: `${doc.description} An accessible ${doc.title} component for shadcn, built on Base UI.`,
    path: `/docs/components/${doc.slug}`,
  });
}

export default async function ComponentPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const doc = docs.find((d) => d.slug === slug);
  if (!doc) notFound();
  const href = `/docs/components/${doc.slug}`;
  const group = groupOf(doc.slug);
  return (
    <article className="grid gap-12">
      <PageHeader
        href={href}
        crumbs={[
          { label: "Components", href: "/docs/components" },
          ...(group ? [{ label: group }] : []),
        ]}
        title={doc.title}
        description={doc.description}
      />
      <section className="grid gap-4">
        <DocHeading>Installation</DocHeading>
        <CopyCommand command={`npx shadcn add @ortaui/${doc.slug}`} />
      </section>
      <section className="grid gap-8">
        <DocHeading>Examples</DocHeading>
        {doc.previews}
      </section>
      {doc.notes?.length ? (
        <section className="grid gap-4">
          <DocHeading>Notes</DocHeading>
          <ul className="grid list-disc gap-2 pl-5 text-muted-foreground text-sm leading-relaxed marker:text-muted-foreground/50">
            {doc.notes.map((note) => (
              <li key={note}>
                {note.split(/(`[^`]+`)/).map((part, i) =>
                  part.startsWith("`") ? (
                    <code
                      // biome-ignore lint/suspicious/noArrayIndexKey: static text split
                      key={i}
                      className="rounded-md bg-default px-1.5 py-0.5 font-mono text-[0.85em] text-foreground"
                    >
                      {part.slice(1, -1)}
                    </code>
                  ) : (
                    part
                  ),
                )}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <section className="grid gap-4">
        <DocHeading id="api-reference">API reference</DocHeading>
        <PropsTable rows={doc.props} />
      </section>
      <Pager href={href} />
    </article>
  );
}
