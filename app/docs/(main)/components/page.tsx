import type { Metadata } from "next";

import { ComponentIndex } from "@/components/docs/component-index";
import { PageHeader } from "@/components/docs/page-header";
import { Pager } from "@/components/docs/pager";
import { docs } from "@/content/components";
import { pageMetadata } from "@/content/site";

export const metadata: Metadata = pageMetadata({
  title: "Components",
  description: `All ${docs.length} ortaui components for shadcn, built on Base UI, with install commands, live examples and props.`,
  path: "/docs/components",
});

export default function ComponentsPage() {
  return (
    <div className="grid gap-12">
      <PageHeader
        href="/docs/components"
        crumbs={[{ label: "Docs", href: "/docs" }]}
        title="Components"
        description={`${docs.length} components built on Base UI. Each page has the install command, live examples and props.`}
      />
      <ComponentIndex />
      <Pager href="/docs/components" />
    </div>
  );
}
