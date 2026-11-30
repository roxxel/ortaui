import type { Metadata } from "next";

import { PlaygroundShell } from "@/components/playground/shell";
import { pageMetadata } from "@/content/site";

export const metadata: Metadata = pageMetadata({
  title: "Playground",
  description:
    "Try ortaui components together in full example apps, and tune radius, accent colour and font live.",
  path: "/docs/playground",
});

export default function PlaygroundPage() {
  return <PlaygroundShell />;
}
