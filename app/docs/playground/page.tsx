import type { Metadata } from "next";

import { PlaygroundShell } from "@/components/playground/shell";

export const metadata: Metadata = { title: "Playground" };

export default function PlaygroundPage() {
  return <PlaygroundShell />;
}
