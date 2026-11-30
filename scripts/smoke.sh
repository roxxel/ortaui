#!/usr/bin/env bash
# Smoke test: build the registry, serve it locally, scaffold a throwaway
# Next + Tailwind v4 app, `shadcn add` every item from the local URL, then
# typecheck and build the app.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PORT="${SMOKE_PORT:-4873}"
TMP="$(mktemp -d)"
SERVER_PID=""
cleanup() {
  [ -n "$SERVER_PID" ] && { kill "$SERVER_PID"; wait "$SERVER_PID"; } 2>/dev/null || true
  [ -n "${SMOKE_KEEP:-}" ] && echo "kept: $TMP" || rm -rf "$TMP"
}
trap cleanup EXIT

cd "$ROOT"
pnpm registry:build

python3 -m http.server "$PORT" --bind 127.0.0.1 --directory public >/dev/null 2>&1 &
SERVER_PID=$!
for _ in $(seq 1 30); do
  curl -sf "http://127.0.0.1:$PORT/r/registry.json" >/dev/null && break
  sleep 0.2
done

ITEMS="$(node -e 'const r=require("./public/r/registry.json");console.log(r.items.map(i=>"@ortaui/"+i.name).join(" "))')"
echo "items: $ITEMS"

cd "$TMP"
pnpm create next-app@latest app --ts --tailwind --app --biome --no-src-dir \
  --import-alias "@/*" --use-pnpm --disable-git --yes
cd app

cat > components.json <<JSON
{
  "\$schema": "https://ui.shadcn.com/schema.json",
  "style": "base-nova",
  "rsc": true,
  "tsx": true,
  "tailwind": { "config": "", "css": "app/globals.css", "baseColor": "neutral", "cssVariables": true, "prefix": "" },
  "iconLibrary": "tabler",
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui",
    "lib": "@/lib",
    "hooks": "@/hooks"
  },
  "registries": { "@ortaui": "http://127.0.0.1:$PORT/r/{name}.json" }
}
JSON

"$ROOT/node_modules/.bin/shadcn" add $ITEMS --yes --overwrite

# A page that uses every component, so unused-export tree shaking can't hide errors.
cat > app/smoke-imports.ts <<'TS'
export * from "@/components/ui/button";
export * from "@/components/ui/checkbox";
export * from "@/components/ui/field";
export * from "@/components/ui/input";
export * from "@/components/ui/label";
export * from "@/components/ui/radio-group";
export * from "@/components/ui/select";
export * from "@/components/ui/slider";
export * from "@/components/ui/switch";
export * from "@/components/ui/textarea";
export * from "@/components/ui/alert-dialog";
export * from "@/components/ui/command";
export * from "@/components/ui/context-menu";
export * from "@/components/ui/dialog";
export * from "@/components/ui/drawer";
export * from "@/components/ui/dropdown-menu";
export * from "@/components/ui/hover-card";
export * from "@/components/ui/menubar";
export * from "@/components/ui/popover";
export * from "@/components/ui/sheet";
export * from "@/components/ui/sonner";
export * from "@/components/ui/tooltip";
export * from "@/components/ui/accordion";
export * from "@/components/ui/alert";
export * from "@/components/ui/aspect-ratio";
export * from "@/components/ui/avatar";
export * from "@/components/ui/badge";
export * from "@/components/ui/breadcrumb";
export * from "@/components/ui/button-group";
export * from "@/components/ui/card";
export * from "@/components/ui/chip";
export * from "@/components/ui/collapsible";
export * from "@/components/ui/empty";
export * from "@/components/ui/input-group";
export * from "@/components/ui/input-otp";
export * from "@/components/ui/item";
export * from "@/components/ui/kbd";
export * from "@/components/ui/navigation-menu";
export * from "@/components/ui/pagination";
export * from "@/components/ui/progress";
export * from "@/components/ui/scroll-area";
export * from "@/components/ui/separator";
export * from "@/components/ui/skeleton";
export * from "@/components/ui/spinner";
export * from "@/components/ui/surface";
export * from "@/components/ui/table";
export * from "@/components/ui/tabs";
export * from "@/components/ui/toggle";
export * from "@/components/ui/toggle-group";
export * from "@/components/ui/app-bar";
export * from "@/components/ui/calendar";
export * from "@/components/ui/carousel";
export * from "@/components/ui/combobox";
export * from "@/components/ui/date-picker";
export * from "@/components/ui/direction";
export * from "@/components/ui/lightbox";
export * from "@/components/ui/native-select";
export * from "@/components/ui/resizable";
export * from "@/components/ui/search-input";
export * from "@/components/ui/sidebar";
export * from "@/hooks/use-mobile";
export * from "@/hooks/use-sliding-highlight";
export * from "@/lib/motion";
export * from "@/lib/surface-look";
export * from "@/lib/utils";
TS

pnpm exec tsc --noEmit
pnpm exec next build
echo "smoke: ok"
