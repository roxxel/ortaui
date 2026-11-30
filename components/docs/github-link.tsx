import { IconBrandGithub } from "@tabler/icons-react";

import { Button } from "@/registry/ortaui/ui/button";

const REPO = "roxxel/ortaui";

async function getStars(): Promise<number | null> {
  try {
    const res = await fetch(`https://api.github.com/repos/${REPO}`, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    const data: { stargazers_count?: number } = await res.json();
    return data.stargazers_count ?? null;
  } catch {
    return null;
  }
}

const format = (n: number) =>
  n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}k` : String(n);

export async function GitHubLink() {
  const stars = await getStars();
  return (
    <Button
      variant="ghost"
      size="sm"
      className="gap-1.5 px-3"
      nativeButton={false}
      render={
        <a
          href={`https://github.com/${REPO}`}
          target="_blank"
          rel="noreferrer"
          aria-label={
            stars === null
              ? "GitHub"
              : `GitHub, ${stars} ${stars === 1 ? "star" : "stars"}`
          }
        />
      }
    >
      <IconBrandGithub aria-hidden className="size-4" />
      {stars === null ? null : (
        <span className="text-muted-foreground tabular-nums">
          {format(stars)}
        </span>
      )}
    </Button>
  );
}
