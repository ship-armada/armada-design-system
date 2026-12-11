# Component cleanup

The decisions and findings that guide moving tokens and components into `@armada/design-system` (step 3 of the consolidation plan). The per-component audit is in `docs/COMPONENT-AUDIT.md`. This file is the summary: decisions, scope, bugs and token work.

**Code baseline:** `armada-interface` branch `feature/ui-improvement-sweep` (2026-12-01) and `armada-homepage` main (2026-10-21). Findings marked "older copy" were found on an earlier app branch: re-check them against the baseline before fixing.

## Token naming rule (read first)

- **Never use legacy token names in new code.** Use `lavender-*`, never `purple-*`. Never use a name listed in `legacyAliases` in `tokens/armada-tokens.json`. Primitive names are current, not legacy: `neutral-50`, `--primitives-color-white-*`, `--primitives-color-neutral-*`, `--primitives-color-gray-*`, and `--primitives-color-status-*`.
- Legacy names exist only as **deprecated aliases**, so products that haven't connected yet keep working. They get renamed in each product later (plan step 7), then deleted from the package. Never add a new alias unless a rename needs one. `legacyAliases` is empty after the primitive-name flip.
- Components are named by **role** (hero, primary, secondary, ghost). Tokens are named by **material** (the Frost family).

## Order of work

1. **Tokens first:** catch up with the app, deletions, renames, Sunrise primitives, Frost family, gradient, then the missing token families. Re-run parity after each change.
2. **Components one at a time:** copy as-is in one commit, clean in the next. Button and IconButton first.
3. The app and the website don't change until plan steps 5 and 6.

## Decisions

### Tokens and colour

| Decision | Why | How to apply |
|---|---|---|
| **`text-secondary` = 60% ink**, both themes, both products | Deliberate app change (2026-11-13); one value for both products | Set `semantic-color-text-secondary` to 60%. Website secondary text gets slightly lighter when it connects |
| **Delete unused renamed tokens:** `semantic-color-ink-*`, `semantic-color-gray-*`, `semantic-color-neutral-*`, `surface-paper`, `surface-table-body`, `surface-table-emphasized`. Keep `primitives-fontWeight-bold` (the website uses it) | From an old rename that never reached main. Neither product uses them | Remove from the token source. Expected parity extras afterwards: only `fontWeight-bold` on the app side |
| **Rename `purple-*` to `lavender-*`** (50 to 900). `violet` stays `violet` | "Purple" and "violet" get mixed up; the light family is lavender | `purple-*` becomes a deprecated alias of `lavender-*` |
| **`lavender-500` = `#CA8AEA`** (was `#C491E5`) | One lavender, not two. `#CA8AEA` is the brand value people see | Point `brand-lavender` at it. Check `lavender-400` / `-600` still sit well next to it |
| **Amber and rose in the primitives:** amber `#F8D197` replaces the value behind `brand-amber`; new rose primitive `#F39DB0` behind `brand-gradient-rose` | One source for every brand colour; tokens show what's on screen | Afterwards the products' `theme-overrides.css` can lose their brand-colour lines (later, when products connect) |
| **One Sunrise gradient, same in both themes:** `#CA8AEA`, `#F39DB0`, `#F8D197`. 80% strength at rest, full on hover. Angle follows shape: 135° on round buttons, horizontal on pills | Same brand everywhere, as few rules as possible | 3 stop tokens + one rest-strength token (80%). Mix toward transparent, not element opacity, so the label stays solid. The angle lives in the component. No disabled gradient tokens |
| **Frost is a token family** (frost, frost-raised, frost-control, frost-hover, frost-pressed, frost-pigment, frost-hero-from / -to), per theme | Translucent surfaces are a real material used by buttons, cards, sheets, inputs and selects | Move from the products' `theme-overrides.css` into the package. Consolidate near-duplicates |
| **Surface model: `wash` and `panel`** for buttons and inputs | One setting says what the control sits on | Secondary buttons: wash = frost, panel = `control-tint`. Inputs: wash = frost-raised, panel = raised |
| **No black brand colour.** The logo uses Deep (`brand-deep`, darkest lavender) where it used black | Deep is the brand's dark, black isn't | Delete `button-ink-*` tokens; check `brand-ink` usages before deleting it (`SiteHeader tone="ink"` may read it) |
| **No button border tokens** | No borders on buttons (see Buttons) | Delete button border colour tokens. Border tokens stay for cards, inputs, dividers |

### Buttons

