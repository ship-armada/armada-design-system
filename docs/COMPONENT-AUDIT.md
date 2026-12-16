Historical record. Current rules are in AGENTS.md and docs/PRINCIPLES.md.

# Component audit

To be worked through when the core components move into the package. Copy each component as it is first, then clean it in a separate commit.

Scope is every component in `armada-interface/src/design/components/`. Usage was checked in `armada-interface` and `armada-homepage`. Homepage has its own copies of Button, Text, IconButton, Tooltip, Steps, ModalShell, and ArmadaLogo. Those copies are not the source under audit. Their call sites are included because the two products will share one component, and several screens already depend on behaviour the interface copy does not have.

Checks 1–12 are inside the component. Checks 13–15 are how screens use it.

---

## Button

Reviewed in depth already. This section keeps the inside-the-component list short and adds the usage findings.

### Inside the component

- **Check 1** `Button.tsx:48` — A label of "participate", any capitalisation, silently selects the micro arrow. Suggested fix: delete the label check and let the caller pass `icon="arrow-right-micro"`.
- **Check 2** `Button.tsx:2`, `Button.tsx:18`, `Button.tsx:34–37`, `Button.module.css:2`, `Button.module.css:109–110` — Comments name the crowdfund mockup, Participate CTAs, Connect Wallet, `WalletPillMenu`, `packages/ui`, and `CLAUDE.md`. Suggested fix: rewrite the comments as design-system rules with no product names.
- **Check 3** `Button.tsx:5` and `Button.tsx:39` — The micro-arrow import exists for the Participate rule, and `leadingIcon` exists for the Connect Wallet pill. Suggested fix: keep `leadingIcon` as a generic slot and drop the Participate-only import path.
- **Check 4** `Button.module.css:8–18`, `Button.module.css:23–28`, `Button.module.css:50–58`, `Button.module.css:132–133`, `Button.module.css:151`, `Button.tsx:42–43` — Radius `999px`, border `1px`, Geist, weight `500`, tracking `0.01em`, motion `0.15s` / `0.1s` / `1px`, disabled opacity `0.4`, spinner `14/16/18px` and `700ms`, focus ring `2px`, and the gradient stops are written by hand. Gradient tokens already exist (`--semantic-component-button-gradient-default-from` / `-to` and the hover and active pairs). Suggested fix: point each of those at a token, including the gradient stops.
- **Check 5** `Button.module.css:7` versus token `*-icon-gap: 6px` — The button uses `--primitives-spacing-1` (4px). The radius tokens and `--semantic-borderRadius-button` are unread (`999px` is written in the component). The painted gradient is amber 300 → purple 500, while the tokens describe purple 300 → amber 300. Secondary and ghost size tokens are copies the component never reads. Suggested fix: make the token the value that paints, and delete the unused copies.
- **Check 6** Token file and `Button.tsx:42` — Type sizes 12px and 14px are off the type scale (10, 11, 13, 15, 17). Large padding-x is 28px, off the spacing scale. Tracking `0.01em` is off the tracking scale. Arrow sizes 14 / 16 / 18 are not tokens. Suggested fix: add these steps to the scales or move the button onto steps that already exist.
- **Check 7** `Button.tsx:53–56` — `showIcon` defaults on, so every button draws an arrow unless a screen turns it off. A missing `label` renders the word "Button". `style` and `className` can both restyle one instance. Suggested fix: default the arrow off, require a label, and keep `className` for layout only.
- **Check 8** `Button.module.css:123` — Light secondary pressed is forced to `--semantic-color-surface-hover` inside the component, so it matches hover. Suggested fix: give light secondary its own pressed token and delete this rule.
- **Check 9** `Button.module.css:117–151` and `Button.module.css:35–48` — On a mouse the hover rule is later in the file and covers the pressed fill; only the 1px nudge shows. The loading "keep full colour" rules require the browser disabled attribute, which loading never sets, so they never match. Gradient has no disabled colours. Suggested fix: put pressed rules after hover, and key the loading colours off `.loading`.
- **Check 10** `Button.module.css:27–28` and `Button.module.css:118` — The 40% fade applies to both `:disabled` and `[aria-disabled]`. The disabled colour tokens apply only to `:disabled`. Primary then fades those already-disabled colours, so it is dimmed twice. Suggested fix: one selector for both disabled forms, and one muting method.
- **Check 11** `Button.module.css:18` and `Button.module.css:58` — The colour transition and the spinner always run. Suggested fix: wrap them in `prefers-reduced-motion: reduce`.
- **Check 12** `Button.tsx:48` and `Button.module.css:35–48` — No screen in either product uses the Participate branch. The loading colour rules never match. No screen passes `style`. Suggested fix: delete the dead branch and the unreachable loading selectors.

### Usage

