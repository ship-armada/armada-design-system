# Agents

## Start here

Building a screen: `docs/PRINCIPLES.md`, then the component sections you use.

Changing or adding a component: its section here, and `docs/RULES.md`.

Changing tokens: the Tokens section, and `docs/RULES.md`.

Type: pick a role in the Text section. A role carries the size, the weight, the line height, and the tracking.

Finishing any work: `docs/REVIEW.md`, `npm run check:quick`, and `npm run check` before pushing.

Read `docs/PRINCIPLES.md` before designing anything new.

Before finishing, answer `docs/REVIEW.md` in the reply. Run `npm run check:quick` while working, and `npm run check` before pushing.

A check that fails means a rule is broken. Fix the code, never the check.

If a check flags something the rule was not meant for, don't change the code to satisfy it. Stop and report the check as wrong (unattended: list it under Decisions to review in docs/MIGRATION.md). Only a person changes a check.

Copy a source in unchanged first. Clean it in a second commit.

The design system doesn't know how the product works. When a task depends on product behaviour (timings, states, what an action does, what exists), list every product fact you relied on under "Assumptions" at the top of your reply, and in the Decisions to review entry in `docs/MIGRATION.md`. If one assumption decides the whole design, ask before building. Never invent product behaviour (a fallback, a timing, a step) without listing it as an assumption. Never rename existing product copy (labels, titles) without flagging it. A guessed fact reads as a product decision.

When no rule or component covers a design decision, don't stop. Build 2 or 3 options of that one part, side by side, each with one line on what it optimises for. Name the one you recommend, continue the rest of the work with it, and list the decision under "Decisions to review" in `docs/MIGRATION.md`. Options are only for the open part, never whole screens. Options don't replace assumptions: a product fact you don't know is still listed as one. An open corner should not hold up the rest of the screen.

You can build any shape the package doesn't have, made from what the system has: tokens, surface levels, type, spacing, states, and existing patterns. Never introduce a value, a colour, a type style, or a surface the system doesn't have. A token is only multiplied by 1px or 1ms to give it a unit, never scaled into a new value. If a value is missing, use the nearest token and say so, or ask. A new number or a new colour is a token decision, not a choice for one screen. An agent never adds an allow comment. A scaled token needs a person's review.

Use a token for what it means, never because its number fits. Rows in a list are one group (8 apart), not sections (24). A 24 between rows says they are separate sections.

A one-off stays in the screen's own folder. If it would be reused, build it in `proposals/<name>/` with a README covering the need, why existing components don't fit, the API, and at least two real places it would be used. Say so in your reply. Never add a folder to `src/components` without review. `proposals/` is not built, not exported, and not imported by `src`. A folder in the package is a component every product can import.

Build what the task needs to actually work. That includes the states and steps it implies (empty, loading, error, success, the next step of a flow), even if nobody listed them. "Needed" comes from evidence: the task, the product code, and the existing flows. Don't add features the task doesn't lead to. List every addition in your reply under "Also built", with one line on why it is needed, and put it in its own commit so it can be dropped. A missing state is a bug; an unrelated screen is a decision nobody asked for.

The hook runs on every commit. Don't bypass it (no --no-verify).

[Brand] The preview shows components and their states, never full product screens.

[Brand] Products must load Geist and Geist Mono, and set font smoothing on `html`. The package does not do this.

## [Brand] Tokens

Never use a legacy token name in new code. Use `lavender-*`, never `purple-*`. Never use a name listed in `legacyAliases` in `tokens/armada-tokens.json`.

Primitive names are current, not legacy. `neutral-50`, `--primitives-color-white-*`, `--primitives-color-neutral-*`, `--primitives-color-gray-*`, and `--primitives-color-status-*` are the real tokens.

Radius primitives are named by value. Never use the t-shirt names.

Legacy names are deprecated aliases. Do not add a new alias unless a rename needs one.

Do not hardcode a hex colour, a px size, or an ms duration in a component when a token already exists. Check `dist/tokens.css` first. (Principle 10)

Name components by role: hero, primary, secondary, ghost. Name tokens by material: the Frost family.

## [Brand] Sizes

Sizes are product settings. A product sets them once at its root (for example a wide dashboard sets size-dialog and size-side-panel, and may not use a flow column at all), never per screen.

`size-dialog`, `size-side-panel`, and `size-flow-column` each default to `content-column` (420). Dialog reads `size-dialog`. SidePanel reads `size-side-panel`. FlowShell and the step header read `size-flow-column`. Focused tasks keep one reading width across a product; in the Armada app that's 420.

## [Brand] Frost

Frost is the translucent surface on buttons, cards, sheets, inputs, and selects. `frost-pigment` is the colour being mixed in. `frost`, `frost-raised`, `frost-control`, `frost-hover`, and `frost-pressed` are that pigment at a stronger mix, with one set of amounts for light and another for dark. `frost-hero-from` and `frost-hero-to` are the two ends of a frost wash. `control-tint`, `control-tint-hover`, and `control-tint-pressed` are the secondary fill when the control sits on an opaque panel: grey (`surface-raised`), the same fill as a field. On a wash, that fill is frost. (Principle 7)

[Pattern] Panels (Dialog, SidePanel, BottomSheet) set the surface for everything inside them. Don't pass surface='panel' by hand; only override when a control really sits on a different background. (Principle 7)

## [Brand] Sunrise gradient

