# Decisions

## 2026-12-09 — Scaffold

Package name is `@armada/design-system`. The repo folder is `armada-design-system`. No `prepare` script. `files` is `["dist"]`. `exports` is an empty placeholder until generated files exist.

Review of `armada-homepage`, `armada-interface`, and `armada-poc` (read only) before this scaffold:

1. **One `tokens.css` is not a drop-in for both live products.** The website (`src/styles/tokens.css`) and crowdfund `@armada/ui` put every variable under `[data-theme="dark"]` and `[data-theme="light"]`. The app (`src/design/styles/tokens.css`) puts stable primitives on `:root` and renames the theme-changing ones: `--primitives-color-white-*`, `--primitives-color-neutral-*`, and `--primitives-color-gray-*` became `--semantic-color-ink-*`, `--semantic-color-neutral-*`, and `--semantic-color-gray-*`. Resolved colors still match. Website components still use the old primitive names. The generator should emit both names so neither product's component CSS has to change.

2. **`theme-overrides.css` and `global.css` stay in each product.** Overrides already differ in about 10 declarations (frost pigment, segment, raised hover/pressed). Website `global.css` paints the body with token variables and loads first. App `global.css` hardcodes `#0e0d0f`, `#ffffff`, and Geist, and loads last, after Tailwind.

3. **Install the way `@armada/sdk` is installed, without a `prepare` build.** `armada-interface` pins `github:ship-armada/armada-sdk#c135af53cecbf8f4218f1f6c5dbb913a20916253`. The lockfile resolves that to `git+ssh://git@github.com/ship-armada/armada-sdk.git#c135af53…`. The SDK points `main`, `exports`, and `files` at `dist/`, gitignores `dist/`, and `prepare` runs `npm run build`. This package commits generated CSS and JS instead, and does not run `prepare`.

4. **Token load order to preserve when products swap files.** Website entries (`src/main-*.tsx`): `global.css` (imports `fonts.css`), `tokens.css`, `typography.css`, `theme-overrides.css`. `main-systemdocs.tsx` inserts `mobileLayout.css` between tokens and typography. `index.html` sets `data-theme="light"` before stylesheets. App (`src/main.tsx` → `src/index.css`): Tailwind, `src/design/styles/tokens.css`, `typography.css`, `theme-overrides.css`, `global.css`. The Tailwind `@theme` block that maps utilities to `--semantic-color-*` stays in the app. `index.html` sets `data-theme="light"` and a script restores the saved theme. Crowdfund `@armada/ui` `tokens.css` matches the website shape and ends with `@import "./typography.css"`.

5. **Do not reuse the name `@armada/ui`.** That is the private workspace package in `armada-poc/packages/ui`, and the app's vendored components in `src/design` are still described as that package. `@armada/design-system` is unused. A `github:` dependency uses the `package.json` name as the import path, so the scope works without publishing to npm.

6. **Install risks for the later product PRs.** Pin a full commit SHA, not a branch. The `github:` shorthand writes a `git+ssh://` URL into the lockfile; website CI is a plain `npm ci` and Vercel has no SSH setup, so pin the public repo with `git+https://github.com/<owner>/armada-design-system.git#<sha>`. Transfer to `ship-armada` before those PRs, because the owner is part of the URL. Add an `exports` map for the CSS files before products import them; Vite will not import a file that `exports` hides.

7. **The JSON is not the color source today.** Only typography is generated. Website `npm run tokens:typography` reads `src/tokens/armada-tokens.json` and writes `typography.css` plus `src/typography/variants.ts`. `tokens.css` is hand-edited. The app has no JSON and no generator. `variants.ts` differs: the website union includes `title`, `body`, and `detail`, and the app's does not. `Text` imports it in both. The generator has to keep those website variants, and this package has to ship a `variants` module or each app keeps its own file.

## 2026-12-09 — Generator