| File | Line | Kind | What it changes |
| --- | --- | --- | --- |
| armada-interface `WalletConnector.tsx` | 69 | LOOK | Secondary fill, hover, and press become `surface-main` / `surface-raised-hover` / `surface-raised-pressed` (the frost family) |
| armada-interface `RelayerStatusBanner.tsx` | 42, 62 | LAYOUT | `flex-shrink: 0` |
| armada-interface `SignInFlow.tsx` | 199, 210 | LOOK + LAYOUT | Width 100%, max-width 360px, height 64px, type size 17px |
| armada-interface `ReceiveDialog.tsx` | 72 | LAYOUT | Width 100% |
| armada-interface `RequestLinkScreen.tsx` | 164 | LAYOUT | Width 100%, plus an enter animation |
| armada-interface `RequestLinkScreen.tsx` | 130 | LOOK + LAYOUT | Width 100%, height 48px, frost-control fill, 14% frost border, primary text. Hover goes to frost-hover |
| armada-interface `PayViaLinkLanding.tsx` | 48, 152 | LAYOUT | Width 100% |
| armada-interface `ShieldReviewStep.tsx` | 80 | LOOK | Shared flow-button metrics, plus frost-raised fill and frost-hover |
| armada-interface `ShieldReviewStep.tsx` | 88 | LOOK | Height 48px, padding 32px / 24px, type 15px |
| armada-interface `ShieldCompleteStep.tsx` | 63 / 72 | LOOK | Same pair as ShieldReviewStep |
| armada-interface `SendReviewStep.tsx` | 88 / 96 | LOOK | Same pair |
| armada-interface `SendCompleteStep.tsx` | 78 / 87 | LOOK | Same pair |
| armada-interface `EarnReviewStep.tsx` | 88 / 96 | LOOK | Same pair |
| armada-interface `EarnCompleteStep.tsx` | 65 / 74 | LOOK | Same pair |
| armada-interface `ActivityReceipt.tsx` | 242 / 253 | LOOK | Same pair |
| armada-homepage `ConfirmedScreenLayout.tsx` | 34 / 42 | LOOK | Same metrics. Cancel border mixes `--primitives-color-neutral-50` instead of `--semantic-color-surface-default` |
| armada-homepage `SiteHeader.tsx` | 391, 403 | LOOK + LAYOUT | `appCta` turns the primary button into a white pill (`surface-default` fill, gradient-text label) until the header is scrolled, then back to primary. Also `flex-shrink: 0`. The second call adds a show/hide display rule |
| armada-homepage `HomepageFeatures.tsx` | 117 | LOOK | `ghostCta` forces transparent fill and a 6% primary-text hover, which is not the ghost hover token |
| armada-homepage `MarketingHero.tsx` | 53 | — | Forwards `className` onto Button. The only caller (`Homepage.tsx:50`) does not pass one, so this override never applies |

No screen passes `style` to Button.

### Possible missing variants

**Frost secondary.** The same visual shows up in 9 places, plus a drifted tenth.

Same recipe (frost-raised fill, 1px border mixed from `surface-default` at 14%, primary text, frost-hover): `ShieldReviewStep.tsx:80`, `ShieldCompleteStep.tsx:63`, `SendReviewStep.tsx:88`, `SendCompleteStep.tsx:78`, `EarnReviewStep.tsx:88`, `EarnCompleteStep.tsx:65`, `ActivityReceipt.tsx:242`, and homepage `ConfirmedScreenLayout.tsx:34`. The size block (height 48px, padding 32/24, type 15px) is copied with the fill and has not drifted. The homepage border mixes `--primitives-color-neutral-50` instead of `--semantic-color-surface-default`.

Drifted cousins: `WalletConnector.tsx:69` uses `surface-main` (which is frost-raised) but hovers with `surface-raised-hover`, not frost-hover. `RequestLinkScreen.tsx:130` uses frost-control and a frost-pigment border, not frost-raised.

**Flow-button metrics.** The same height, padding, and type override is on every `confirmButton` in the list above. Large is already 48px tall and 15px type. The real difference from the large token is left padding 32px instead of 28px.

**Website-only API the shared Button does not have.** Homepage `Button.tsx` adds `variant="ink"`, `href` (renders a link), and `dimWhenDisabled`. `SiteHeader.tsx:397` passes `href`. `MarketingHero.tsx:58` passes `href`. None of those exist on the interface Button. Homepage has no `loading` and no `leadingIcon`, which the app uses.

---

## Text

### Inside the component

- **Check 7** `Text.tsx:10–16` — `Text` always paints `--semantic-color-text-primary`, then spreads every DOM attribute, so `className` and `style` are the only way to get a second colour. Suggested fix: add a tone setting (primary, secondary, muted) and stop using className for colour.

No product rules, no hardcoded colour or size in the component, no theme rule, no motion. `margin: 0` is a reset.

### Usage

| File | Line | Kind | What it changes |
| --- | --- | --- | --- |
| armada-interface `WelcomeStep.tsx` | 23 | LOOK | Uppercase, muted colour |
| armada-interface `WelcomeStep.tsx` | 26 | LAYOUT | Max-width 20ch |
| armada-interface `SignInFlow.tsx` | 258 | LOOK | Sets `text-primary`, which `Text` already sets. No visual change |
| armada-interface `SignEnrollmentStep.tsx` | 77 | LAYOUT | Margin 0 |
| armada-interface `CompleteStep.tsx` | 14 | LAYOUT | Margin 0 |
| armada-interface `AntiPhishChecksumStep.tsx` | 27 | LAYOUT | Margin 0 |
| armada-interface `NonDeterministicSignerScreen.tsx` | 72 | LAYOUT | Margin 0 |
| armada-interface `NonDeterministicSignerScreen.tsx` | 79, 92 | LOOK | Muted colour |
| armada-interface `BackupPassphraseStep.tsx` | 70 | LAYOUT | Margin 0, width 100% |
| armada-interface `ConfirmBackupStep.tsx` | 52 | LAYOUT | Margin 0, width 100% |
| armada-interface `ArmAllocation.tsx` | 219, 639 | LOOK | Muted colour, uppercase |
| armada-interface `ArmAllocation.tsx` | 223 | LOOK + LAYOUT | White (`primary-text`), max-width 15ch, margin 0 |
| armada-interface `ArmAllocation.tsx` | 271, 279, 293, 636 | LAYOUT | Screen-reader only |
| armada-interface `ArmAllocation.tsx` | 297, 322, 385, 389, 567 | LOOK | Secondary text colour |
| armada-interface `ArmAllocation.tsx` | 373, 456 | LOOK + LAYOUT | Secondary colour, top padding, top border |
| armada-interface `ArmAllocation.tsx` | 535, 616 | LOOK | Secondary colour |
| armada-interface `ArmAllocation.tsx` | 668 | LOOK | 72% white label colour |
| armada-homepage `ArmAllocation.tsx` | 344 | LOOK | Uppercase and muted, plus a cascade index custom property (animation) |
| armada-homepage `ArmAllocation.tsx` | 348 | LOOK + LAYOUT | Same title treatment as the app, plus cascade index |
| armada-homepage `ArmAllocation.tsx` | 351 | LAYOUT | Margin 0, plus cascade index |
| armada-homepage `ArmAllocation.tsx` | 398, 435, 751 | LAYOUT | Screen-reader only |
| armada-homepage `ArmAllocation.tsx` | 441, 457, 478, 525, 665 | LOOK | Secondary colour |
| armada-homepage `ArmAllocation.tsx` | 444, 460 | LOOK | Mono family, tracking 0 |
| armada-homepage `ArmAllocation.tsx` | 512, 609 | LOOK + LAYOUT | Footnote colour, padding, border |
| armada-homepage `ArmAllocation.tsx` | 633, 730 | LOOK | Secondary colour |
| armada-homepage `ArmAllocation.tsx` | 835 | LOOK | Label colour |
| armada-homepage `ArmAllocation.tsx` | 849 | LAYOUT | Margin 0 on top of the label colour |

