"use client";

import { IconCheck, IconCopy } from "@tabler/icons-react";
import * as React from "react";

import { Button } from "@/registry/ortaui/ui/button";

export function CopyCommand({ command }: { command: string }) {
  const [copied, setCopied] = React.useState(false);
  return (
    <div className="flex items-center justify-between gap-3 rounded-full border border-border bg-surface-secondary py-1 pr-1 pl-5">
      <code className="min-w-0 truncate font-mono text-sm font-medium">
        {command}
      </code>
      <Button
        variant="outline"
        size="icon"
        aria-label="Copy command"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(command);
          } catch {
            return; // clipboard blocked (permissions, insecure context): leave the icon as is
          }
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        }}
      >
        {copied ? (
          <IconCheck aria-hidden className="size-4" />
        ) : (
          <IconCopy aria-hidden className="size-4" />
        )}
      </Button>
    </div>
  );
}