Sunrise is the brand gradient, the same in both themes: lavender, then rose, then amber (`gradient-sunrise-start`, `gradient-sunrise-mid`, `gradient-sunrise-end`). `gradient-rest-strength` is 80%. At rest, mix each stop toward transparent by that amount so the label stays solid. Hover uses the stops at full strength. The component sets the angle: 135 degrees on a round button, 90 degrees on a pill. Do not use this gradient for a disabled control. (Principle 8)

Every gradient is the Sunrise (semantic-color-gradient-sunrise-start / -mid / -end, three stops). If you find a gradient with only lavender and amber, or any other copy of the brand gradient, replace it with the Sunrise tokens. Direction: 135deg on round controls, 90deg on pills, to bottom on full-screen or page-size surfaces. States never use opacity. (Principle 8)

Nesting decides the radius, the level decides the fill. A surface on the page or a panel uses its level radius: hero 40, featured 20, subtle 10. Item is the floor (4). A surface inside another surface uses the parent's radius minus the padding between them, so the corners look connected. When the padding is as large as the parent's radius or larger, the corners can't connect, and the inner surface sits at the floor (4). (Principle 6)

A featured surface is a banner: one message and at most one action (title, one or two lines, an image tile or info icon). If it needs more, it is a screen, a sheet or a panel, not a featured surface. (Principle 6)

The page wash is those same stops, vertical (to bottom), over `surface-bg`. It shows in light only, at `gradient-wash-strength` (0.4). In dark that token is 0, so the page is solid `surface-bg`.

## [Brand] Buttons and controls

One size scale for every button variant.

- Height: `button-sm-height`, `button-md-height`, `button-lg-height` (spacing-8 / spacing-10 / spacing-12).
- Horizontal padding: `button-{sm,md,lg}-padding-x` (spacing-4 / spacing-6 / spacing-8). Large is 32px.
- Icon-side padding: `button-{sm,md,lg}-padding-x-icon` (spacing-4 / spacing-5 / spacing-6).
- Icon size: `button-{sm,md,lg}-icon-size` (14 / 16 / 18). Gap: `button-icon-gap` (spacing-2).
- Label: `button-label-{sm,md,lg}-font-size` (12 / 14 / 15), `button-label-font-family` (fontFamily-ui), `button-label-font-weight` (fontWeight-medium), `button-label-letter-spacing` (letterSpacing-normal). No tracking.
- Round buttons: `iconButton-{sm,md,lg}-size` (40 / 48 / 64) and `iconButton-{sm,md,lg}-icon-size` (20 / 20 / 24). Tap target: `size-tap-target` (spacing-11, 44px). (Principle 10)
- Disabled: `control-disabled-bg` (neutral-100) and `control-disabled-text` (neutral-400), including hero.
- Focus ring: `focus-ring-width` 2px, `focus-ring-offset` 0. Colour stays `border-focus`.
- Motion: `motion-duration-fast` 100ms (press), `motion-duration-base` 150ms (hover and colour), `motion-press-offset` 1px.

Buttons have no borders. Disabled is grey, with no opacity fade. A not-ready button keeps its full colour, says what is missing, and a click points at it. Disabled is only for something that cannot happen here. (Principle 4) (Principle 8)

## [Brand] Focus

The focus ring is for keyboard users. Interactive controls use :focus-visible, never :focus. Text fields are the one exception: they show focus on click too. A container that takes focus only to move it inside (a panel, sheet or dialog with tabIndex={-1}) never shows a ring; its controls do. (Principle 10)

## [Brand] Motion

Exits are shorter than entrances. Closing gets out of the way.

Why: a close that takes as long as the open keeps the person waiting after they have already decided.

Example: a panel opens in 320 and closes in 240.

Overshoot only on entrances, never on an exit.

Why: an exit that overshoots looks like it changed its mind.

Example: a modal action may overshoot as it arrives. The same control leaves without a bounce.

Never delay an exit or a hover-out. A delay is only for sequencing or for filtering accidental triggers (tooltips).

Why: a delayed close feels stuck. A delayed hover-out leaves a state on screen after the pointer has gone.

Example: a tooltip may wait before it opens. The panel scrim starts fading as soon as the panel closes.

Symmetric motion stays symmetric: a segmented control indicator, a step switch. Same duration both ways.

Why: those moves are a change of selection, not an arrival and a departure. A faster reverse reads as a different control.

Example: the segmented indicator slides in 220 either way.

Appear with opacity plus at most one spatial cue (a small translate or a small scale). Settle exactly at rest.

Why: two spatial cues at once look like a flourish. Stopping short of rest leaves the surface looking unfinished.

Example: a dialog fades in and scales from 0.96 to 1. It does not also slide.

Scale for surfaces never starts below 0.96. Lower reads as a zoom.

Why: a smaller start makes the surface look like it flew in from far away.

Example: a dialog enters from 0.96. It does not enter from 0.9.

Press is the press offset (1px), never a scale. Large surfaces (rows, cards) change fill on press, they don't move.

Why: a scale on press looks like the control is shrinking. A row that moves looks like the list jumped.

Example: a button presses down by `motion-press-offset`. A list row darkens and stays in place.

Focus rings, the caret and typed characters never animate. Theme changes are one page cross-fade (`motion-duration-theme`), never per-component colour transitions.

Why: a ring, a caret, or a letter that fades in lags the keyboard. A theme that paints each control on its own looks like a wave.

Example: the amount caret blinks; it does not fade. Switching theme cross-fades the page once.

A loading indicator waits `motion-feedback-delay` before it shows, so fast work shows none. Once shown it stays at least `motion-feedback-min`, so it never flashes. The control keeps its size while loading.