### Possible missing variants

**Text tone.** Secondary and muted colours are reapplied in both allocation pages and in onboarding (`listHeading`, `eyebrow`). One `tone` setting would replace them. The copies agree on the token (`text-secondary` or `text-muted`) except the allocation schedule label, which uses a 72% mix of `primary-text`.

### Dead overrides

`SignInFlow.module.css:25` sets the title to `text-primary`. `Text` already does that.

---

## IconButton

### Inside the component

- **Check 2** `IconButton.tsx:2` and `IconButton.module.css:2` — Both files say they were ported from the armada-app mockup. Suggested fix: drop the product name.
- **Check 3** `IconButton.tsx:21` — `testingClickId` writes `data-testing-click` for research logging. No screen passes it to IconButton (BalanceCard passes it to a different component). Suggested fix: remove it from the design-system component.
- **Check 4** `IconButton.module.css:50`, `IconButton.module.css:69`, `IconButton.module.css:78`, `IconButton.module.css:164`, `IconButton.module.css:172–186` — Motion is `0.15s` and `0.1s`, press is `1px`, disabled opacity is `0.4`. Ghost hover is a 12% lavender mix instead of `--semantic-component-button-ghost-bg-hover`. Secondary fill is raw purple 200 / 300 / 400 instead of the semantic secondary tokens. Suggested fix: use the ghost and secondary tokens, and a shared motion token.
- **Check 5** `IconButton.module.css:164` — Ghost hover ignores the ghost hover token. `IconButton.module.css:172` — The variant named secondary does not use the secondary button tokens at all. Suggested fix: either bind those tokens or rename the purple variant so it cannot be confused with Button secondary.
- **Check 6** `IconButton.module.css:63–65` — Large is spacing 12 plus spacing 2, which is 56px. 56 is not a spacing step. Suggested fix: add a 56 step or use an existing step.
- **Check 7** `IconButton.tsx:28` and `IconButton.tsx:46` — Default size is large (56px). `active` changes colour only when the variant is ghost. Suggested fix: default to medium, and make `active` apply to every variant or accept it only on ghost in the types.
- **Check 9** `IconButton.module.css` — Solid, gradient, ghost, secondary, and tinted each have a reachable hover and a reachable pressed fill (pressed is written after hover). Frosted has hover and the shared 1px press, and no pressed fill. None of the six variants has a loading state. Focus is the shared ring and is reachable. Suggested fix: add a frosted pressed token and a loading treatment, or document that loading is out of scope.
- **Check 10** `IconButton.module.css:77–80` and `IconButton.module.css:113–116` — Every disabled button fades to 40%. Solid also swaps to the disabled fill and text tokens, so solid is dimmed twice. Gradient and secondary also swap the label colour and then fade. Suggested fix: one muting method.
- **Check 11** `IconButton.module.css:50` — The transition always runs. There is no reduced-motion rule. Suggested fix: disable the transition and the 1px press under reduced motion.
- **Check 12** `IconButton.module.css:5–16` — `.frostedFill` and `.tintedFill` are never applied. The component uses `.frosted` and `.tinted`. Suggested fix: delete the unused class names.

No `[data-theme]` rule. Hover is correctly limited to a fine pointer.

### Usage

| File | Line | Kind | What it changes |
| --- | --- | --- | --- |
| armada-interface `ModalShell.tsx` | 111 | LOOK + LAYOUT | Simple-chrome close: transparent fill, no hover or press fill, and a negative end margin. Empty string when chrome is not simple |
| armada-interface `ThemeToggle.tsx` | 15 | LOOK | Glyph box becomes 16px. The button chrome is unchanged |
| armada-interface `WalletMenu.tsx` | 170 | LOOK + LAYOUT | Absolutely positioned 32px tile (the sm size is 40px) and a 20px glyph (the icon slot is 24px) |
| armada-interface `DepositTooltip.tsx` | 95 | LOOK | Ghost border and fill forced transparent, including hover and press. Icon slot forced to 16px |
| armada-homepage `ThemeToggle.tsx` | 12 | LOOK | Same 16px glyph as the app |
| armada-homepage `ModalShell.tsx` | 109 | LOOK + LAYOUT | Same close-button override as the app |

### Possible missing variants