`npm run build` is a custom Node script, `scripts/build.mjs`, with no dependencies. Style Dictionary and `@tokens-studio/sd-transforms` are not used. The live output is not a standard token build: stable primitives sit on `:root`, theme values sit on `[data-theme]`, legacy names are `var()` aliases of the app names, and `typography.css` is the website `build-typography.mjs` output (composite classes, `calc(var(--primitives-fontSize-*) * 1px)`, the site stack, and the hardcoded 0.5 and 1.6 spacing ratios). Matching that file matters more than the tool. `dist/typography.css` is byte-identical to the website's `src/styles/typography.css`.

There is still no `prepare` script. `dist/` is committed. `exports` points at `dist/tokens.css`, `dist/typography.css`, `dist/variants.js` (types in `dist/variants.d.ts`), and `dist/tokens.js`.

When a token stores both an app reference and a website reference, the generator emits the app reference. The website reference is also emitted as a legacy alias, so the resolved value is the same. `tokens/armada-tokens.json` is not edited to satisfy the parity check.

`tokens.css` keeps font-size primitives as unitless numbers. `tokens.js` follows every `var()` per theme and rewrites `calc(<number> * 1px)` to `<number>px`. Other resolved values stay as authored after substitution.

`npm run check:parity` rebuilds, then resolves `tokens.css` plus `typography.css` for dark and light against the website and the app. Comparison normalizes whitespace and hex case only. Extra variables in `dist` are counted and are not failures.

`theme-overrides.css` stays out of the parity check on purpose: the package replaces only `tokens.css` and `typography.css`, and each product keeps loading its own overrides after them.

## 2026-12-11 — Primitive names are the real tokens

The rename of `--primitives-color-white-*`, `--primitives-color-neutral-*`, and `--primitives-color-gray-*` to `--semantic-color-ink-*`, `--semantic-color-neutral-*`, and `--semantic-color-gray-*` lived only on an old app branch. It never reached main. The parity baseline is `armada-interface-baseline` (`feature/ui-improvement-sweep`). Both live products still use the primitive names, including `--primitives-color-status-*`.

Those primitive names are the tokens again, on each theme, with the colours the old aliases resolved to. Deleted: `--semantic-color-ink-*`, `--semantic-color-gray-*`, `--semantic-color-neutral-*`, `--semantic-color-surface-paper`, `--semantic-color-surface-table-body`, and `--semantic-color-surface-table-emphasized`. `legacyAliases` is empty. `--primitives-fontWeight-bold` stays, because the website uses it.

When a token stores both an app reference and a website reference, the generator emits the website reference. That reference is the primitive name. This replaces the 2026-12-09 rule that emitted the app reference. Resolved colours of every token that remains are unchanged.

## 2026-12-11 — Component build

Components compile with Vite library mode, beside `scripts/build.mjs`. The token script stays dependency-free and still writes `tokens.css`, `typography.css`, `variants.js`, `variants.d.ts`, and `tokens.js`. Vite only compiles `src/index.ts` to `dist/react.js`, `dist/react.d.ts`, and `dist/components.css`. `emptyOutDir` is false, so a component build does not wipe the token files.

React is a peer dependency, `^18.3.0 || ^19.0.0`, and is not bundled. The website is React 18 and the app baseline is React 19, so both can install the package. `react`, `react-dom`, and `react/jsx-runtime` stay external.

`dist/` stays committed, including the component output. There is still no `prepare` script. Products pin a commit and import the built files, the same way they import the token CSS.

## 2026-12-11 — IconButton carries the label

BalanceActionButton was a second round chip: a circle with a caption under it, used for the dashboard actions and the wallet panel. IconButton already owns that circle, the size scale, the frost and hero fills, and the focus, press, and disabled behaviour. An optional label keeps those actions as one control. The caption is part of the button, so hovering the word lights the circle. A separate component would have to repeat all of that.

## 2026-12-11 — Surfaces halve, and the floor is 4