| Decision | Why | How to apply |
|---|---|---|
| **Violet is the primary for every CTA. The gradient is `hero`, only for the main action (Shield)** | Keeps the gradient special | Button / IconButton `primary` = violet; `gradient` renamed `hero`; SendButton folds into Button `hero` |
| **Secondary = frost**, on Button and IconButton. Ghost = no fill, no border | One word, one meaning on every button | IconButton `frosted` → `secondary`; old lavender `secondary` (raw `purple-200`) goes |
| **Tinted is a surface, not a variant:** `variant="secondary" surface="panel"` (default surface = wash) | Same role, different background | Remove IconButton `tinted`; `control-tint*` becomes the panel value of the secondary tokens |
| **No borders on buttons**, any variant, any state. Focus ring stays (outline) | Hierarchy from fill only | Remove all button borders, including Button's invisible 1px transparent border |
| **BalanceActionButton is rebuilt on IconButton** (IconButton + label). `primary` → `hero`, `subtle` → `secondary`, `surface="tint"` → `surface="panel"` | Two components drew the same round chip | Check its `compact` layout (80px tile) |
| **Round button sizes:** sm 40 / icon 20, md 48 / icon 20, lg 64 / icon 24. No 44, no 56. Tap area 44 | Five sizes today, none line up | IconButton defaults to md (or size required) |
| **Close buttons:** ghost, sm, 44px tap area, everywhere. Secondary only on busy images | One close pattern instead of three | Replace SidePanel, BottomSheet, ModalShell closes |
| **Labels 12 / 14 / 15** (sm / md / lg) as button label tokens. **No letter spacing** | Matches Figma; tracking was invisible and off-scale | `button-label-sm/md/lg` |
| **lg padding-x = 32** (was 28). padding-x-icon stays 24 | Every flow screen overrode it to 32 | Delete those overrides later |
| **Padding follows the icon:** icon side uses the icon padding token | Already how the code works | Keep |
| **Trailing arrow off by default** | Cancel buttons shipped arrows | Opt in |
| **"Don't disable, guide":** a "not ready" button keeps full colour, says what's missing, and clicking it nudges to what's missing. Pointer cursor | A button that explains beats a dead one | Explicit not-ready state in Button, separate from disabled |
| **True disabled = grey colours, no opacity fade.** No disabled gradient: `hero` disabled is the same grey | Opacity looks muddy on frost and gradients | Shared grey disabled tokens (fill + text). Remove the 0.4 / 0.5 fades |
| **No XL size.** Delete the website Button `ink` variant (unused) | Leftovers | Drop `ink` and its playground entry |
| **Connect wallet looks the same everywhere** | Same action, same look | No special header variant |
| **Website header "Armada App":** frost secondary over the hero image, violet primary after scroll | Over the hero, "Integrate Armada" is the primary | Delete the white-pill override (website, later) |

### Other components

| Decision | How to apply |
|---|---|
| **One Tooltip:** keep `design/components/Tooltip` (Floating UI), retire `components/ui/Tooltip` | Move its four users (RestoreFlow, FeeInfo, FeeBreakdownTooltip, InfoTip). AmountFieldWarning gets a real variant instead of borrowing Tooltip CSS |
| **Text gets `tone`: primary / secondary / muted** | Replaces ~30 colour overrides |
| **Logo `tone="auto"`:** gem on dark, deep on light | Removes the double-logo trick. Gradient stops from tokens, not hex |
| **One focus style for all controls:** 2px outline outside, shared tokens | TextField drops its 1px inset line |
| **TextField and TextArea go into the package** with `surface: wash \| panel` | Drop unused `frost` and `hover` surfaces |
| **ConfirmedScreenLayout stays in the app.** "View on explorer" = plain Secondary | Delete the website's copy (playground only) |

## Scope

- **Don't move:** NavBar, NavItem (deleted on the baseline), ConfirmedScreenLayout (stays in the app).
- **Delete instead of moving** (re-check each on the baseline): Button's "participate" branch and unreachable loading selectors, website Button `ink`, `components/ui/Tooltip`, unused renamed tokens, IconButton `.tintedFill` and `testingClickId`, ArmadaLogo `.fullDeep svg`, SidePanel and BottomSheet `onCloseRef`, BottomSheet `afterBottomSheetHandoff`, FlowModalOverlay unused `style` prop, website `ConfirmedScreenLayout`.
- **SendButton** (`components/dashboard/SendButton`) folds into Button `hero` + icon.
- **Shared Button supports both APIs:** website `href` (renders a link) and `dimWhenDisabled` (check: conflicts with grey disabled); app `loading` and `leadingIcon`.
- **Screens must not import component CSS.** SendRecipientStep imports IconButton's and TextField's CSS modules; AmountFieldWarning imports Tooltip's. Replace with real components or props.
- **Hooks move with components:** useFineHover, useBodyScrollLock (shared scroll lock), useEscapeKey, useFocusTrap, useRestoreFocus, useNestedDialogCount, useNudgeShake.
- **Dependency:** `@floating-ui/react` (Tooltip).
- **Reference component:** ModalShell (full reduced-motion support, brand tokens for its gradient).