**Icon size independent of the hit target.** Theme toggle (both products) and the deposit tooltip force the glyph to 16px while the component always draws a 24px icon. The wallet close forces 20px. One icon-size setting would replace three overrides. The 16px copies match. The wallet copy drifted to 20px.

**Borderless ghost.** `DepositTooltip.tsx:95` strips the ghost border and fill. ModalShell's `closeGhost` does the same to a frosted button. Two places, two variants, same "no chrome" result.

---

## NavItem

### Inside the component

- **Check 2** `NavItem.tsx:2` and `NavItem.module.css:27–29` — Comments name the crowdfund mockup and say dark mode must stay byte-identical to it. Suggested fix: describe the light and dark colours without the mockup name.
- **Check 4** `NavItem.module.css:13–19`, `NavItem.module.css:24`, `NavItem.module.css:40` — Font is hardcoded Geist, weight 500, tracking `0.01em`, transition `0.15s`, focus ring `2px`. Light active text is `#291433`, which is the same hex as `--semantic-component-button-gradient-text` and purple 900. Suggested fix: use the font, weight, tracking, and gradient-text tokens.
- **Check 5** `NavItem.module.css:14` — Type size reads the button medium token (14px). `--semantic-component-navitem-font-size` is 12px and is never read. Light hover and light active replace the navitem colour tokens entirely. Suggested fix: point the type size at the navitem token, and move the light colours into the light token block.
- **Check 6** `NavItem.module.css:16` — Tracking `0.01em` is not on the tracking scale. 14px is not on the type scale. Suggested fix: use `--primitives-letterSpacing-wide` (0.02em) or `--primitives-letterSpacing-normal`, and a type step.
- **Check 8** `NavItem.module.css:30–41` — Light colours, including a transparent hover and a lavender active pill, are rules in the component. Suggested fix: set those as the light values of the navitem tokens.
- **Check 9** `NavItem.module.css:23` — Hover is not limited to a fine pointer, so it can stick after a tap. There is no pressed fill and no disabled state. Focus is a 2px ring and is reachable. The element is a button with no `type`, so inside a form it submits. Suggested fix: gate hover, set `type="button"`, and add a pressed token if the pill should move.
- **Check 11** `NavItem.module.css:19` — The colour transition always runs. Suggested fix: honour reduced motion.

No screen renders NavItem except NavBar, and no screen renders NavBar. Nothing passes `className`.

### Possible missing variants

None from usage. The component is unused.

---

## NavBar

### Inside the component

- **Check 2** `NavBar.tsx:2` and `NavBar.module.css:12–15` — Comments name the crowdfund mockup, armada-interface, and crowdfund consumers. Suggested fix: say the bar blurs only when its background token is translucent.
- **Check 4** `NavBar.module.css:11–16` — Radius is `100px` and the blur is `12px`. `--semantic-component-navitem-radius` is already `100px`. Spacing step 3 is 12px. Suggested fix: use those tokens.
- **Check 6** `NavBar.module.css:11` — 100px is not on the radius scale (4, 6, 8, 12, 16, 20, 999). Suggested fix: store the pill radius as the full-radius token, with a unit.

No hover, press, focus, disabled, or loading of its own. Those live on NavItem. No motion to reduce. No `[data-theme]` rule.

### Usage

No screen renders NavBar, so `className` is never passed.

### Possible missing variants

None.

---

## WalletButton

### Inside the component

- **Check 2** `WalletButton.tsx:10–23` and `WalletButton.module.css:1`, `WalletButton.module.css:63–65` — Comments name Connect Wallet, the mockup, and wrong-network. Suggested fix: describe the two variants as default and destructive without those screens.
- **Check 4** `WalletButton.module.css:12`, `WalletButton.module.css:18`, `WalletButton.module.css:22–37`, `WalletButton.module.css:41`, `WalletButton.module.css:47–55` — Border `1px`, tracking `0.02em` (the wide token exists and is not used), transitions `0.15s` and `0.1s`, press `1px`, focus ring `2px`, disabled opacity `0.5`, icon box `24px`, radius `999px`, and a white radial highlight at 28% / 55%. Suggested fix: use the spacing, radius, tracking, and a disabled-opacity token. 24px is spacing step 6. 999 is the full radius.
- **Check 9** `WalletButton.module.css:25–33` — Hover changes the fill and is reachable, including on a disabled button, because the hover rule does not exclude `:disabled` and is not limited to a fine pointer. Press is only the 1px nudge. There is no pressed colour and no loading state. Focus is reachable. Suggested fix: gate hover, exclude disabled, and add a pressed fill if the design has one.
- **Check 10** `WalletButton.module.css:40–44` — Disabled is a single 0.5 fade. It does not also swap colours. `[aria-disabled]` is not handled because the component never sets it. Suggested fix: keep the single fade, and use the same opacity as Button if they should match.
- **Check 11** `WalletButton.module.css:22` — Transitions always run. Suggested fix: honour reduced motion.

### Usage

No screen passes `className` or `style`. `WalletConnector.tsx:55` puts `className` on the icon inside the button, not on WalletButton.

The disconnected state no longer uses WalletButton. It uses Button plus `styles.trigger` (see Button).

### Possible missing variants

None from overrides. The component is only used for "Connecting..." and "Wrong network".

---

## Tooltip

### Inside the component

