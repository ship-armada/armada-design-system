# Component cleanup

## Decisions to review

- ListRow's press is the pressed fill plus the shared press offset, and reduced motion drops the offset, matching buttons.
- The subtitle keeps the label-sm letter-spacing. Only the weight (regular) and the line-height (tight) change.
- The unchanged ListRow commit copies VaultPositionBar, ChainSelect, and the WalletMenu and RecentActivityList stylesheets, not the whole menu and activity screens.
- Dialog copies `components/ui/Modal` only. The three settings dialogs stay app logic, and the preview repeats their copy.
- Dialog has no border. The side panel has none, and the spec does not ask for the app modal's border.
- Dialog's overlay padding is spacing-4, the phone page padding, so a phone dialog is the column width minus that inset.
- A dialog registers on the nested-dialog stack and traps focus only while it is the top one. When it is not dismissible, Escape is swallowed so the surface underneath does not close.
- Surface accepts `href` and `type` so a row can be a link or a button.
- Dark panel hover mixes neutral-300 at 40% into neutral-100, and press at 55%. Neutral-200 at 40% is rgb(34, 33, 38) on rgb(29, 28, 31), contrast 1.06, which does not show. Neutral-300 is the next step.
- The export preview does not encrypt. Download backup saves a placeholder JSON and advances, and Verify backup marks it verified when a file is chosen and the passphrase is not empty, because the preview has no wallet to check. Verify stays full colour until both are present, and a click before that focuses the missing file or shakes the passphrase.
- AmountInput has no wash or panel fill, so it does not read the surface context.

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
| [x] **Surfaces come in four levels.** Pick a level, not a radius | Hero, featured, subtle, and item replace one-off radii | Hero is 40 (hero gradient: the balance panel, side panel). Featured is 20 (opaque: banners, bottom sheet). Subtle is 12 (frost: activity cards, fields). Item is 8 (icon tiles, image tiles, chips). `field-radius` points at surface-subtle. `borderRadius-modal` stays and equals surface-featured |
| [x] **Nested surfaces are concentric** | Inner corners follow the outer ones | Inner radius = outer radius − the padding between them, never below the item radius (8). Radii are unitless, so the helper multiplies by 1px. `surfaceNestedClass` inherits the parent's level radius and subtracts `--surface-nested-pad` |
| [x] **A featured surface is a banner** | One message, not a screen | A featured surface is a banner: one message and at most one action (title, one or two lines, an image tile or info icon). If it needs more, it is a screen, a sheet or a panel, not a featured surface. |
| **No black brand colour.** The logo uses Deep (`brand-deep`, darkest lavender) where it used black | Deep is the brand's dark, black isn't | Delete `button-ink-*` tokens; check `brand-ink` usages before deleting it (`SiteHeader tone="ink"` may read it) |
| **No button border tokens** | No borders on buttons (see Buttons) | Delete button border colour tokens. Border tokens stay for cards, inputs, dividers |

### Buttons

