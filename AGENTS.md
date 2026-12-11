# Agents

Read `docs/COMPONENT-CLEANUP.md` before changing tokens or components.

## Tokens

Never use a legacy token name in new code. Use `lavender-*`, never `purple-*`. Never use a name listed in `legacyAliases` in `tokens/armada-tokens.json`.

Primitive names are current, not legacy. `neutral-50`, `--primitives-color-white-*`, `--primitives-color-neutral-*`, `--primitives-color-gray-*`, and `--primitives-color-status-*` are the real tokens.

Legacy names are deprecated aliases for products that have not migrated. They are removed in plan step 7. Do not add a new alias unless a rename needs one.

Do not hardcode a hex colour, a px size, or an ms duration in a component when a token already exists. Check `dist/tokens.css` first.

Name components by role: hero, primary, secondary, ghost. Name tokens by material: the Frost family.

## Commands

Build the CSS and JavaScript in `dist/`:

```bash
npm run build
```

Check that the build still matches the website and the app, and print how often each product still uses a legacy name:

```bash
npm run check:parity
```