Levels are hero 40, featured 20, and subtle 10. Halving makes the next level predictable. Item is the floor, 4. A nested radius is the parent's radius minus the padding between them, so the corners connect. The floor is 4 rather than 8, because an icon tile inside a padded card was still too large at 8, and rather than 0, because a square corner no longer belongs to the outer shape. When the padding is as large as the parent's radius, the corners cannot connect, so the floor applies.

Surface accepts `href` and `type` so a row can be a link or a button.

## 2026-12-12 — Featured is frost in the dark

A featured surface is one message and at most one action. It is opaque in light and frost in dark. A panel, a sheet, or a dialog may share a level's radius and never its fill. The sheet uses the featured radius (20) and the panel fill (`surface-default`).

## 2026-12-13 — Fill follows the background

On a wash, controls are frost. On an opaque panel, they are grey (`surface-raised`). A secondary button and a field share that fill. In light, a disabled button uses the same grey; the label colour tells them apart. The container sets the surface. AmountInput has no wash or panel fill, so it does not read the surface context.

Secondary on a light panel used to be pale lavender. Grey matches the field.

## 2026-12-14 — Focus is for the keyboard

Interactive controls use `:focus-visible`. Text fields also show focus on click, because that is where the caret is. A container that takes focus only to move it inside never shows a ring.

## 2026-12-14 — A dialog opens over panels and flows

Layer order, low to high, is panel, flow, dialog, tooltip. A dialog is opened from a panel or from inside a flow, so it has to paint above both. A tooltip paints above the dialog it describes.

## 2026-12-15 — Notice

A Notice is one message and at most one action. Tone shows only in the icon. There is no tinted fill and no border. Page-wide messages are not Notices.

## 2026-12-15 — ListRow

Press is the pressed fill plus the shared press offset. Reduced motion drops the offset, matching buttons. The subtitle keeps the label-sm letter-spacing. Only the weight (regular) and the line-height (tight) change. The component took the row styles from the position bar, the chain list, the wallet menu, and the activity list. Those screens stay in the product.

## 2026-12-15 — Address

Addresses and hashes are shortened by one rule: shielded 8 + 4, EVM 0x + 4 + 4, hashes 6 + 6, with a single ellipsis. Slicing by hand made the lengths drift.

## 2026-12-15 — Dialog

Dialog is the modal chrome. The settings flows stay product logic, and the preview repeats their copy. There is no border. Overlay padding is spacing-4, so a phone dialog is the column width minus that inset. It traps focus only while it is the top dialog. When it is not dismissible, Escape is swallowed so the surface underneath does not close. Actions live in the footer. One primary sentence leads. A field and its hint are one group.

## 2026-12-16 — WalletButton is removed

The connecting state is the wallet pill with a spinner. A separate button that existed only while connecting is gone.

## 2026-12-16 — Dark panel hover uses neutral-300

Neutral-200 mixed at 40% into neutral-100 is rgb(34, 33, 38) on rgb(29, 28, 31), contrast 1.06, which does not show. Hover mixes neutral-300 at 40%, and press at 55%.

## 2026-12-16 — The hero surface stays frost

The hero card is `surface-hero`, the frost wash to the bottom. Sunrise on that card would make the balance look like a button.

## 2026-12-17 — Working rules

The design system does not know how a product behaves. A timing, a state, or what an action does is an assumption, listed before the work and again under Decisions to review. One assumption that decides the whole design is asked before building. Existing product copy is not renamed without flagging it. A guessed fact would read as a product decision.

An open design decision does not stop the work. Two or three options of that one part sit side by side, each with what it optimises for. The recommended one is used for the rest, and the decision is listed for a person. Options are not whole screens, and they do not stand in for a product fact. An open corner should not hold up the rest of the screen.

A screen can be any shape made from the tokens, surface levels, type, spacing, states, and patterns the system already has. It does not invent a value, a colour, a type style, or a surface. A token is multiplied only by 1px or 1ms, to give a unitless token a unit. A missing value uses the nearest token, and says so. A new number is a decision for the system. A line that scales a token passes only with `/* allow scaled-token: <reason> */` on that line or the line above, written by a person. An agent never adds that comment. Definitions in `tokens/armada-tokens.json` and `scripts/build.mjs` are not part of the check. The preview is not checked.