| Decision | Why | How to apply |
|---|---|---|
| [x] **Violet is the primary for every CTA. The gradient is `hero`, only for the main action (Shield)** | Keeps the gradient special | Button and IconButton done: `primary` is violet; `gradient` is `hero`. Still open: SendButton folding into Button `hero` |
| [x] **Secondary = frost**, on Button and IconButton. Ghost = no fill, no border | One word, one meaning on every button | Button and IconButton done: secondary wash is frost, ghost has no fill and no border. `frosted` is `secondary` |
| **A footer pair is always two equal-width buttons filling its container, secondary left, primary right. Stack only for long labels (primary on top). Ghost is never the pair of a primary** | The secondary action has to read as a button | When the app connects: the 436px flow column and the 434px Request screen switch to the content-column token; settings dialogs switch from right-aligned to full-width pairs; screens with their own button rows use FlowFooter |
| [x] **Flows use FlowShell: a centred 420px content column, the same width as the dashboard** | One content width for the dashboard and every flow step | `content-column` is 420px. The screen passes `title` and `steps`. The steps bar uses the content-column width, so it lines up with the step content |
| [x] **Tinted is a surface, not a variant:** `variant="secondary" surface="panel"` (default surface = wash) | Same role, different background | Button and IconButton done: `tinted` is `secondary` with `surface="panel"` |
| [x] **No borders on buttons**, any variant, any state. Focus ring stays (outline) | Hierarchy from fill only | Button and IconButton done. Focus ring stays. Button border colour tokens stay until the products switch |
| [x] **BalanceActionButton** is absorbed into IconButton with label. `primary` → `hero`, `subtle` → `secondary`, `surface="frost"` → `wash`, `surface="tint"` → `panel`. `layout="compact"` is unused and removed. `testingClickId` is removed | Two components drew the same round chip | WalletMenu's `.labeledAction` size override is `size="md"` |
| [x] **Shield hero uses the Sunrise order** (lavender → rose → amber), the same as every gradient | It flips from today's amber-first look | IconButton `hero` uses the shared Sunrise gradient |
| [x] **Click-tracking ids are removed everywhere** (`testingClickId`, `data-testing-click`) | The design system does not carry test hooks | DepositTooltip and SendButton included when the app connects |
| [x] **Round button sizes:** sm 40 / icon 20, md 48 / icon 20, lg 64 / icon 24. No 44, no 56. Tap area 44 | Five sizes today, none line up | IconButton uses those tokens and defaults to md. Small extends its hit area to the 44px tap target |
| [x] **Close buttons:** ghost, sm, 44px tap area, everywhere. Secondary only on busy images | One close pattern instead of three | ModalShell, SidePanel, and BottomSheet close are ghost sm. Immersive is secondary sm, so the circle stays visible on the Sunrise |
| [x] **Labels 12 / 14 / 15** (sm / md / lg) as button label tokens. **No letter spacing** | Matches Figma; tracking was invisible and off-scale | Button uses `button-label-*`. Letter spacing is normal |
| [x] **lg padding-x = 32** (was 28). padding-x-icon stays 24 | Every flow screen overrode it to 32 | Button uses the shared padding tokens. Product overrides go later |
| [x] **Padding follows the icon:** icon side uses the icon padding token | Already how the code works | Either side with an icon uses padding-x-icon. Loading uses it on the spinner side |
| [x] **Trailing arrow off by default** | Cancel buttons shipped arrows | Opt in via `trailingIcon` |
| [x] **A trailing arrow-right means this takes you somewhere else** (another site, the app, an external link). Don't use it as decoration on buttons that stay in the same flow | The arrow is a destination, not a flourish | Pass an arrow only when the action leaves the current flow |
| [x] **"Don't disable, guide":** a "not ready" button keeps full colour, says what's missing, and clicking it nudges to what's missing. Pointer cursor | A button that explains beats a dead one | Button and IconButton: `notReady` + `onNotReadyClick`, separate from `disabled` |
| [x] **True disabled = grey colours, no opacity fade.** No disabled gradient: `hero` disabled is the same grey | Opacity looks muddy on frost and gradients | Button and IconButton use `control-disabled-bg` / `control-disabled-text` for every variant, including hero |
| [x] **No XL size.** Delete the website Button `ink` variant (unused) | Leftovers | This Button has no `xl` and no `ink`. The website playground entry is still there |
| **Connect wallet looks the same everywhere** | Same action, same look | No special header variant |
| **Website header "Armada App":** frost secondary over the hero image, violet primary after scroll | Over the hero, "Integrate Armada" is the primary | Delete the white-pill override (website, later) |

### Other components

