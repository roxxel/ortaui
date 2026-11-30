import type { Metadata } from "next";
import { IBM_Plex_Mono, Onest } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import { SITE_THEME_SCRIPT } from "@/components/docs/site-theme";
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
  metadataBase: new URL("https://orta.roxxel.me"),
  title: { default: "ortaui", template: "%s · ortaui" },
  description:
    "Quiet, accessible components for shadcn, built on Base UI. Soft surfaces, corners from square to pill, and calm motion.",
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
