import type { Metadata } from "next";

import { CopyCommand } from "@/components/docs/copy-command";
import { PageHeader } from "@/components/docs/page-header";
import { Pager } from "@/components/docs/pager";
import { DocHeading } from "@/components/docs/preview";
import { pageMetadata } from "@/content/site";

export const metadata: Metadata = pageMetadata({
  title: "Introduction",
  description:
    "Get started with ortaui: add the registry to components.json and install quiet, accessible shadcn components built on Base UI.",
  path: "/docs",
});

const registry = `{
  "registries": {
    "@ortaui": "https://orta.roxxel.me/r/{name}.json"
  }
}`;

export default function IntroductionPage() {
  return (
    <div className="grid gap-12">
      <PageHeader
        href="/docs"
        crumbs={[{ label: "Docs" }]}
        title="Introduction"
        description="ortaui is a set of quiet, accessible components for shadcn, built on Base UI. You copy the source into your project and own it."
      />
      <p className="max-w-xl text-muted-foreground">
        The name comes from Lake Orta, a small, still lake in northern Italy.
        The components aim for the same calm: soft surfaces, corners from square
        to pill, and motion that settles instead of bouncing.
      </p>
      <section className="grid gap-4">
        <DocHeading>Installation</DocHeading>
        <p className="text-muted-foreground">
          Add the registry to{" "}
          <code className="font-mono text-foreground text-sm">
            components.json
          </code>
          :
        </p>
        <pre className="overflow-x-auto rounded-3xl border border-border bg-surface-secondary p-5 font-mono text-sm">
          {registry}
        </pre>
        <p className="text-muted-foreground">
          Then install the base style (colours, radius and motion):
        </p>
        <CopyCommand command="npx shadcn add @ortaui/style" />
      </section>
      <section className="grid gap-4">
        <DocHeading id="adding-components">Adding components</DocHeading>
        <p className="text-muted-foreground">
          Each component installs by name. Every component page shows its
          install command, live examples and props.
        </p>
        <CopyCommand command="npx shadcn add @ortaui/button" />
      </section>
      <Pager href="/docs" />
    </div>
  );
}