| Decision | How to apply |
|---|---|
| [x] **One Tooltip:** keep `design/components/Tooltip` (Floating UI), retire `components/ui/Tooltip` | This package's Tooltip. When the app connects, retire `components/ui/Tooltip` and move RestoreFlow, FeeInfo, FeeBreakdownTooltip, and InfoTip onto this one. AmountFieldWarning needs a proper option instead of importing Tooltip's CSS. Its comment says it stays on the light surface in light mode: decide then |
| [x] **Light tooltips are ink, dark tooltips are raised grey** | `tooltip-bg` is `brand-ink` in light and a raised grey mix in dark. Text, secondary text, and the border are the tooltip tokens. Do not use button-ink tokens |
| [x] **Text gets `tone`: primary / secondary / muted** | Replaces ~30 colour overrides. Text uses `text-primary`, `text-secondary`, and `text-muted` |
| [x] **Logo `tone="auto"`:** gem on dark, deep on light | Removes the double-logo trick. Gradient stops from tokens, not hex. `auto` reads `logo-auto-start`, `logo-auto-mid`, `logo-auto-end`, and `logo-auto-wordmark` |
| [x] **One focus style for all controls:** 2px outline outside, shared tokens | TextField and TextArea use `box-shadow: 0 0 0 var(--semantic-focus-ring-width) var(--semantic-color-border-focus)`. The 1px inset line is gone |
| [x] **TextField and TextArea go into the package** with `surface: wash \| panel` | `frost` and `frostRaised` are `wash`. `raised` is `panel`. The unused `hover` surface is gone |
| [x] **Field text is 15px** | Value and placeholder use `fontSize-md` on TextField, both sizes, and on TextArea. Under a narrow width the type steps up to `fontSize-lg` so iOS does not zoom |
| [x] **Floating label is optional and large only** | `label` requires `size="lg"`. The field stays 56px: 11 padding + 16 label + 20 value + 9 padding. Top padding is 2px larger than the bottom (optical balance), in Material 3's filled-field proportions. The label animates with translate and scale |
| [x] **DepositAmountCard stays in the app**, rebuilt on AmountInput | Wallet, chain, fees, the percent menu, and the rolling balance stay product logic |
| [x] **Request's amount uses AmountInput** | It gets the keypad on phones, like Shield, Send, and Earn |
| [x] **Focus on open is a default** | AmountInput focuses on the next tick in input mode. The screen turns it off with `focusOnOpen={false}` |
| [x] **Amount shrinks continuously only when it doesn't fit, as far as needed so the whole number is always visible; no scrolling** | The value gets smaller until the whole number fits. It does not scroll |
| [x] **Keypad digits use Geist Mono like every numeric value** | Digits and the decimal point use `fontFamily-mono`. Delete keeps its icon |
| [x] **Flows use FlowShell: a centred 420px content column, the same width as the dashboard** | `content-column` is 420px. The steps bar uses the content-column width, so it lines up with the step content. When the app connects: the 436px flow column and the 434px Request screen switch to the content-column token; settings dialogs switch from right-aligned to full-width pairs; screens with their own button rows use FlowFooter |
| [x] **The side panel is 420, the content column** | Same width as the dashboard and the flows. It was 380 | Width is `min(100%, content-column)`. From 480px it floats at surface-hero (40). The fill stays `surface-default` |
| [x] **Activity cards move from 10 to 12 when the app connects** | Cards are the subtle surface | Use surface-subtle (12), not a one-off 10 |
| [x] **Steps labels come from props.** Capitals are a type style. `flowLabel` is `label` | The screen passes the final step name. No hard-coded confirmation word. `text-transform` on the eyebrow. The bar is `steps-bar-height` (3px) and `steps-bar-radius` (2px) |
| [x] **SegmentedControl** | One track, wash or panel. `frost` is `wash`, `raised` is `panel`. Sizes sm and md, layouts equal and scroll, sliding indicator, arrow keys. `panelIdPrefix` makes it a tablist and points `aria-controls` at the panel id the screen renders. The app's Tabs is deleted |
| [x] **Tag** | One dark pill in both themes, from the tag tokens. Optional dot: active, warning, error, neutral, lavender. The wallet network name is this component with no dot |
| [x] **Surface** | Card renamed. `level` is hero, featured, subtle, or item. `surface` is wash or panel. Hero and featured sit on the page. On a panel, subtle is surface-raised and item is surface-default. On a wash, item is surface-thumb. No padding and no border |
| [x] **TokenBadge** | USDC mark. `size` is md (40) or sm (34), from tokens. No pixel size and no inline style. TokenUSDC stays, as a package dependency |
| [x] **ThemeToggle** | Controlled. `theme` is light or dark, `onToggle` switches it. Labels stay: Switch to light theme, Switch to dark theme. `useTheme` stays in each product. IconButton secondary sm |
| [x] **RollingBalanceValue** | The odometer, unchanged in how it rolls. Timings are the balance-roll motion tokens. Reduced motion shows the value still |
| **ConfirmedScreenLayout stays in the app.** "View on explorer" = plain Secondary | Delete the website's copy (playground only) |

