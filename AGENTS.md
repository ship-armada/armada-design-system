# Agents

Read `docs/COMPONENT-CLEANUP.md` before changing tokens or components.

## Tokens

Never use a legacy token name in new code. Use `lavender-*`, never `purple-*`. Never use a name listed in `legacyAliases` in `tokens/armada-tokens.json`.

Primitive names are current, not legacy. `neutral-50`, `--primitives-color-white-*`, `--primitives-color-neutral-*`, `--primitives-color-gray-*`, and `--primitives-color-status-*` are the real tokens.

Legacy names are deprecated aliases for products that have not migrated. They are removed in plan step 7. Do not add a new alias unless a rename needs one.

Do not hardcode a hex colour, a px size, or an ms duration in a component when a token already exists. Check `dist/tokens.css` first.

Name components by role: hero, primary, secondary, ghost. Name tokens by material: the Frost family.

## Frost

Frost is the translucent surface on buttons, cards, sheets, inputs, and selects. `frost-pigment` is the colour being mixed in. `frost`, `frost-raised`, `frost-control`, `frost-hover`, and `frost-pressed` are that pigment at a stronger mix, with one set of amounts for light and another for dark. `frost-hero-from` and `frost-hero-to` are the two ends of a frost wash. `control-tint`, `control-tint-hover`, and `control-tint-pressed` are the secondary fill when the control sits on an opaque panel. On a wash, that fill is frost.

## Sunrise gradient

Sunrise is the brand gradient, the same in both themes: lavender, then rose, then amber (`gradient-sunrise-start`, `gradient-sunrise-mid`, `gradient-sunrise-end`). `gradient-rest-strength` is 80%. At rest, mix each stop toward transparent by that amount so the label stays solid. Hover uses the stops at full strength. The component sets the angle: 135 degrees on a round button, 90 degrees on a pill. Do not use this gradient for a disabled control.

## Commands

Build the CSS and JavaScript in `dist/`:

```bash
npm run build
```

Check that the build still matches the website and the app, and print how often each product still uses a legacy name:

```bash
npm run check:parity
```