Why: a spinner on a 50ms wait is a flash. A button that grows when the spinner arrives shoves the layout.

Example: a save that finishes in 100ms never shows a spinner. A save that takes a second shows one, and the button stays the width it had.

Animate transform, opacity and grid tracks. Never `transition: all`. List the properties.

Why: `all` animates colour, size, and anything else that happens to change, including things that should snap.

Example: a button lists `background-color`, `background`, `color`, and `transform`.

Reduced motion keeps opacity and colour changes so the state still reads. It drops translate, scale and the press offset. A JS timer that waits for an exit returns 0 under reduced motion.

Why: dropping every change hides the state. Waiting for a slide that will not play leaves an empty pause.

Example: a dialog still fades under reduced motion, with no scale. `sidePanelExitMs()` returns 0, so the panel unmounts at once.

Use a motion token for what it means, never because its number fits. A panel never reads a modal token.

Why: a shared number ties two surfaces together. Changing the modal then changes the panel by accident.

Example: a side panel reads `panel-in` and `panel-out`. It does not read `modal-overlay` because both happen to be 240.

## [Pattern] Button

A pill for one action. `variant` is `hero`, `primary`, `secondary`, `ghost`, `link`, or `danger` (default `primary`). One signature action per product gets the hero (Sunrise) treatment. In the Armada app that is Shield. One primary per view. (Principle 5) `size` is `sm`, `md`, or `lg` (default `md`). `surface` is `wash` or `panel` (the surface context, wash unless a panel sets it); only secondary changes, wash is frost and panel is the control tint, grey, the same fill as a field. (Principle 7) `label` is a required string, with no default text. `leadingIcon` is an optional node before the label (default none); that side uses padding-x-icon. `trailingIcon` is an optional node after the label (default none); that side uses padding-x-icon. `loading` keeps the variant colours, blocks the click, and sets `aria-busy` at once. The spinner waits `motion-feedback-delay` and, once shown, stays at least `motion-feedback-min`. The click stays blocked while the spinner shows. With a trailing icon, the spinner replaces that icon. Without one, the label stays in the layout with `visibility: hidden` and the spinner sits centred on top of it. While the spinner shows, `aria-label` is the label. Link never shows a spinner. `disabled` is native disabled, with the grey look and a default cursor. `notReady` keeps the full colour, pointer cursor, hover, and press, sets `aria-disabled`, and the click calls `onNotReadyClick` instead of `onClick`. `onNotReadyClick` runs that nudge. (Principle 4) `href`, `target`, and `rel` render a link with the same classes; a disabled link has no `href`, `aria-disabled`, and `tabIndex={-1}`. `onClick` is the action, and it does not run while loading, disabled, or not ready. `type` is `button`, `submit`, or `reset` (default `button`), and it is ignored when `href` is set. `className` is for layout only.

Why: the button never changes size while loading.

Example: Review with no trailing icon keeps the Review width; the word hides and the spinner sits on it. Continue with a trailing arrow keeps that arrow slot; the spinner takes the arrow's place.

A trailing arrow-right means this takes you somewhere else (another site, the app, an external link). Don't use it as decoration on buttons that stay in the same flow. (Principle 5)

`link` is text with an underline, no fill, and no pill. It is the quieter way to do the task, and navigation inside a screen. The label uses the button label type at that size. There is no arrow and no icon. The tap area is `size-tap-target` (44) and does not change the size of the text. Focus uses the shared ring. The colour is `text-primary`. Hover is `text-muted`. The underline offset is the border width (1). The app's View all offsets by half of spacing-1 (2), and that scales a token.

`danger` replaces primary when the action destroys something the person cannot get back: delete, reset, clear. It is never next to a primary, and there is at most one per view. It keeps the primary behaviour: notReady, loading, focus, and the press. It is not an error and not a warning. Those are Notice tones, and the error tone stays `status-error`. The fill is one red in both themes, `button-danger-bg` (red-600), the light error red. Hover is one step darker, `button-danger-bg-hover` (red-700), and pressed is two, `button-danger-bg-active` (red-800). The label is `button-danger-text`, white in both themes.

A footer pair is always two equal-width buttons filling its container, secondary left, primary right. Stack only for long labels (primary on top). Ghost is never the pair of a primary. Ghost stays for icon-only and toolbar actions. (Principle 5)

## [Pattern] IconButton

A round button for one action, shown as an icon. `variant` is `hero`, `primary`, `secondary`, or `ghost` (default `primary`). One signature action per product gets the hero (Sunrise) treatment. In the Armada app that is Shield. (Principle 5) `size` is `sm`, `md`, or `lg` (default `md`). `surface` is `wash` or `panel` (the surface context, wash unless a panel sets it); only secondary changes, wash is frost and panel is the control tint, grey, the same fill as a field. (Principle 7) `icon` is a required node. `label` is an optional string under the circle. When it is set, the circle and the label are one button, and `aria-label` is optional because the visible label names it. Without a label, `aria-label` is required. `loading` keeps the variant colours, blocks the click, and sets `aria-busy` at once. The icon swaps to the spinner only after `motion-feedback-delay`, and the spinner stays at least `motion-feedback-min`. The click stays blocked while the spinner shows. The size never changes. `disabled` is native disabled, with the grey look and a default cursor. `notReady` keeps the full colour, pointer cursor, hover, and press, sets `aria-disabled`, and the click calls `onNotReadyClick` instead of `onClick`. `onNotReadyClick` runs that nudge. (Principle 4) `onClick` is the action, and it does not run while loading, disabled, or not ready. `type` is `button`, `submit`, or `reset` (default `button`). `className` is for layout only. The component forwards a ref to the button.

