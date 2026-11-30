import type { Metadata } from "next";

export const site = {
  name: "ortaui",
  url: "https://orta.roxxel.me",
  description:
    "Quiet, accessible components for shadcn, built on Base UI. Soft surfaces, corners from square to pill, and calm motion.",
};

const ogImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "ortaui — quiet components for shadcn, built on Base UI",
};

/** Page-level openGraph/twitter replace the layout's, so every page repeats these. */
export const sharedOpenGraph = {
  type: "website",
  siteName: site.name,
  locale: "en_US",
  images: [ogImage],
} satisfies Metadata["openGraph"];

export const sharedTwitter = {
  card: "summary_large_image",
  images: [ogImage.url],
} satisfies Metadata["twitter"];

/** Per-page metadata with a canonical URL and matching Open Graph tags. */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title?: string;
  description: string;
  path: string;
}): Metadata {
  const ogTitle = title ? `${title} · ${site.name}` : site.name;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...sharedOpenGraph, title: ogTitle, description, url: path },
    twitter: { ...sharedTwitter, title: ogTitle, description },
  };
}
