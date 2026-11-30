import { SiteHeader } from "@/components/docs/site-chrome";

/** Shared chrome for everything under /docs: the docs pages and the playground. */
export default function DocsRootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <SiteHeader />
      {children}
    </>
  );
}