Small is 40px with a 44px tap area; medium and large are already at least 44px. (Principle 10)

[App] In the Armada app, the balance card actions use lg.

## [Pattern] Text

A line of text. `variant` is a `TypographyVariant` and is required. `as` is the element (default `p`). `tone` is `primary`, `secondary`, or `muted` (default `primary`): `text-primary`, `text-secondary`, and `text-muted`. Primary is the message and the values. Secondary supports something primary next to it. Muted is metadata. Never stack paragraphs of the same tone. (Principle 1) `className` is for layout only. Any other attribute is passed to the element.

Pick a role, never a size. A role carries the weight, the line height, and the tracking together, so a screen cannot pair a size with a tracking that belongs to something else.

Why: a 13px line with the tracking of a tag looks like a different voice.

Example: a row title is `role-row-title`. It is not a body size set to medium.

| Role | What it is for | Size | Weight | Line height | Tracking |
| --- | --- | --- | --- | --- | --- |
| `role-display-amount` | A balance or a flow amount. Geist Mono. | 44 | 400 | 1 | 0 |
| `role-step-label` | The line above a flow amount. Colour is the text tone, secondary. | 15 | 500 | 1.4 | 0 |
| `role-balance-label` | The line above a dashboard balance. | 12 | 500 | 1 | +0.02em |
| `role-title` | A title. | 15 | 600 | 1.2 | 0 |
| `role-body` | Body. Line height is normal (1.4), because there is no 1.5. | 15 | 400 | 1.4 | 0 |
| `role-supporting` | Supporting text. | 13 | 400 | 1.4 | 0 |
| `role-row-title` | A row title. | 13 | 500 | 1.1 | 0 |
| `role-meta` | Metadata. | 12 | 400 | 1 | +0.02em |
| `role-label` | A label outside a control. | 12 | 500 | 1 | +0.02em |
| `role-inline-amount` | An amount in a row. Geist Mono. | 13 | 500 | 1.1 | 0 |

The gaps between roles: title to supporting is 4; row title to meta is 4; step label to display amount is 12; balance label to display amount is 8; field to hint is 8.

Why: the gap says which two lines are one idea.

Example: a field and its hint are 8 apart. A title and its supporting line are 4 apart.

A line above a big amount is a label (`role-step-label` in a flow, `role-balance-label` on the dashboard balance), not a title, so it does not fight the number.

Why: a title next to a 44px number competes with it.

Example: the dashboard balance uses `role-balance-label`. A flow amount uses `role-step-label`.

Wide tracking is for caps (tags). Lowercase text never uses more than +0.02em.

Why: tracking meant for a tag opens lowercase text until the letters look spaced apart.

Example: a tag uses the wider tracking. A label uses +0.02em.

The app uses Geist and Geist Mono only. The serif is for the website.

Why: the serif is the website's voice.

Example: a balance is Geist Mono. A headline on the website can be the serif.

A control's text belongs to the control. Content uses a role.

Why: a button, a tab, and a field label are part of the control. A role is for reading.

Example: the IconButton caption stays with the button. A label beside a value uses `role-label`.

The control's own text is Button, Tag, the IconButton caption, SegmentedControl tabs, the keypad digits, the Steps eyebrow, the floating field label, the TextArea counter, and Address. Leave those on the control's type. `role-label` is for a label outside a control.

The `ui-*` and `mono-*` variants are deprecated for new work. They stay, because the products still use them. The website styles (`title`, `body`, `detail`, `display-hero-*`) stay as they are. They are [Brand] website only.

## [Pattern] ArmadaLogo

The mark, with the wordmark or on its own. ArmadaSymbol is this component at `variant="mark"`. `variant` is `full` or `mark` (default `full`). `tone` is `gem`, `deep`, `current`, or `auto` (default `auto`). `gem` paints the mark with the Sunrise gradient, vertical, lavender at the top, rose in the middle, amber at the bottom, and the wordmark in `text-primary`. `deep` is deep in light and light in dark (`logo-deep`). `current` paints both in `currentColor`, which replaces `white` and `mono`. `auto` reads `logo-auto-start`, `logo-auto-mid`, `logo-auto-end`, and `logo-auto-wordmark`: the gem in dark, and deep in light, where all three stops are `brand-deep` so the mark is solid. One gradient per logo, with its own id. `size` is the mark in px (default 32) and does not change the full logo. The logo is `role="img"` named Armada. `decorative` hides it and drops the name.

## [Pattern] Tooltip

A short explanation on a control. `variant` is `centered`, `rich`, or `action`. `centered` takes `content` (one string), optional `announce` (a polite live region when the text changes), and optional `open` (shown exactly while true). `rich` takes `title`, optional `description`, and optional `bullets`. `action` takes `content`, a short label for an icon button. `open` works on every variant. The child is the trigger, and it carries `aria-describedby` except on `action`. Fine pointers open on hover and focus. Coarse pointers toggle on tap, and a tap outside closes. Escape closes. Light is an ink bubble (`tooltip-bg` is `brand-ink`, text is white). Dark is a raised grey bubble (`tooltip-bg` mixes white into `surface-bg`). Do not use button-ink tokens. The copy is role-supporting, in the tooltip's own text colour. The action line is role-label. The rich title stays 13, medium.

Tooltip triggers must be focusable controls; the tooltip draws no focus ring of its own.

