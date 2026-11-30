import { IconArrowRight } from "@tabler/icons-react";
import Link from "next/link";

import { ComponentIndex } from "@/components/docs/component-index";
import { CopyCommand } from "@/components/docs/copy-command";
import { SiteHeader } from "@/components/docs/site-header";
import { docs } from "@/content/components";
import { site } from "@/content/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
  description: site.description,
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD built from constants
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader />
      <main className="mx-auto grid w-full max-w-5xl gap-20 px-4 pt-20 pb-24 md:px-6 md:pt-28">
        <section className="grid justify-items-center gap-6 text-center">
          <span className="rounded-full border border-border bg-default px-3 py-1 text-muted-foreground text-xs">
            {docs.length} components · Base UI · MIT
          </span>
          <h1 className="max-w-3xl text-balance font-medium text-4xl tracking-tight sm:text-6xl">
            Quiet components for shadcn
          </h1>
          <p className="max-w-xl text-balance text-lg text-muted-foreground">
            A set of components for shadcn, built on Base UI, with soft
            surfaces, corners from square to pill, and calm motion. Copy the
            source into your project and make it yours.
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            <Link
              href="/docs"
              className="inline-flex h-10 items-center gap-2 rounded-full bg-primary px-5 font-medium text-primary-foreground text-sm transition-opacity hover:opacity-90"
            >
              Get started <IconArrowRight aria-hidden className="size-4" />
            </Link>
            <Link
              href="/docs/playground"
              className="inline-flex h-10 items-center rounded-full border border-border px-5 font-medium text-sm transition-colors hover:bg-default-hover"
            >
              Open playground
            </Link>
          </div>
          <div className="w-full max-w-md">
            <CopyCommand command="npx shadcn add @ortaui/style" />
          </div>
        </section>
        <ComponentIndex />
      </main>
    </>
  );
}
