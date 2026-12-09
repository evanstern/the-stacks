# Quickstart: verify spec 142 locally

Run every command from the worktree root.

## Browser-free checks (what CI runs)

1. Run `node apps/web/scripts/texture-gen.mjs --check`. It exits 0 when `textures.css` is current.
2. Run `pnpm ci:check`. It runs `tokens.test.mjs`, `contrast.test.mjs`, `textures.test.mjs`,
   `paper-surfaces.test.mjs` and `fonts.test.mjs` with the rest of the suite.

## After a texture or material change

1. Edit the strength in `apps/web/scripts/texture-gen.mjs` and in
   `docs/design/design-system/round-5/texture-gen.py`.
2. Run `pnpm --filter @the-stacks/web textures:gen`.
3. Run `pnpm --filter @the-stacks/web textures:measure`.
4. Run `pnpm --filter @the-stacks/web textures:perf`.
5. Commit `textures.css`, `texture-measurements.json`, `perf.json` and the shots together.
6. Run `pnpm ci:check`.

## State shots

1. Run `pnpm env:up`.
2. Start the dev server.
3. Run `pnpm --filter @the-stacks/web design:states`.
4. Compare `docs/design/design-system/build/states/` with
   `docs/design/design-system/round-5/b5b-full/` in Brave.
5. Run `pnpm env:down`.

## Manual looks

- Open `/design` as the operator, at 1280px and 390px, light and dark.
- Turn on the OS high-contrast setting. Confirm every texture drops and every frame stays.
- Narrow the window until "Snag's" wraps. Confirm it moves as one unit.