Use `centered` for a one-line name or a confirmation. Use `rich` when the tip needs a title and a few lines. Use `action` for the label under a round icon button. A centered tip is at most `size-tooltip` (240). A rich tip is `size-tooltip-rich-width` (260). The action height is spacing-8 (32). `className` is for layout only.

To position a tooltip trigger, put the position on the Tooltip's className, not on the trigger.

## [Pattern] TextField

A single-line field. `size` is `md` or `lg` (default `md`). `surface` is `wash` or `panel` (the surface context, wash unless a panel sets it). Wash is `field-bg-wash` (frost-raised). Panel is `field-bg-panel` (surface-raised). Both sizes use `field-radius`. Value and placeholder are `fontSize-md` (15px) on both sizes. Focus is the shared ring (`focus-ring-width`, `border-focus`) on the field when the input is focused. `valueFont` is `ui` or `mono` (default `ui`). The ref goes to the input, and native input attributes pass through. Below a narrow width the type steps up so iOS does not zoom. `leading` and `trailing` are decorative only (`aria-hidden`). Put interactive controls outside the field. `clearable` shows ClearButton. `label` is optional and only allowed with `size="lg"`. It is a real label linked to the input. Empty and unfocused, it sits centred at the value size. Focused or filled, it floats to the top at the label size and the value sits below. The move is a transform (translate and scale), over `motion-duration-base` with `motion-ease-out`. Reduced motion switches with no transition. (Principle 10) Use a label on form fields where the user needs to keep seeing what the field is for. Search and compact fields stay unlabelled, with a placeholder.

Label says what the field is. [Brand] A placeholder on an Armada address shows `0zk…` or `0x…`. Never repeat the label in the placeholder, and never use the placeholder as the only instruction. (Principle 9)

Field icons sit at the same inset on both sides.

Disabled fields use the same grey as disabled buttons.

`hint` is optional. It sits under the field at the hint gap (8), role-supporting in text-secondary, and is linked with `aria-describedby` after any error the screen already set. (Principle 2)

## [Pattern] ClearButton

Clears a field without moving focus out of it. `surface` is `wash` or `panel` (default `wash`). Rest is transparent. Hover is mouse-only: `frost-hover` on wash, `surface-hover` on panel. Colour motion is `motion-duration-base`. `hidden` hides it and removes it from the tab order. `label` is the accessible name (default `Clear`). `onClear` runs the clear.

## [Pattern] TextArea

A multiline field. `surface` is `wash` or `panel` (the surface context, wash unless a panel sets it). Wash and panel use the same fills as TextField. (Principle 7) Radius and focus match TextField. The type is `fontSize-md`, and it steps up to `fontSize-lg` on a narrow width so iOS does not zoom. `hint` matches TextField. `showCount` with `maxLength` renders the count and links it with `aria-describedby` after the hint.

## [Pattern] AmountInput

A large amount. `value` is the ungrouped string. `onChange` receives a sanitised value: digits and one decimal point, and a typed comma counts as the decimal point. `aria-label` is required. `error` marks the field invalid and points `aria-describedby` at that text. The screen renders the message. `mode` is `auto`, `input`, or `keypad` (default `auto`). `auto` follows `useAmountEntryMode`: keypad on the mobile layout, keyboard otherwise, and `?keypad=1` or `?keypad=0` overrides it. `focusOnOpen` (default true) focuses on the next tick after mount, with `preventScroll`, only in input mode. In keypad mode the field is read-only, `inputMode` is `none`, `tabIndex` is -1, and nothing is focused. `inputRef` is forwarded. `shaking` and `onShakeAnimationEnd` pair with `useNudgeShake`. The amount shrinks continuously only when it doesn't fit, as far as needed so the whole number is always visible; no scrolling.

The amount is `role-display-amount`. A long value sets a smaller font size so the whole number stays visible. The line box stays the full size. Every amount entry uses AmountInput. Numbers only. Focus on open on desktop. [App] In the Armada app, a phone shows the keypad instead and nothing is focused. It has no wash or panel fill, so it does not read the surface context.

## [Pattern] NumericKeypad

On-screen digits, a decimal point, and delete. The widest it grows is `size-keypad` (320). `onKey` reports the key. `applyKeypadKey(value, key)` returns the next sanitised value, so a screen wires `<NumericKeypad onKey={k => onChange(applyKeypadKey(value, k))} />`. The group is named Amount keypad. Delete and the decimal point keep their own names. Keypad digits use Geist Mono like every numeric value. Hover is mouse-only. Press uses `motion-press-offset`. Focus uses the shared ring.

## [Pattern] Steps

The step name, the count, and a segmented bar. `steps` is the list of names. `currentStep` is 1-based. `status` is `default`, `error`, or `confirmed` (default `default`). `label` is optional and replaces the current step name. The screen passes the final step name. Capitals are `text-transform` on the eyebrow, not code. `hideStepCount` hides the count. The bar is `steps-bar-height` (3px) and `steps-bar-radius` (2px). The header width is `size-flow-column`.

## [Pattern] ModalShell

The chrome around a flow. `title` is a required string. It is the step label, and the simple-chrome heading when `headerCenter` is not set. `headerCenter` replaces the visible title. [App] In the Armada app, that is the Shield and Unshield tabs. `steps`, `currentStep`, and `status` go to Steps. While the status is not confirmed, Steps receives `title` as `label`. `hideSteps` and `hideStepCount` hide those parts. `chrome` is `default` or `simple` (default `default`). Simple is a back control, the title, and close, with no logo or steps. That title is role-title. `surface` is `default` or `immersive` (default `default`). Immersive is `immersive-bg`: the Sunrise, to bottom, full strength, in light, and solid `surface-bg` in dark. `onBack` shows the back control on simple chrome. `exiting` plays the close. `onClose` is required. `closeButtonRef` goes to the close button.