- **Check 2** `Tooltip.tsx:2` and `Tooltip.module.css:107` — Comments name the armada-app mockup and "balance card icon buttons". Suggested fix: call the action variant a compact label tooltip.
- **Check 4** `Tooltip.module.css:15`, `Tooltip.module.css:51`, `Tooltip.module.css:72`, `Tooltip.module.css:91–96`, `Tooltip.module.css:116`, `Tooltip.module.css:137–139` — z-index `100`, rich width `260px`, line-height `1.5`, bullet `4px` with `margin-top: 7px`, action height is a formula that lands on 30px, focus outline `2px` with offset `2px` and radius `2px`. The 4px bullet is spacing step 1, written as a raw pixel. Suggested fix: use spacing tokens and the focus-border token.
- **Check 5** `Tooltip.module.css:72` and `Tooltip.module.css:137` — Line-height `1.5` does not match the line-height primitives (140% or 160%). The focus colour is `--semantic-color-brand-lavender` while every other component uses `--semantic-color-border-focus`. Suggested fix: use the line-height primitive and the focus token.
- **Check 6** `Tooltip.module.css:51`, `Tooltip.module.css:96`, `Tooltip.module.css:116`, `Tooltip.module.css:139` — 260px, 7px, 30px, and 2px radius are off the spacing and radius scales. Suggested fix: snap them to scale steps or add steps.
- **Check 9** `Tooltip.module.css:136` — The focus ring is on the wrapper div. The wrapper is not focusable, and the rule is `:focus-visible` rather than `:focus-within`, so keyboard focus on the child does not draw it. Suggested fix: use `:focus-within` on the wrapper.

Hover behaviour is handled in script and already split between fine pointers and touch. There is no colour transition to gate. Disabled and loading do not apply to a tooltip.

The component imports `@/hooks/useFineHover`, so it cannot move into the package until that hook moves with it.

### Usage

No screen passes `className` or `style` to Tooltip in either product.

### Possible missing variants

None.

---

## Steps

### Inside the component

- **Check 1** `Steps.tsx:22–29` — Confirmed status replaces the step name with the word CONFIRMATION, and every label is forced to capitals. Suggested fix: let the caller pass the confirmed label, and put capitals in the type style.
- **Check 2** `Steps.tsx:2` and `Steps.module.css:2` — Comments name the armada-app mockup. The prop comment uses "Deposit" as the example. Suggested fix: drop the product names.
- **Check 4** `Steps.module.css:42–43` — Segment thickness is border-width times 3 (3px) and the radius is border-width times 2 (2px). Suggested fix: use a spacing or radius token.
- **Check 6** `Steps.module.css:42–43` — 3px and 2px are on neither the spacing nor the radius scale. Suggested fix: use 4px (spacing step 1, radius sm).

Type size, tracking, and colours use tokens. There is no pointer state, no disabled, no loading, and no motion. That fits a non-interactive indicator.

### Usage

No screen passes `className` or `style`. ModalShell passes data props only.

### Possible missing variants

None.

---

## ArmadaLogo

### Inside the component

- **Check 2** `ArmadaLogo.tsx:2` and `ArmadaLogo.tsx:9–10` — Comments name the mockup Header and "armada-interface's all-white dashboard logo". Suggested fix: describe `mono` as currentColor, with no product name.
- **Check 4** `ArmadaLogo.tsx:21–47` and `ArmadaLogo.tsx:97–119` — The gem gradient is hardcoded seven times as `#F8D197` to `#CA8AEA`. Those are the same hexes as `--semantic-color-brand-amber` and `--semantic-color-brand-lavender` in `theme-overrides.css`. The full logo is hardcoded `132` by `32`. Suggested fix: paint the gradient from the brand tokens, and give each logo instance its own gradient id the way ArmadaSymbol does. Shared ids (`armada-lg0` through `armada-lg6`) collide when two brand logos are on the page.
- **Check 5** `ArmadaLogo.tsx:22–23` — The painted stops match the brand tokens and are not linked to them. Suggested fix: reference the tokens (SVG can use `var()` in presentation attributes in current browsers, or set the stops from CSS).
- **Check 6** `ArmadaLogo.tsx:118` — 132px is not on the spacing scale. 32px is spacing step 8. Suggested fix: keep 32 on the token and decide whether 132 is a logo token.
- **Check 12** `ArmadaLogo.module.css:13` — `.fullDeep svg` never matches, because the class is on the svg itself, not on a parent. Suggested fix: delete that rule.

Wordmark fill uses `text-primary`, so it follows the theme without a `[data-theme]` rule. `markTone="deep"` sets `brand-deep` through a class. There is no `ink` tone. The website copy has one.

### Usage

| File | Line | Kind | What it changes |
| --- | --- | --- | --- |
| armada-interface `AppLayout.tsx` | 34, 35 | LAYOUT | Shows one of two logos per theme (`display`) |
| armada-interface `ModalShell.tsx` | 126, 127 | LOOK + LAYOUT | 40px box, and the same per-theme show/hide |
| armada-interface `SettingsModal.tsx` | 66 | LOOK + LAYOUT | 40px box, colour forced to `brand-deep` even though the tone is `white` |
| armada-interface `PayViaLinkLanding.tsx` | 21 | LAYOUT | Height 32px, width auto |
| armada-interface `PayViaLinkLanding.tsx` | 140 | LOOK + LAYOUT | 16px box. In dark, colour becomes `text-primary` |
| armada-interface `DepositReviewSummary.tsx` | 75 | LOOK + LAYOUT | 16px box. In dark, colour becomes `text-primary` |
| armada-interface `AmountCardBalanceRow.tsx` | 35 | LOOK + LAYOUT | 20px box, `brand-deep`, and in dark `text-primary` |
| armada-interface `SendRecipientStep.tsx` | 235 | LAYOUT | 20px box |
| armada-interface `TransferReviewSummary.tsx` | 78, 92 | LAYOUT | 16px box (shared `armadaIcon` rule) |
| armada-interface `TransferReviewSummary.tsx` | 126 | LAYOUT | 20px box |
| armada-interface `EarnReviewSummary.tsx` | 109 | LAYOUT | 20px box |
| armada-homepage `SiteHeader.tsx` | 277 | LAYOUT | Height 32px. Also passes `markTone="ink"`, which the interface component does not have |
| armada-homepage `SiteFooter.tsx` | 28 | LOOK + LAYOUT | 40px box, colour `neutral-50` |
| armada-homepage `ModalShell.tsx` | 122, 123 | LOOK + LAYOUT | Same 40px theme swap as the app |
| armada-homepage `BeyondCaptureGuard.tsx` | 18 | LAYOUT | 120px box (spacing 20 + spacing 10) |

