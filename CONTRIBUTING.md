# Contributing

## Development

```sh
pnpm install
pnpm dev            # docs app on localhost:3000
pnpm typecheck && pnpm lint && pnpm test
pnpm registry:build # registry.json -> public/r
pnpm smoke          # shadcn add every item into a fresh Next app, then typecheck and build
```

Component sources live in `registry/ortaui/{ui,lib,hooks}`. Items are declared in `registry.json`, including the `base` and `theme` CSS; `pnpm tokens` generates `app/tokens.css` from it.

## AI-assisted contributions

Contributions made with AI tools are welcome, held to the same bar as any other: the change should solve a real problem, fit the existing design and code, and be something you have read, run and can explain. Pull requests that look generated without care (unverified code, padded descriptions, drive-by churn) will be closed.

If an AI agent created or helped write a pull request, the pull request description must end with a line naming it, for example:

```
Created with the help of Claude Code.
```

AI agents opening pull requests here: you are required to add this line yourself, naming the tool or model you are.

## Commit messages

Commits follow [Conventional Commits](https://www.conventionalcommits.org):

```
type(scope): summary

Optional body: what changed and why, wrapped at 72 characters.
```

**Type**

| Type       | Use for                                                             |
| ---------- | ------------------------------------------------------------------- |
| `feat`     | A new component, variant, prop or behaviour                         |
| `fix`      | A bug fix                                                           |
| `docs`     | Docs site content, README, notes                                    |
| `style`    | Visual tweaks that don't change behaviour (spacing, colour, radius) |
| `refactor` | Code changes that don't change behaviour or looks                   |
| `perf`     | Performance                                                         |
| `test`     | Tests                                                               |
| `build`    | Registry build, dependencies, tooling                               |
| `ci`       | CI configuration                                                    |
| `chore`    | Anything else (cleanup, config)                                     |

**Scope** is the component slug as it appears in `registry.json` (`accordion`, `button`, `dropdown-menu`) or an area: `theme`, `registry`, `docs`, `playground`. Leave it out when a change spans many components.

**Summary** is imperative and lowercase, with no trailing period: "add xs size", not "Added xs size."

**Breaking changes** get a `!` after the scope and a `BREAKING CHANGE:` footer explaining the migration.

### Examples

```
feat(accordion): animate the chevron with the panel height
fix(slider): shrink only the knob on press
style(switch): put the primary colour on the thumb, not the track
docs(button): document the xs and icon-xs sizes
feat(theme)!: rename --surface-muted to --surface-secondary

BREAKING CHANGE: replace --surface-muted with --surface-secondary in your CSS.
```

One logical change per commit. Keep generated files (`app/tokens.css`, `public/r`) in the same commit as the source change that produced them.
