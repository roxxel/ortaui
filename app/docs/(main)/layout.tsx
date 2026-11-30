import { DocsSidebar } from "@/components/docs/docs-sidebar";
import { Toc } from "@/components/docs/toc";
import { navGroups } from "@/content/nav";
import { ScrollArea } from "@/registry/ortaui/ui/scroll-area";

export default function DocsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="mx-auto flex w-full max-w-screen-2xl gap-8 px-4 md:px-6 lg:gap-12">
      <DocsSidebar groups={navGroups} />
      <main
        data-toc-root
        className="min-w-0 flex-1 pt-8 pb-24 md:pt-10 xl:max-w-3xl"
      >
        {children}
      </main>
      <aside className="sticky top-14 hidden h-[calc(100svh-3.5rem)] w-52 shrink-0 xl:block">
        <ScrollArea className="h-full" viewportProps={{ className: "py-10" }}>
          <Toc />
        </ScrollArea>
      </aside>
    </div>
  );
}