### Possible missing variants

**Theme-swapped mark.** App header, ModalShell (both products), and the settings logo each mount two marks or a colour override because one mark cannot follow the theme. One `tone="theme"` that is gem on dark and deep on light would replace the pairs.

**Deep mark that stays visible on a dark surface.** `AmountCardBalanceRow.module.css:12`, `DepositReviewSummary.module.css:77`, and `PayViaLinkLanding.module.css:204` each set the deep mark to `text-primary` in dark, with the same comment. Transfer and earn privacy marks do not, so those copies have drifted (they stay purple-900 on a dark card).

**`ink` tone.** Homepage `ArmadaLogo.tsx` adds `markTone="ink"`. `SiteHeader.tsx:279` uses it. The interface logo has no such tone.

---

## ArmadaSymbol

### Inside the component

- **Check 4** `ArmadaSymbol.tsx:43–44` — The same `#F8D197` → `#CA8AEA` gradient as ArmadaLogo, and a default size of 32. Suggested fix: share one gradient definition with ArmadaLogo, sourced from the brand tokens.
- **Check 5** `ArmadaSymbol.tsx:43–44` — The stops match the brand tokens and are not linked to them. Suggested fix: reference the tokens.

Gradient ids are unique per instance, which is the right pattern. No theme rule, no motion, no dead branch. `size` is a free number.

### Usage

| File | Line | Kind | What it changes |
| --- | --- | --- | --- |
| armada-interface `DepositOverlayShell.tsx` | 84 | LAYOUT | 48px box (the `size` prop is also 48, so the class repeats it) |
| armada-interface `SyncGate.tsx` | 22 | LAYOUT | Position and stacking only. Size is the `size={184}` prop, which is off the spacing scale |

### Possible missing variants

None. 184px as a one-off size is a caller choice, not a repeated override.

---

## FlowModalOverlay

### Inside the component

- **Check 2** `FlowModalOverlay.tsx:2` and `FlowModalOverlay.tsx:18` — Comments name the armada-app mockup and the Shield ↔ Unshield handoff. Suggested fix: call `skipEnter` a handoff between two dialogs, with no screen name.
- **Check 4** `FlowModalOverlay.module.css:6`, `FlowModalOverlay.module.css:18`, `FlowModalOverlay.module.css:21`, `FlowModalOverlay.module.css:30–31` — z-index `100`, blur `100px`, enter `240ms`. Exit duration and delay fall back to `180ms` and `440ms`, which duplicate the constants in `modalExitMotion.ts` instead of reading a token. Suggested fix: one set of motion tokens, and a blur token. 100px is not on the spacing scale (the neighbour is 96).

Enter and exit both honour `prefers-reduced-motion`. There is no `[data-theme]` rule. The overlay colour is `--semantic-color-overlay-flow`, which is amber-tinted in light and the dark scrim in dark, so the theme difference lives in the token.

The file imports four app hooks (`useBodyScrollLock`, `useEscapeKey`, `useFocusTrap`, `useRestoreFocus`, `useNestedDialogCount`). Those have to move with the component.

### Usage

No screen passes `className`. `style` exists on the props and no screen passes it.

### Possible missing variants

None.

### Dead overrides

None. The `style` prop is unused by screens (check 12). Suggested fix: drop it until a screen needs it.

---

## SidePanel

### Inside the component

- **Check 2** `SidePanel.tsx:2` — Comment says it is used by the wallet menu and was ported from the armada-app mockup. Suggested fix: drop both names.
- **Check 4** `SidePanel.module.css:11–15`, `SidePanel.module.css:26–30`, `SidePanel.module.css:39`, `SidePanel.module.css:96`, `SidePanel.module.css:112` — Scrim `220ms` / `200ms`, slide `320ms` / `240ms`, shadow mix `12%`, close icon `20` (spacing step 5, written as a number), and a `480px` breakpoint. Suggested fix: use the motion token for the 320ms slide and a spacing token for the icon.
- **Check 6** `SidePanel.module.css:120` — The desktop radius is spacing step 10 (40px), which is not on the radius scale. The panel width formula resolves to 380px, also off the scale. Suggested fix: use a radius token (20, or full) and name the panel width as a size token.
- **Check 9** `SidePanel.module.css:34–36` and `SidePanel.module.css:63–80` — The dialog clears its own focus outline, so the focused panel has no visible focus. The close button has a focus ring and no hover or pressed fill. Suggested fix: add a close-button hover token and a focus style that is visible when the panel itself is focused.
- **Check 11** `SidePanel.module.css:125–131` — CSS animations stop under reduced motion. The unmount timer in `SidePanel.tsx:60` still waits 240ms. Suggested fix: skip the timer when reduced motion is on, since the animation is already skipped.
- **Check 12** `SidePanel.tsx:40–41` — `onCloseRef` is written and never read. Suggested fix: delete it.

### Usage

| File | Line | Kind | What it changes |
| --- | --- | --- | --- |
| armada-interface `ActivityAllPanel.tsx` | 102 | LAYOUT | Repeats the panel width formula, and changes header and body padding so the title lines up with the list |

`WalletMenu.tsx:168` uses SidePanel and passes no class.