## TextField and TextArea fixes

| Component | Issue | Fix |
|---|---|---|
| TextField | md radius is `spacing-5 / 2`; lg uses `borderRadius-xl` | One radius token per size |
| TextField | Slots always `aria-hidden` | Keep slots decorative (document it) or drop `aria-hidden` on `trailing` |
| TextField | Clear button: hover not mouse-only, raw 0.15s, `surface-hover` / `surface-raised` | Mouse-only hover, motion token, fill from the surface model |
| TextArea | Character count not linked (`aria-describedby`) | Link it |
| Both | Product-specific comments | Neutral comments |

## Real bugs (older copy; re-check)

| Component | Bug |
|---|---|
| Button | Pressed colour never shows with a mouse (hover wins). Loading styles never run. Disabled dimmed twice; aria-disabled still hovers |
| Button + ModalShell | "Not ready" full colour only works because ModalShell's footer animation (`fill-mode: both`) overrides the 40% fade. Under reduced motion users see the faded button |
| ModalShell | `actionRowEnter` holds its final frame and overrides button styles; check `transform` (press nudge) |
| Tooltip | Focus ring never shows (`:focus-visible` on a non-focusable wrapper; use `:focus-within`); uses lavender instead of the focus token |
| SidePanel | No visible focus on the panel |
| BottomSheet | No fallbacks for `--mobile-safe-area-*` and `--mobile-touch-target-min` |
| ArmadaLogo | Gradient IDs clash with two logos on a page; stops hardcoded as hex |
| WalletButton | Hover on disabled; hover not mouse-only |
| IconButton | Frosted has no pressed fill; no loading; solid disabled dimmed twice; old `secondary` uses raw `purple-200` |
| BalanceActionButton | Inline gradient; 0.4 opacity disabled; raw 0.1s / 0.15s; `testingClickId` |
| SettingsModal | Dropdown arrow SVG hardcodes `#c491e5` |
| SidePanel, BottomSheet | Under reduced motion, unmount timers still wait 240 / 320ms |

## Button detail (older copy, line numbers approximate)

**Button.tsx:** neutral header comment; delete the "participate" label rule; four overlapping icon settings (`showIcon`, `icon`, `leadingIcon`, participate) become one trailing and one leading setting; consider children instead of `label`; label required, no "Button" default; not-ready as an explicit state (e.g. `notReady` + `onNotReadyClick`) instead of `disabled` + `onDisabledClick`; keep `className` for layout only, consider dropping `style`; icon sizes 14 / 16 / 18 from tokens.

**Button.module.css:** pressed rules after hover rules; loading keyed off `.loading` for every variant; `hero` from the gradient tokens; split not-ready (full colour, pointer) from disabled (grey); per-theme pressed value in secondary tokens (no `[data-theme]` in the component); one shared size scale instead of tokens per variant and theme; icon gap token 4px (token says 6px); replace hardcoded radius, font, motion, focus width, spinner values with tokens; add reduced motion; ghost gets its own tokens.

**Keep:** real `<button>`, `type="button"` default, closed variant and size lists, arrow uses `currentColor`, spinner matches arrow size, focus ring per theme, mouse-only hover, 1px press nudge.

## Missing token families

Button text style (family, weight, no tracking, label sizes), pill radius, field radius per size, motion durations and press offset, focus ring width and offset (buttons and inputs), icon and spinner sizes, round button sizes (40 / 48 / 64, icons 20 / 20 / 24) and tap area (44), grey disabled colours (fill + text), Frost family, gradient stops and rest strength (80%), rose primitive, text tones, logo tones (gem / deep / auto), blur, shadow mix, z-index.

Check for existing tokens before creating new ones: many components hardcode values that already have tokens. Off-scale tracking values are leftovers, except the eyebrow's 0.12em (intentional).
