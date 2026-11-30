import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Onest } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import { SITE_THEME_SCRIPT } from "@/components/docs/site-theme";
import { sharedOpenGraph, sharedTwitter, site } from "@/content/site";
import { Toaster } from "@/registry/ortaui/ui/sonner";

const onest = Onest({
  subsets: ["latin"],
  variable: "--font-onest",
  weight: ["400", "500", "600"],
});
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-plex-mono",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} · Quiet components for shadcn`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "shadcn",
    "shadcn/ui",
    "Base UI",
    "React",
    "components",
    "Tailwind CSS",
    "registry",
    "accessible",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    ...sharedOpenGraph,
    title: site.name,
    description: site.description,
    url: "/",
  },
  twitter: {
    ...sharedTwitter,
    title: site.name,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${onest.variable} ${plexMono.variable}`}
    >
      <head>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: static script, applies the saved radius/accent before paint */}
        <script dangerouslySetInnerHTML={{ __html: SITE_THEME_SCRIPT }} />
      </head>
      <body className="font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