### Possible missing variants

None. The activity-panel classes are padding and width, not a new colour.

---

## BottomSheet

### Inside the component

- **Check 2** `BottomSheet.tsx:2` and `BottomSheet.module.css:2` — Comments name the armada-app mockup. Suggested fix: drop the name.
- **Check 4** `BottomSheet.module.css:14–18`, `BottomSheet.module.css:29–34`, `BottomSheet.module.css:53`, `BottomSheet.module.css:108` — Scrim `220ms` / `280ms`, slide `320ms`, shadow mix `12%`, handle colour is an 18% mix, close icon `20`. Suggested fix: use the same motion and shadow tokens as SidePanel.
- **Check 4** `BottomSheet.module.css:23` and `BottomSheet.module.css:79` — `--mobile-safe-area-top`, `--mobile-safe-area-bottom`, and `--mobile-touch-target-min` are used with no fallback. SidePanel and ModalShell fall back to `0px` and spacing step 11. If those variables are unset, the sheet's max-height calc is invalid and the close button has no size. Suggested fix: use the same fallbacks as SidePanel.
- **Check 9** `BottomSheet.module.css:75–92` — The close button has a focus ring and no hover or pressed fill. Suggested fix: share the close-button hover with SidePanel.
- **Check 11** `BottomSheet.module.css:143–149` — CSS animations stop under reduced motion. `BottomSheet.tsx:74` still waits 320ms before unmounting. Suggested fix: skip the wait under reduced motion.
- **Check 12** `BottomSheet.tsx:16–17` and `BottomSheet.tsx:52–54` — `afterBottomSheetHandoff` waits 160ms, while its comment says it waits for the exit plus the handoff. Nothing in either product calls it. `onCloseRef` is written and never read. Suggested fix: delete both, or make the helper wait `BOTTOM_SHEET_EXIT_MS + BOTTOM_SHEET_HANDOFF_MS` and use it.

### Usage

| File | Line | Kind | What it changes |
| --- | --- | --- | --- |
| armada-interface `ActivityAllPanel.tsx` | 88 | LAYOUT | Header padding, body as a column, and a fixed sheet height |

`ChainSelect.tsx:210` uses BottomSheet and passes no class.

### Possible missing variants

None.

---

## ModalShell

### Inside the component

- **Check 1** `ModalShell.tsx:46` — `flowLabel` defaults to "Deposit", so a caller who forgets it titles the dialog Deposit. Suggested fix: require `flowLabel` and drop the default.
- **Check 2** `ModalShell.tsx:2`, `ModalShell.tsx:26–32`, `ModalShell.tsx:124–125`, `modalExitMotion.ts:2` — Comments name the armada-app mockup, Deposit, Shield/Unshield tabs, and the mobile keypad. Suggested fix: describe chrome and surface without those screens.
- **Check 4** `ModalShell.module.css:126`, `ModalShell.module.css:251`, `ModalShell.module.css:324`, `ModalShell.module.css:357–376`, `modalExitMotion.ts:19–33` — Header enter is `500ms`. Step enter is `360ms`. Button enter is `520ms` with delays `360 / 430 / 500 / 570`. Logo slot padding is `3px`. Exit timings are raw milliseconds in the TypeScript file, copied again as CSS fallbacks. Suggested fix: one motion token set. 3px is off the spacing scale.
- **Check 6** `ModalShell.module.css:251` — `3px` padding is not a spacing step. Suggested fix: use 4px.
- **Check 7** `ModalShell.tsx:46` and `ModalShell.tsx:107–108` — The visible title can come from `flowLabel`, `headerTitle`, or `headerCenter`. Three settings compete for one slot. Suggested fix: one title value, plus an optional custom center.
- **Check 8** `ModalShell.module.css:37–38` and `ModalShell.module.css:265–270` — Dark immersive mode replaces the brand gradient with `surface-bg` inside the component. Light mode swaps which logo is displayed with `[data-theme]` rules. Suggested fix: an immersive-background token per theme, and one logo tone that follows the theme (see ArmadaLogo).
- **Check 9** `ModalShell.module.css:188–197` — The back button has hover and focus, and no pressed fill. The close button is an IconButton, so its states are IconButton's. Suggested fix: add a pressed fill on the back button if the press should be visible.
- **Check 11** `ModalShell.module.css:388–403` and `ModalStepSwitch.tsx:47` — Enter, exit, and step-change animations all stop under reduced motion, in CSS and in the step switch. This is the one component that does this completely.

`shellImmersive` uses the brand lavender and amber tokens for the gradient, which is the right pattern. Button's gradient does not.

### Usage

No screen passes `className` or `style` to ModalShell. `FlowShell.tsx` passes data props only. The classNames inside ModalShell (logo, close) are covered under ArmadaLogo and IconButton.

### Possible missing variants

**Immersive surface** is already a prop. The dark exception should be a token, not a new variant.

---

## Summary

Findings below are the bullets in each section. A check with no bullet is fine for that component.

| Component | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | Total |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Button | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 12 |
| Text | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 1 |
| IconButton | 0 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 1 | 1 | 1 | 1 | 10 |
| NavItem | 0 | 1 | 0 | 1 | 1 | 1 | 0 | 1 | 1 | 0 | 1 | 0 | 7 |
| NavBar | 0 | 1 | 0 | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 3 |
| WalletButton | 0 | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 1 | 1 | 1 | 0 | 5 |
| Tooltip | 0 | 1 | 0 | 1 | 1 | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 5 |
| Steps | 1 | 1 | 0 | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 4 |
| ArmadaLogo | 0 | 1 | 0 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 5 |
| ArmadaSymbol | 0 | 0 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 2 |
| FlowModalOverlay | 0 | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 3 |
| SidePanel | 0 | 1 | 0 | 1 | 0 | 1 | 0 | 0 | 1 | 0 | 1 | 1 | 6 |
| BottomSheet | 0 | 1 | 0 | 2 | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 1 | 6 |
| ModalShell | 1 | 1 | 0 | 1 | 0 | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 7 |