The close is IconButton `ghost` `sm` (40px circle, 44px tap). On `surface="immersive"` it is `secondary` `sm`, so the circle stays visible on the gradient. The mark is one `ArmadaLogo` `variant="mark"` `tone="auto"`.

`modalActionRowEnter` is the footer class. Its enter uses `animation-fill-mode: backwards`, so after it runs the button's own colour, opacity, and press nudge win. A not-ready footer button stays full colour, including with reduced motion. (Principle 4) (Principle 10) `modalStepBodyEnter` is the step body class. `ModalStepSwitch` plays the step exit, then mounts the next step.

## [Pattern] FlowShell

The dialog a flow renders: the overlay, the modal chrome, and a centred content column. `title` is required. It is the dialog name, the step label, and the simple-chrome title. `steps` is required. `currentStep` is 1-based. `status`, `hideSteps`, `exiting`, `stepKey`, `chrome`, `headerCenter`, `onBack`, and `fill` are kept. `fill` drops the column cap so a keypad step can use the height. `stepKey` plays the step exit, then mounts the next step. `open` shows it. `onClose` is required.

Flows use FlowShell: a centred column at `size-flow-column`.

## [Pattern] FlowFooter

A pair of actions at the end of a flow. `primary` is required. `secondary` is optional. Each action takes `label`, `onClick`, `loading`, `disabled`, `notReady`, `onNotReadyClick`, `variant`, `trailingIcon` (none unless the screen passes one), and `type`. `layout` is `row` (default) or `stack`. Secondary defaults to `secondary`. Ghost only when the action is alone. When both actions are set, the secondary cannot be ghost, and it cannot be danger. Danger replaces the primary. `className` is for layout only.

A footer pair is always two equal-width buttons filling its container, secondary left, primary right. Stack only for long labels (primary on top). Ghost is never the pair of a primary. (Principle 5)

## [Pattern] SidePanel

A panel from the right edge. `open` shows it. `onClose` runs from Escape, the scrim, and the close control. `title` is optional. When it is set, the header shows the title and the close. The title is role-title. Without a title, pass `ariaLabel`. `panelClassName`, `headerClassName`, and `bodyClassName` are layout only.

The width is `size-side-panel`, and `min(100%, …)` on a phone. From 480px it floats, with radius `surface-hero` (40). The fill is the panel fill (`surface-default`). The close is IconButton `ghost` `sm`. The panel takes focus on open and shows no ring. (Principle 10) Focus is trapped inside while it is open. A nested dialog pauses the trap. Focus moves into the panel on open and returns to the control that opened it on close.

`sidePanelExitMs()` is 0 when the user prefers reduced motion, so the panel unmounts without waiting. Otherwise it is `SIDE_PANEL_EXIT_MS` (240). (Principle 10)

## [Pattern] BottomSheet

A sheet from the bottom edge. `open` shows it. `onClose` runs from Escape, the scrim, and the close control. `onExited` runs when the sheet has unmounted. `title` is optional. The title is role-title. `showClose` (default true) shows the close when a title is set. Without a title, pass `ariaLabel`. `sheetClassName`, `headerClassName`, and `bodyClassName` are layout only.

The top corners are `surface-featured` (20). The fill is the panel fill (`surface-default`), the same as the side panel. It shares that radius and never the featured fill. (Principle 6) (Principle 7) The tallest it grows is `sheet-max`. Safe areas use `semantic-size-safe-area-top` and `semantic-size-safe-area-bottom`, each with a 0px fallback. The close is IconButton `ghost` `sm`. The grab handle stays. Escape closes it, and the page does not scroll behind it. Focus is trapped inside while it is open. A nested dialog pauses the trap. Focus moves into the sheet on open and returns to the control that opened it on close.

`bottomSheetExitMs()` is 0 when the user prefers reduced motion, so the sheet unmounts without waiting and `onExited` runs immediately. Otherwise it is `BOTTOM_SHEET_EXIT_MS` (240). (Principle 10)

## [Pattern] SegmentedControl

A track of options with a sliding indicator. `options` is the list of `{ id, label }`. `value` is the selected id. `onChange` receives that id. `size` is `sm` or `md` (default `md`). `width` is `fit` or `fill` (default `fit`). `layout` is `equal` or `scroll` (default `equal`). `surface` is `wash` or `panel` (the surface context, wash unless a panel sets it). Wash is `segment-track-wash` (frost-control). Panel is `segment-track-panel` (surface-raised). `aria-label` is required and names the group. `className` is for layout only.

`fill` when the control switches the content right below it inside a container (dialog, panel); `fit` in headers and for filters.

Arrow keys move the selection and wrap. Home and End jump to the ends. Only the selected option is in the tab order. Scroll layout fades the edges and shows the fade from which side can still scroll.

`panelIdPrefix` is optional. Pass it when the control switches the content below it. The track becomes a tablist. Each option is a tab, `aria-selected`, with `aria-controls` pointing at `${panelIdPrefix}-${id}`. The screen renders that panel id. Without the prefix the control stays a radiogroup. Tabs are for peers. An advanced or risky path is a quieter control, not a tab. (Principle 3)

Style state from data attributes, not ARIA attributes. ARIA changes with the role.

[App] In the Armada app, Shield and Unshield use size sm on wash. The activity filter uses size sm, layout scroll, on panel: All, Shield, Unshield, Sent, Requests, Received, Earn.

