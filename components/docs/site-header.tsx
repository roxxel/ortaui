import Link from "next/link";
import { GitHubLink } from "@/components/docs/github-link";
import { OrtaMark } from "@/components/docs/orta-mark";
import { DocsSearch } from "@/components/docs/search";
import { MobileNav, TopNav } from "@/components/docs/site-nav";
import { ThemeToggle } from "@/components/docs/theme-toggle";
import { navGroups } from "@/content/nav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-border border-b bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-screen-2xl items-center gap-4 px-4 md:px-6">
        <MobileNav groups={navGroups} />
        <Link
          href="/"
          className="flex items-center gap-1.5 font-semibold text-lg tracking-tight"
        >
          <OrtaMark className="size-5 text-primary" />
          ortaui
        </Link>
        <TopNav />
        <div className="ml-auto flex items-center gap-1">
          <DocsSearch groups={navGroups} />
          <ThemeToggle />
          <GitHubLink />
        </div>
      </div>
    </header>
  );
}
