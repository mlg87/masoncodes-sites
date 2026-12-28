# masoncodes-sites

One-page product sites at `<name>.masoncod.es`, built from one repo and served by one CloudFront
distribution.

## Layout

| Path | What |
| --- | --- |
| `packages/kit` | Scroll-scene engine, UI primitives, Vite config, prerender, images, size budget, release lookup |
| `sites/<name>` | One product's brand, scenes, public files, and tests; served at `<name>.masoncod.es` |

## Run a site locally

Needs Node 22.12 or later and pnpm 12.

```bash
pnpm install
pnpm --filter @sites/unmark dev
```

## Checks

```bash
pnpm lint && pnpm typecheck && pnpm test && pnpm build
```

CI runs the same four on every pull request. `main` accepts changes only through a pull request whose
`ci` check passed.

## Add a site

Create `sites/<name>` with a `package.json` named `@sites/<name>`, using `sites/unmark` as the worked
example. The folder name is the subdomain. A push to `main` publishes it; no DNS or AWS change is
needed.