## [Pattern] Tag

A dark pill in both themes. `label` is required. `dot` is `active`, `warning`, `error`, `neutral`, or `lavender`. `className` is for layout only. One size, from the tag tokens. The label is uppercase. The fill is `tag-bg` and the type is `tag-label` in both themes, so the pill stays dark on a light page.

[App] In the Armada app, the wallet network name is this component with no dot.

## [Brand] Surface

A surface at one of four levels. `level` is `hero`, `featured`, `subtle`, or `item`, and it is required. `as` is the element (default `div`). `className` is for layout only. Any other attribute is passed to the element.

`surface` is `wash` or `panel` (the surface context, wash unless a panel sets it), the same meaning as Button and fields. Hero and featured stay on wash. The hero fill is `surface-hero`, the frost wash, to bottom. The featured fill is `surface-featured`. Subtle is `surface-subtle` on a wash and `surface-raised` on a panel. An item is `surface-thumb` on a wash and `surface-default` on a panel. (Principle 7)

On any surface, a secondary button and a field share the same fill: frost-raised on the wash, surface-raised on panels. A disabled button has the same fill in light; the label colour tells them apart. (Principle 7)

Hero and featured sit on the page. Subtle and item follow the surface context, so inside a panel they use the panel fills.

Featured is a page surface: opaque in light, frost in dark. Panels (side panel, sheet, dialog) share a radius with a level, never its fill. (Principle 6)

There is no padding prop. The content sets the padding, so a nested radius can subtract it. There is no border.

Nesting decides the radius, the level decides the fill. A surface on the page or a panel uses its level radius: hero 40, featured 20, subtle 10. Item is the floor (4). A surface inside another surface uses the parent's radius minus the padding between them, so the corners look connected. When the padding is as large as the parent's radius or larger, the corners can't connect, and the inner surface sits at the floor (4). `nestedPad` is that padding: a spacing token name (`spacing-3`) or a CSS length. It sets `--surface-nested-pad`. (Principle 6)

## [Pattern] Notice

A Notice is a message on the page inside a flow: one message, at most one action. (Principle 1) (Principle 6) It sits after the content and before the footer, because it qualifies the action. Tone shows only in the icon. (Principle 8) Page-wide messages are not Notices. [App] In the Armada app, the activity recovery strip is one.

`tone` is `info`, `warning`, or `error`, and it is required. `title` is optional. `body` is the message. `action` is optional, usually a Button `secondary` `sm`. Info and warning are `role="status"` and polite. Error is `role="alert"`. `className` is for layout only.

Tone follows the consequence. An error means the primary action can't run as it is: it becomes notReady and points at the notice. If the action still works, the tone is warning, not error. An error on an action that still runs says the action failed.

It is a featured surface: opaque in light, frost in dark, radius 20. Min-height is spacing-16 (64), padding is spacing-4 (16), and the gap is spacing-3 (12). The icon is spacing-6 (24): info is InformationCircleIcon in text-lavender, warning is ExclamationTriangleIcon in status-warning, error is ExclamationCircleIcon in status-error. The title is role-title. The message is role-supporting. They stack with gap spacing-1 (4). Without a title the message is text-primary; with a title it is text-secondary. (Principle 1) The action sits on the right, centred vertically. One line of text centres in the 64px. There is no tinted fill and no border. (Principle 8)

`NoticeStack` takes `Notice` children and renders them ordered error, then warning, then info, with the group gap between them. `className` is for layout only.

## [Brand] Address

Any Armada product shortens an Armada address the same way: shielded 8 + 4, EVM 0x + 4 + 4, hashes 6 + 6, with a single …. Never slice an address by hand.

`shortAddress` and `splitAddressForDisplay` shorten a shielded or EVM address. `formatHash` shortens a transaction hash. `groupAddress` splits any value into groups of 4. [App] Validation stays in the Armada app.

`Address` is mono, shortened, with the full address in the title. `className` is for layout only. `AddressGroups` shows the whole value in mono groups of 4 that wrap, for an address or a secret. `CopyButton` copies any value and cross-fades to a check for a moment, opacity only, on `motion-duration-base`. Reduced motion keeps that fade. `label` and `copiedLabel` override the accessible names.

## [Pattern] ListRow

A row on a subtle surface. `surface` is `wash` or `panel` (the surface context, wash unless a panel sets it). `leading` is optional, usually an item tile. `title` is required. `subtitle` and `trailing` are optional. `trailing` is a value. When the row has `onClick` or `href`, a chevron follows that value. `chevron={false}` hides it. A plain row never shows one, and has no hover. `onClick` and `href` make it a control: a button, or a link when `href` is set. `className` is for layout only. [App] In the Armada app, settings label and value rows are not this.

Min-height is spacing-16 (64), padding is spacing-3 (12), and the row gap is spacing-3 (12). The title is role-row-title. The subtitle is role-meta, muted. The title and subtitle stack with gap spacing-1 (4). Nesting decides the radius: inside another surface, `nestedPad` is the padding between them, a spacing token name or a CSS length. `aria-label` names the control when the title is not the name.

Hover and press exist only on a control. On a wash they are frost-hover and frost-pressed. On a panel they are surface-raised-hover and surface-raised-pressed. Press also uses the shared press offset. Focus uses the shared ring on :focus-visible.

## [Pattern] Dialog

A small centred decision on top of the page or another surface. Confirm something, or handle a secret. Not a flow.