## Scope

- **Don't move:** NavBar, NavItem (deleted on the baseline), ConfirmedScreenLayout (stays in the app), DepositAmountCard (stays in the app, rebuilt on AmountInput).
- **Delete instead of moving** (re-check each on the baseline): Button's "participate" branch and unreachable loading selectors, website Button `ink`, `components/ui/Tooltip`, unused renamed tokens, [x] IconButton `.tintedFill`, `.frostedFill`, and `testingClickId`, [x] ArmadaLogo `.fullDeep svg`, [x] SidePanel and BottomSheet `onCloseRef`, [x] BottomSheet `afterBottomSheetHandoff` (it was not in the baseline component), [x] FlowModalOverlay unused `style` prop, website `ConfirmedScreenLayout`.
- **SendButton** (`components/dashboard/SendButton`) folds into Button `hero` + icon.
- **Shared Button supports both APIs:** website `href` (renders a link) and app `loading` plus `leadingIcon` / `trailingIcon`. `dimWhenDisabled` is not in the package: grey disabled replaces it.
- **Screens must not import component CSS.** SendRecipientStep imports IconButton's and TextField's CSS modules; AmountFieldWarning imports Tooltip's. Replace with real components or props. `.frostedFill` and `.tintedFill` are gone from the package, so SendRecipientStep must use IconButton when the app connects. SendRecipientStep uses ClearButton instead of TextField's CSS when the app connects.
- **Hooks move with components:** useFineHover, useBodyScrollLock (shared scroll lock), useEscapeKey, useFocusTrap, useRestoreFocus, useNestedDialogCount, useNudgeShake.
- **Dependency:** `@floating-ui/react` (Tooltip).
- **Reference component:** ModalShell (full reduced-motion support, brand tokens for its gradient).

## TextField and TextArea fixes

| Component | Issue | Fix |
|---|---|---|
| [x] TextField | md radius is `spacing-5 / 2`; lg uses `borderRadius-xl` | One radius: `field-radius` (`borderRadius-xl`) for md and lg |
| [x] TextField | Slots always `aria-hidden` | Kept decorative (`aria-hidden`). Interactive controls go outside the field |
| [x] TextField | Clear button: hover not mouse-only, raw 0.15s, `surface-hover` / `surface-raised` | ClearButton: transparent at rest, mouse-only hover, `motion-duration-base`, `frost-hover` on wash and `surface-hover` on panel |
| [x] TextArea | Character count not linked (`aria-describedby`) | Linked with a generated id |
| [x] Both | Product-specific comments | Neutral comments |

## Real bugs (older copy; re-check)

| Component | Bug |
|---|---|
| [x] Button | Pressed colour never shows with a mouse (hover wins). Loading styles never run. Disabled dimmed twice; aria-disabled still hovers. Fixed in the package: pressed rules follow hover, loading is keyed off `.loading`, disabled is grey with no opacity, and not-ready is allowed to hover |
| [x] Button + ModalShell | "Not ready" full colour only worked because the footer animation (`fill-mode: both`) overrode the old 40% fade. The package button does not fade. The footer now uses `animation-fill-mode: backwards`, so the button colour wins after the enter, including with reduced motion |
| [x] ModalShell | `actionRowEnter` held its final frame and overrode button styles, including the press nudge. Fixed: `animation-fill-mode: backwards`, so the button's own transform wins after the enter |
| [x] Tooltip | Focus ring never shows (`:focus-visible` on a non-focusable wrapper; use `:focus-within`); uses lavender instead of the focus token. Fixed: `:focus-within` with `focus-ring-width` and `border-focus` |
| [x] SidePanel | No visible focus on the panel. Fixed: the panel draws the shared focus ring when it receives focus |
| [x] BottomSheet | No fallbacks for `--mobile-safe-area-*` and `--mobile-touch-target-min`. Fixed: safe areas use `semantic-size-safe-area-top` and `semantic-size-safe-area-bottom` with a 0px fallback. The close is IconButton, which uses the tap target |
| [x] ArmadaLogo | Gradient IDs clash with two logos on a page; stops hardcoded as hex. Fixed: one Sunrise gradient per logo, stops from tokens, and `auto` from the logo-auto tokens |
| [x] WalletButton | Deleted. The live app only shows it while connecting |
| [x] IconButton | Frosted has no pressed fill; no loading; solid disabled dimmed twice; old `secondary` uses raw `purple-200`. Fixed in the package: pressed frost and control-tint, loading spinner, grey disabled with no opacity, and the lavender secondary is gone |
| [x] BalanceActionButton | Inline gradient; 0.4 opacity disabled; raw 0.1s / 0.15s; `testingClickId`. Absorbed into IconButton with label |
| SettingsModal | Dropdown arrow SVG hardcodes `#c491e5` |
| [x] SidePanel, BottomSheet | Under reduced motion, unmount timers still wait 240 / 320ms. Fixed: `sidePanelExitMs()` and `bottomSheetExitMs()` return 0, and the components unmount without the timer |

