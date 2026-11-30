import Link from "next/link";
import type * as React from "react";

import { PagerArrows } from "@/components/docs/pager";

/** Breadcrumb trail, title, description and header arrows of a docs page. */
export function PageHeader({
  href,
  crumbs,
  title,
  description,
  children,
}: {
  href: string;
  crumbs: { label: string; href?: string }[];
  title: string;
  description: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <header className="grid gap-3">
      <div className="flex items-center justify-between gap-4">
        <ol className="flex items-center gap-1.5 text-muted-foreground text-sm">
          {crumbs.map((c, i) => (
            <li key={c.label} className="flex items-center gap-1.5">
              {i > 0 ? <span aria-hidden>/</span> : null}
              {c.href ? (
                <Link href={c.href} className="hover:text-foreground">
                  {c.label}
                </Link>
              ) : (
                <span>{c.label}</span>
              )}
            </li>
          ))}
        </ol>
        <PagerArrows href={href} />
      </div>
      <h1 className="font-medium text-4xl tracking-tight">{title}</h1>
      <p className="max-w-2xl text-base text-muted-foreground">{description}</p>
      {children}
    </header>
  );
}
