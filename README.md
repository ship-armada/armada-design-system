# Armada Design System

The design system for Armada products, published as `@armada/design-system`. It holds the tokens (CSS and JavaScript), the type roles, the React components, and the rules for building a screen.

Work in progress. Nothing is connected yet. The app and the website still use their own copies of the tokens and components. Each product moves over on its own branch, with a preview link and the package pinned to a commit. Nothing changes in a product until that product chooses to move. [docs/MIGRATION.md](docs/MIGRATION.md) lists what changes when each one connects.

## What's inside

The token source is `tokens/armada-tokens.json`. The build publishes:

- `dist/tokens.css` and `dist/tokens.js`
- `dist/typography.css` and `dist/variants.js` (the type roles)
- `dist/components.css` and `dist/react.js`

Components:

- **Actions.** Button, IconButton, SegmentedControl, ThemeToggle, CopyButton.
- **Fields.** TextField, ClearButton, TextArea, AmountInput, NumericKeypad.
- **Surfaces and layout.** Surface, Dialog, SidePanel, BottomSheet, ListRow, Text, ArmadaLogo, TokenBadge, Address, AddressGroups.
- **Feedback.** Notice, NoticeStack, Tooltip, Spinner, Tag, RollingBalanceValue.
- **Flow.** FlowShell, FlowFooter, ModalShell, FlowModalOverlay, Steps.

## Using it in a product

Pin a commit. A later commit on this repo does not move a product that has not chosen it.

```bash
npm install github:ship-armada/armada-design-system#<commit>
```

```tsx
import "@armada/design-system/tokens.css"
import "@armada/design-system/typography.css"
import "@armada/design-system/components.css"
import { Button } from "@armada/design-system/react"
```

The product loads Geist and Geist Mono, and sets font smoothing on `html`. The package does not do this.

```html
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Geist+Mono:wght@100..900&display=swap" rel="stylesheet" />
<style>
  html {
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }
</style>
```

Rules are tagged [Brand] (how Armada looks), [Pattern] (how a component works), or [App] (the Armada app only). A new product sets `size-dialog`, `size-side-panel`, and `size-flow-column` once at its root. Sizes are product settings, not a choice per screen.

## Working on the system

```bash
npm install
npm run preview
```

The preview is at http://localhost:5178/preview/.

`npm run check:quick` while working. `npm run check` before pushing. The pre-commit hook runs the typecheck and the component rules, so a broken rule does not land. `dist/` is committed. CI rebuilds and fails if that build changes `dist/`.

A new component goes in `proposals/<name>/` first, with a README: the need, why the existing components do not fit, the API, and at least two real places it would be used. `proposals/` is not built, not exported, and not imported by `src`. A folder in the package is a component every product can import.

## For AI agents

Start at [AGENTS.md](AGENTS.md).

## Docs

- [AGENTS.md](AGENTS.md) — component rules, and how to build and check
- [docs/PRINCIPLES.md](docs/PRINCIPLES.md) — the ten rules for a screen
- [docs/RULES.md](docs/RULES.md) — every rule once, with what enforces it
- [docs/REVIEW.md](docs/REVIEW.md) — the checks to answer before finishing
- [docs/MIGRATION.md](docs/MIGRATION.md) — what changes when a product connects
- [docs/DECISIONS.md](docs/DECISIONS.md) — why the rules are what they are
- [docs/COMPONENT-AUDIT.md](docs/COMPONENT-AUDIT.md) — historical audit of the interface components
- [docs/PARITY-REPORT.md](docs/PARITY-REPORT.md) — historical parity result
- [docs/TOKENS-REPORT.md](docs/TOKENS-REPORT.md) — historical record of how the token source was merged
- [.cursor/rules/tokens.mdc](.cursor/rules/tokens.mdc) — token rule applied in every session