`open` shows it. `onClose` runs from Escape, the overlay, and the close control. `title` is required and names the dialog. The title is role-title. `intro` is the one primary sentence, role-body in text-primary, between the title and the body. It sits one step above the 13 hint. `detail` is the secondary line that explains the intro. It is role-supporting in text-secondary, 8 below the intro. It needs an intro. `dismissible` defaults to true. False blocks Escape, the overlay click, and the close control. `children` is the body. `footer` is optional, usually FlowFooter.

A line that explains the intro goes in `detail`, never as the first child of the body. The body is for the next group: a field, a list, a choice.

Actions always live in the footer (FlowFooter pair). Never put a button loose in the dialog body. (Principle 5)

Group related things (a field and its hint, the intro and its detail) tightly (8); separate groups with the group gap (24). The title sits 16 above the intro. The body follows the intro group at the group gap. The content sits 32 above the footer. A field hint is secondary text under the field. The title says the outcome. (Principle 1) (Principle 2) (Principle 9)

The width is `size-dialog`. On a phone the overlay padding is spacing-4, so the dialog is that width minus the page padding. The fill is the panel fill (`surface-default`), the same as the side panel. The radius is featured (20). It shares that radius and never the featured fill. (Principle 6) The overlay is the overlay token. The close is IconButton ghost sm. The title and the close sit on one line, vertically centred. The container takes focus and draws no ring. (Principle 10)

It uses the package focus trap, Escape stack, focus restore, scroll lock, and the nested-dialog count. A dialog opened over a flow pauses the flow's trap. The top dialog is the one that traps.

Open: the dialog fades in and scales from `motion-scale-dialog` (0.96) to 1, from the centre, on `dialog-in` with `motion-ease-out`. The backdrop fades on the same timing. Close: fade and scale back to 0.96 on `dialog-out`, same easing, no overshoot. Unmount only after the exit finishes. Only the top dialog animates. The one beneath stays still. `dialogExitMs()` is 0 when the user prefers reduced motion, so the dialog unmounts without waiting. Otherwise it is `DIALOG_EXIT_MS` (`dialog-out`, 150). Reduced motion keeps the opacity fade and drops the scale. (Principle 10)

Layer order, low to high: panel (SidePanel, BottomSheet), flow (FlowModalOverlay), dialog (Dialog), tooltip. A dialog opens over panels and flows. Inside one component, stacking uses `zIndex-local` (0), `zIndex-local-raised` (1), and `zIndex-local-top` (2).

## [App] TokenBadge

[App] In the Armada app, this is the USDC mark, clipped to a square. `size` is `md` or `sm` (default `md`). `md` is `token-badge-md` (spacing-10, 40). `sm` is `token-badge-sm` (34), the badge inside the earn and deposit tile. `className` is for layout only. The mark is TokenUSDC from `@web3icons/react`, branded. The frame is the pill radius, so the square clips to a circle. The icon is drawn at 24/18 of the frame, which is the asset's circle inside its viewBox.

## [Pattern] ThemeToggle

A round control that switches theme. `theme` is `light` or `dark`. `onToggle` runs the switch. The product keeps its own theme logic and storage. In dark the label is Switch to light theme and the icon is the sun. In light the label is Switch to dark theme and the icon is the moon. It is IconButton `secondary` `sm`. The glyph is spacing-4.

## [Pattern] RollingBalanceValue

An odometer for one amount. `value` is the formatted string. `className` is for layout only. `enableRoll` (default true) turns the roll on. `mode` is `fromZero` or `fromValue` (default `fromZero`). `fromValue` is the string it rolls from. `rollTrigger` restarts a fromZero roll when it changes after the first. `rollStartMs`, `rollDurationMs`, and `digitStaggerMs` override the motion tokens. `onRollEnd` runs when the last column has landed, or immediately when nothing rolls. `rollSettleMs(value, options)` is that wait, for a caller timing several odometers.

Reduced motion shows the value still, with no roll. (Principle 10) The roll ease, the start delay (220ms), the column duration (1000ms), the stagger (70ms), the fold (450ms), the settle pause (80ms), and the fades (120ms, 200ms) are the balance-roll motion tokens.

## [Pattern] FlowModalOverlay

The portaled dialog around ModalShell. `label` is the accessible name. `onClose` runs from Escape, and not while `exiting`. `initialFocusRef` is focused on open, or the dialog itself. `skipEnter` skips the backdrop fade. The backdrop is `overlay-flow` with `backdrop-blur`, at `zIndex-flow`. It locks scroll, traps focus, and restores focus on close. A nested dialog pauses the trap. Reduced motion drops the fade. (Principle 10)

## [Pattern] Spinner

A ring of ticks. `size` is `sm` or `md` (default `md`). `tone` is `lavender` or `current` (default `lavender`). `variant` is `sweep` or `static` (default `sweep`). Medium is the medium spinner: 32px, 24 ticks, tick length `spinner-md-tick-length`, tick width `spinner-md-tick-width`, colour `text-lavender`. [App] In the Armada app, the medium spinner is the activity ring. Small fills an icon slot and draws at `spinner-sm-size` (75% of the slot, centred), with 12 ticks scaled down so they stay readable. `current` uses the text colour of the parent, which is what a loading button uses. The sweep takes `motion-duration-sweep` (2.1s). `static` and reduced motion show the ticks still. (Principle 10) The component is `aria-hidden`.

## Commands

Build the CSS and JavaScript in `dist/`:

```bash
npm run build
```

Check types and the component rules while working:

```bash
npm run check:quick
```

Check types, component rules, and parity with the website and the app before pushing. Parity is skipped in CI, and when those folders are missing:

```bash
npm run check
```