NavBar and NavItem are unused by every screen. FlowModalOverlay's unused `style` prop is the check 12 in that row. BottomSheet's two check-4 bullets are the raw timings and the missing safe-area fallbacks.

## Possible missing variants, by how many places

1. **Frost secondary button** — 9 places, plus one drifted cousin. Shield, Send, and Earn review and complete steps, ActivityReceipt, homepage ConfirmedScreenLayout, and WalletConnector `trigger`. RequestLinkScreen `doneButton` is the cousin (frost-control instead of frost-raised). Homepage border token differs (`neutral-50` primitive instead of `surface-default`).
2. **Flow-button metrics** (height 48, padding 32/24, type 15) — the same 8 confirm buttons as the frost list, minus WalletConnector. Copies match, except the homepage border note above on the paired cancel button.
3. **Text tone** (secondary or muted) — both allocation pages (many lines) plus onboarding eyebrow and list headings. Schedule label drifts to a 72% white mix.
4. **Deep mark recoloured in dark** — AmountCardBalanceRow, DepositReviewSummary, PayViaLinkLanding. Transfer and earn privacy marks do not do this.
5. **Theme-swapped logo** — AppLayout, both ModalShells. Settings forces `brand-deep` on a `white` tone instead of swapping.
6. **Icon glyph smaller than 24px** — both ThemeToggles at 16px, DepositTooltip at 16px, WalletMenu close at 20px.
7. **Borderless icon button** — DepositTooltip ghost, ModalShell `closeGhost` (both products).
8. **White primary pill** — homepage SiteHeader `appCta`, two buttons, one class. Turns primary white until the header scrolls.
9. **Link button (`href`)** — homepage SiteHeader and MarketingHero. The interface Button cannot render a link.
10. **`ink` tone on the logo** — homepage SiteHeader only, but the website component has the tone and the interface one does not.
11. **`ink` button variant and `dimWhenDisabled`** — on the website Button component. No second call site found in this pass. Listed because a shared Button will otherwise drop them.

## Patterns across components

**Frost as a second surface.** Button secondary is retargeted to frost in `theme-overrides.css`. Screens then override Button again with frost-raised, frost-hover, and frost-control. IconButton frosted uses frost-control. ChainSelect and several cards use the same frost tokens outside this audit. One frost button variant would collect the copies.

**Pressed colour loses to hover on Button only.** IconButton writes the pressed rule after the hover rule, so the press shows. Button writes hover last, so a mouse never sees the pressed fill. NavItem and WalletButton have no pressed fill at all.

**Disabled is dimmed twice on filled buttons.** Button primary and IconButton solid swap to disabled colours and then apply opacity 0.4. WalletButton fades once, at 0.5, so the two components do not share a disabled opacity.

**`[data-theme]` inside the component.** Button (light secondary press), NavItem (the whole light treatment), ModalShell (logo swap and dark immersive fill). ArmadaLogo avoids it and callers invent the swap themselves.

**Brand gradient copied as hex.** ArmadaLogo and ArmadaSymbol hardcode `#F8D197` → `#CA8AEA`. IconButton's gradient uses the gradient tokens, but those tokens point at purple 300 and amber 300, which are different hexes (`#be87e9` and `#f3d0a0`). Button ignores the tokens and paints yet a third gradient. Three gradients, three sources.

**Motion timings copied as raw milliseconds.** 0.15s and 0.1s on Button, IconButton, NavItem, and WalletButton. 220 / 240 / 320 / 360 / 500 on the overlays, panels, and modal. `--semantic-motion-theme` is 320ms and is only used by the page theme crossfade. ModalShell and FlowModalOverlay honour reduced motion. Button, IconButton, NavItem, WalletButton, SidePanel's timer, and BottomSheet's timer do not.

**App hooks inside design components.** Tooltip, FlowModalOverlay, SidePanel, and BottomSheet import `@/hooks/*`. They will not compile in the package until those hooks move.

**Close buttons.** SidePanel, BottomSheet, and ModalShell each draw their own close control. Only ModalShell's has a hover fill, and that is because it is an IconButton. The other two have focus and no hover.

**Safe-area variables.** ModalShell and SidePanel fall back when `--mobile-safe-area-*` and `--mobile-touch-target-min` are missing. BottomSheet does not, so its height and close target can collapse.

**Dead refs.** SidePanel and BottomSheet both keep an `onCloseRef` they never read. BottomSheet also exports `afterBottomSheetHandoff`, which nothing calls.

## Button size numbers

These are the values the Button component actually resolves. Both themes use the same numbers. The font-size tokens are raw pixels in `tokens.css`, not steps on the type scale.

| Size | Font-size token | Final px | padding-x | padding-x-icon |
| --- | --- | --- | --- | --- |
| sm | `--semantic-component-button-primary-sm-font-size` | 12px | 16px (`--primitives-spacing-4`) | 16px (written `16px` on the token) |
| md | `--semantic-component-button-primary-md-font-size` | 14px | 24px (`--primitives-spacing-6`) | 20px (`--primitives-spacing-5`) |
| lg | `--semantic-component-button-primary-lg-font-size` | 15px | 28px (written `28px` on the token) | 24px (`--primitives-spacing-6`) |

With a trailing icon, the left padding is padding-x and the right padding is padding-x-icon. With no icon, both sides are padding-x. With a leading icon, the left side also becomes padding-x-icon.