## Button detail (older copy, line numbers approximate)

[x] **Button.tsx:** neutral header comment; delete the "participate" label rule; four overlapping icon settings (`showIcon`, `icon`, `leadingIcon`, participate) become one trailing and one leading setting; label required, no "Button" default; not-ready as `notReady` + `onNotReadyClick` instead of `disabled` + `onDisabledClick`; `className` is layout only; `style` dropped; icon sizes 14 / 16 / 18 from the icon-slot tokens. Children instead of `label` was considered and not taken: `label` stays required.

[x] **Button.module.css:** pressed rules after hover rules; loading keyed off `.loading` for every variant; `hero` from the Sunrise stops; not-ready (full colour, pointer) split from disabled (grey); pressed colours come from the per-theme frost and control-tint tokens, with no `[data-theme]` in the component; one shared size scale; icon gap is `button-icon-gap`; radius, type, motion, and focus width come from tokens; reduced motion drops the press and stops the spinner. Ghost uses the existing ghost hover and active fills, and `text-primary` at rest.

**Keep:** real `<button>` (and an `<a>` when `href` is set), `type="button"` default, closed variant and size lists, icon colour follows `currentColor`, spinner sits in the icon slot, focus ring per theme, mouse-only hover, press offset from `motion-press-offset`.

[x] Spinner: loading buttons use `Spinner` at `size="sm"` and `tone="current"`. Medium is the 24-tick activity ring. Reduced motion shows the ticks still.

### When the app connects

Renames. These app names already exist in the package. Do not add the app name. Use the package name.

- `surface-banner` → `surface-featured`
- `surface-tooltip` → `tooltip-bg`, `tooltip-text`, `tooltip-text-secondary`, `tooltip-border`
- `surface-segment` → `segment-indicator`
- `text-on-segment` → `segment-indicator-text`
- `surface-main` → `frost-raised`
- `--semantic-motion-theme` → `--semantic-motion-duration-theme`

Secondary button hover/pressed: the app goes from frost to opaque neutral-100/200; the package stays on frost-hover/frost-pressed. Intended.

