import Link from "next/link";

import { DocHeading } from "@/components/docs/preview";
import { componentGroups } from "@/content/nav";

/** Every component, grouped as in the sidebar. */
export function ComponentIndex() {
  return (
    <div className="grid gap-10">
      {componentGroups.map((g) => (
        <section key={g.title} className="grid gap-3">
          <DocHeading>{g.title}</DocHeading>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {g.items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex h-11 items-center rounded-2xl border border-border bg-surface px-4 font-medium text-sm transition-colors hover:bg-default-hover"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
