"use client";

import * as React from "react";

import { Chip } from "@/registry/ortaui/ui/chip";

const topics = ["Design", "Motion", "Type", "Color"];

/** Toggle and removable chips need state, so they live in a client module. */
export function ChipToggleDemo() {
  const [on, setOn] = React.useState<string[]>(["Motion"]);
  return (
    <>
      {topics.map((t) => (
        <Chip
          key={t}
          pressed={on.includes(t)}
          onPressedChange={(p) =>
            setOn((cur) => (p ? [...cur, t] : cur.filter((x) => x !== t)))
          }
        >
          {t}
        </Chip>
      ))}
    </>
  );
}

export function ChipRemovableDemo() {
  const [tags, setTags] = React.useState(["Design", "Quiet", "Base UI"]);
  return (
    <>
      {tags.map((t) => (
        <Chip
          key={t}
          onRemove={() => setTags((cur) => cur.filter((x) => x !== t))}
        >
          {t}
        </Chip>
      ))}
      {tags.length === 0 ? (
        <span className="text-muted-foreground text-sm font-medium">
          All removed
        </span>
      ) : null}
    </>
  );
}