- VaultPositionBar uses the modal radius (20) inside the balance card. It becomes a nested subtle: 8 on desktop, 16 on phones.
- VaultPositionBar is built on ListRow: frost hover on the wash, replacing its opaque neutral-100/200 hover in light.
- Icon tiles in activity rows and the Earn row go from 8 to 4 (floor).
- FirstSendNotice, MergeNotesNotice, TxTimingNote, WalletDeclinedNotice, RelayerStatusBanner, and GasBalanceNotice become Notice. Shield review moves its notices below the summary. GasBalanceNotice loses its amber border. HistoryRecoveryBanner stays out (decide with the toaster).
- The three copies of the address rule (`lib/address`, `lib/format` `truncateAddress`, `dashboardFormat` `truncateArmadaAddress`) become the package utils. `...` becomes `…`.
- WalletMenu's USDC row, RecentActivityList items, ChainSelect options, and VaultPositionBar become ListRow. Settings label and value rows stay as they are. A row on a wash hovers with frost; a row on a panel hovers with surface-raised-hover and surface-raised-pressed.
- `components/ui/Modal` becomes Dialog. ClearHistoryDialog, ResetWalletDialog, and RecoverySecretExportDialog render inside it. The app modal sets `border-radius: var(--semantic-borderRadius-modal)` with no `* 1px`, and that token is unitless, so those dialogs paint square until they connect.
- Layer order is panel, then flow, then dialog, then tooltip. The side panel's raw 200 is gone, and a dialog no longer shares `zIndex-modal` with the flow, so a dialog opened over a side panel sits on top.
- Connecting… uses WalletMenu's pill with a Spinner in place of the provider icon. WalletButton is deleted.
- Export recovery secret gets a container and a copy button for the revealed hex.
- Export recovery secret: no tabs, title 'Back up your wallet', hex behind a link, new copy.
- Pale lavender chips on opaque panels become grey (surface-raised). Affects the wallet panel's action circles.

ActivityAllPanel passes panelClassName that forces the old 380px width; remove it so the panel uses the 420px content column like the wallet panel.

The app's Tabs is deleted. Where a control still switches the content under it, use SegmentedControl and pass `panelIdPrefix` so each tab's `aria-controls` points at the panel id the screen renders.

### Not done, and why

- The pill radius is `calc(var(--semantic-borderRadius-button) * 1px)`. `--primitives-borderRadius-full` is the unitless number 999, and a unitless radius does not paint. That `1px` is how a unitless token paints, in `Button.module.css`, `IconButton.module.css`, `Tooltip.module.css`, `TextField.module.css`, `ClearButton.module.css`, `TextArea.module.css`, `NumericKeypad.module.css`, `AmountInput.module.css`, and `Dialog.module.css`. Same consumption as the app. Font sizes are unitless too, so the field type and the amount use the same `* 1px`.
- ModalShell, SidePanel, and BottomSheet close with IconButton ghost sm. SendButton is still in the app. IconButton is in the package, and BalanceActionButton is absorbed into it. SendRecipientStep still imports IconButton's CSS module and must use the component when the app connects.
- The website Button `ink` variant and its playground entry are still in the website. This package's Button does not have them.
- Old per-variant button tokens are still emitted. They stay until the products switch.
- `semantic-motion-duration-spin` and `semantic-component-button-spinner-stroke` are unused, delete when the products connect.
- ActivityTickSpinner in the app is replaced by Spinner when the app connects.
- ArmadaSymbol in the app is replaced by ArmadaLogo at `variant="mark"` when the app connects. `mono` and `white` are `tone="current"`.
- `components/ui/Tooltip` in the app is retired when the app connects. RestoreFlow, FeeInfo, FeeBreakdownTooltip, and InfoTip move to this Tooltip. AmountFieldWarning needs a proper option instead of importing Tooltip's CSS (its comment says it stays on the light surface in light mode: decide then).
- Tooltip borders and the bullet radius use `calc(var(--token) * 1px)`. `borderWidth-default` and `borderRadius-full` are unitless, same as the pill radius.

## Missing token families

Button text style (family, weight, no tracking, label sizes), pill radius, field radius per size, motion durations and press offset, focus ring width and offset (buttons and inputs), icon and spinner sizes, round button sizes (40 / 48 / 64, icons 20 / 20 / 24) and tap area (44), grey disabled colours (fill + text), Frost family, gradient stops and rest strength (80%), rose primitive, text tones, blur, shadow mix, z-index.

Check for existing tokens before creating new ones: many components hardcode values that already have tokens. Off-scale tracking values are leftovers, except the eyebrow's 0.12em (intentional).

## Later

Decimals are fixed at 6 because the asset is USDC. Before adding another asset, such as ETH with 18 decimals, make that cap a parameter in the amount helper and a `decimals` prop on AmountInput, defaulting to 6.

For ETH, what someone types is capped at 8 decimals. An amount filled in by Max, a percent, or paste is shown at up to 8 decimals, always rounded down, with no ellipsis. Max sends the exact full balance, with no leftover dust, minus the gas reserve. The review screen shows the full exact amount.