A one-off stays in the screen. A component that would be reused is a proposal, with the need, why the existing components do not fit, the API, and at least two real places it would be used. It is not a new folder in the package until it is reviewed, because a folder there is a component every product can import. Build what the task needs to work, including the states and steps it implies. An unrelated screen is a decision nobody asked for.

When money is involved, the copy says what happened to it and what happens next. It does not say may or might. A hedge leaves the person unsure whether the amount moved.

A Notice uses error only when the primary action cannot run as it is. That action becomes notReady and points at the notice. If the action still works, the tone is warning. An error on an action that still runs says the action failed.

A review answers what was assumed, whether a new value was introduced, and what was built beyond the request and why it was needed. It answers the principles the change touches, usually three to five. Listing every principle is a sign you didn't decide.

A decision entry says what was decided, the options, the assumptions, and what a person needs to choose.

`check:rules` can take a folder and apply the CSS value rules there, so a product can be checked the same way. `sandbox/` and `proposals/` get those rules when they exist. Every component folder has a section in `AGENTS.md`. Nothing under `src` imports from `proposals/`. `check:quick` is typecheck and the rules, for use while working. `npm run check` stays the check before pushing.

## 2026-12-17 — Type roles

A screen picks a role, not a size. A role carries the weight, the line height, and the tracking, so a 13px line cannot pick up the tracking of a tag.

Why: size names let those three drift. A row title and a caption were both "small", and the caption kept the tracking of a pill.

Example: the line above a balance is a label, `role-balance-label` or `role-step-label`, not a title. A title next to a 44px number fights it.

`role-body` uses line height normal (1.4). Relaxed is 1.6 and normal is 1.4. There is no 1.5.

12 is a font size primitive, named by value. The rest of the scale can follow, with the t-shirt names as aliases.

## 2026-12-17 — Link and danger

`link` is the quieter way to do a task, and navigation inside a screen. It is text with an underline, not a ghost button. Ghost stays for an icon-only control and a toolbar action.

Why: a ghost button is a second button. "Show the raw secret instead" and "View all" are a quieter line of text.

`danger` replaces primary when the action destroys something the person cannot get back. It is the only primary in that footer. The fill is one red in both themes, the light error red (`button-danger-bg`), with white text (`button-danger-text`). It reads as an action, like the violet primary. It is not the error tone. A Notice still uses `status-error`, which stays the lighter red in dark. White on `#dc2626` is 4.83 in both themes. Hover is red-700 (`#b91c1c`) and pressed is red-800 (`#991b1b`), the same two steps primary takes on violet. White on those fills is 6.47 and 8.31.

Why: a violet primary on "Reset wallet" looks like the safe next step. The pale dark-theme error reads as a status, not as that action.

## 2026-12-22 — Panels and sheets share one motion set

Panels and sheets share in 320 / out 240 / scrim in 220 / scrim out 200. Closing is shorter than opening, and neither surface reads a modal token because the number happened to fit.

## 2026-12-22 — Dialog in 200 / out 150 / scale 0.96

Dialog in 200 / out 150 / scale 0.96. The close is shorter than the open, the scale stays at the 0.96 floor, and reduced motion keeps the fade without the scale.

## 2026-12-22 — Loading delay, hold, and Button width lock

Loading indicator delay 300 / min 500; Button width locked while loading. Fast work shows no spinner, a shown spinner never flashes, and the button keeps the width it had when loading started.

## 2026-12-22 — CopyButton cross-fades, opacity only

CopyButton cross-fades, opacity only. The copy mark and the check share one slot, so the confirmation reads as a state change rather than a hard cut.

## 2026-12-22 — Spinner replaces the trailing icon or the label

The spinner replaces the trailing icon, or the label when there is none. The measured width lock is gone. The button keeps the size of what was already there, so loading never changes the width.

