# Rules

Every rule in `AGENTS.md` and `docs/PRINCIPLES.md`, once. The tag is what enforces it. Each rule also carries a scope: [Brand], [Pattern], or [App]. The levels are in `docs/PRINCIPLES.md`. A rule tagged [App] names the Armada app.

API names the prop or the type. The component applies it, and a caller cannot paint around it without leaving the prop.

Check names the script.

Review names the question in `docs/REVIEW.md`. Where a small API change could enforce a Review rule, that change is named on the same line.

The commit-author line in `AGENTS.md` is not a design rule and is not listed.

## API

- **API** — [Pattern] `Button` and `IconButton` `variant`: `hero` | `primary` | `secondary` | `ghost`. One signature action per product gets the hero (Sunrise) treatment. In the Armada app that is Shield.
- **API** — [Pattern] `Button` and `IconButton` `size`: `sm` | `md` | `lg`. One scale: the `button-*` and `iconButton-*` tokens for height, padding, icon, label, and gap.
- **API** — [Pattern] `surface`: `wash` | `panel` on `Button`, `IconButton`, `TextField`, `TextArea`, `ClearButton`, `SegmentedControl`, `ListRow`, and `Surface`. Wash is frost. Panel is the grey control tint, the same fill as a field.
- **API** — [Pattern] `SurfaceProvider`. `Dialog`, `SidePanel`, and `BottomSheet` set `panel`. The default is `wash`.
- **API** — [Pattern] `Button` `label` is a required string. `IconButton` `icon` is required. `IconButtonWithLabel` | `IconButtonIconOnly`: a visible `label` names the button, and without it `aria-label` is required.
- **API** — [Pattern] `leadingIcon` and `trailingIcon`. That side uses the icon-side padding.
- **API** — [Pattern] `loading` on `Button` and `IconButton`. The variant colours stay, a spinner shows, the click is blocked, and `aria-busy` is set.
- **API** — [Pattern] `disabled` on `Button` and `IconButton`. Native disabled, grey (`control-disabled-bg`, `control-disabled-text`), including hero, and a default cursor. Disabled fields use the same grey.
- **API** — [Pattern] `notReady` and `onNotReadyClick` on `Button` and `IconButton`. Full colour, pointer, hover, and press stay. `aria-disabled` is set. The click is the nudge, not `onClick`. `onClick` also does not run while `loading` or `disabled`.
- **API** — [Pattern] `href`, `target`, and `rel` render a link with the same classes. A disabled link has no `href`, `aria-disabled`, and `tabIndex={-1}`. `type` is ignored when `href` is set.
- **API** — [Pattern] `FlowFooter` `primary`, `secondary`, and `layout` (`row` | `stack`). The row is two equal-width buttons, secondary left, primary right. Stack puts the primary on top. Secondary defaults to `secondary`. When both actions are set, `secondary.variant` cannot be `ghost`: that is a type error, and a dev warning if it slips through.
- **API** — [Pattern] `IconButton` `size="sm"` is 40px with the 44px tap target (`size-tap-target`). Medium and large are already at least 44. The ref goes to the button.
- **API** — [Pattern] `Text` `variant` (`TypographyVariant`, required) and `tone` (`primary` | `secondary` | `muted`), mapping to `text-primary`, `text-secondary`, and `text-muted`.
- **API** — [Pattern] `ArmadaLogo` `variant` (`full` | `mark`), `tone` (`gem` | `deep` | `current` | `auto`), `size` (the mark only), and `decorative`. `gem` is the Sunrise, vertical. `auto` reads the logo-auto tokens. One gradient id per logo. The logo is `role="img"` named Armada.
- **API** — [Pattern] `Tooltip` `variant` (`centered` | `rich` | `action`) and its props: `content`, `announce`, `open`, `title`, `description`, `bullets`. The trigger carries `aria-describedby` except on `action`. Fine pointers open on hover and focus. Coarse pointers toggle on tap. A tap outside and Escape close. Light is `tooltip-bg` (`brand-ink`). Dark mixes white into `surface-bg`. The tooltip draws no ring. Button-ink tokens are not used. A centered tip is at most `size-tooltip` (240). A rich tip is `size-tooltip-rich-width` (260). The action height is spacing-8 (32).
- **API** — [Pattern] `TextField` `size` (`md` | `lg`), `valueFont` (`ui` | `mono`), `clearable`, `label` (only with `size="lg"`, linked to the input), and `hint`. `hint` sits under the field at the hint gap (8), label-sm in `text-secondary`, and is linked with `aria-describedby` after any error the screen already set. `leading` and `trailing` are `aria-hidden`. Below a narrow width the type steps up. The floating label is a transform over `motion-duration-base`.
- **API** — [Pattern] `ClearButton` `surface`, `hidden`, `label`, and `onClear`. Rest is transparent. Hover is mouse-only. Focus stays in the field.
- **API** — [Pattern] `TextArea` `surface`, `hint`, and `showCount` with `maxLength`. `hint` matches TextField. The count is linked with `aria-describedby` after the hint. Wash and panel use the TextField fills. Radius, focus, and the type step match TextField.
- **API** — [Pattern] `AmountInput` `value`, `onChange` (digits and one decimal point; a comma is the decimal point), `aria-label`, `error`, `mode` (`auto` | `input` | `keypad`), `focusOnOpen`, `inputRef`, `shaking`, and `onShakeAnimationEnd`. It has no `surface` prop and does not read `SurfaceProvider`. Keypad mode is read-only, `tabIndex={-1}`, and nothing is focused. The amount shrinks so the whole number stays visible.
- **API** — [Pattern] `NumericKeypad` `onKey` and `applyKeypadKey`. The widest it grows is `size-keypad` (320). The group is named Amount keypad. Delete and the decimal point keep their own names. Digits use Geist Mono. Press uses `motion-press-offset`. Focus uses the shared ring.
- **API** — [Pattern] `Steps` `steps`, `currentStep` (1-based), `status`, `label`, and `hideStepCount`. Capitals are `text-transform` on the eyebrow. The header width is `size-flow-column`.
- **API** — [Pattern] `ModalShell` `title`, `headerCenter`, `steps`, `currentStep`, `status`, `chrome` (`default` | `simple`), `surface` (`default` | `immersive`), `onBack`, `onClose`, and `exiting`. Immersive is `immersive-bg`: Sunrise, to bottom, in light, and solid `surface-bg` in dark. The close is `IconButton` `ghost` `sm`, and `secondary` `sm` on immersive. The mark is `ArmadaLogo` `variant="mark"` `tone="auto"`.
- **API** — [Pattern] `FlowShell` `title`, `steps`, `open`, `onClose`, `fill`, and `stepKey`. The column is `size-flow-column`. `fill` drops the cap so a keypad step can use the height.
- **API** — [Pattern] `SidePanel`, `BottomSheet`, and `Dialog` use the panel fill (`surface-default`). The side panel width is `size-side-panel`. The side panel radius is `surface-hero` (40) from 480px. The sheet's top corners are `surface-featured` (20). The dialog radius is featured (20). None of them use the featured fill. The close is `IconButton` `ghost` `sm`.
- **API** — [Pattern] `Dialog` `title`, `intro`, `open`, `onClose`, `dismissible`, `children`, and `footer`. `intro` is the one primary sentence, body-sm in `text-primary`, between the title and the body. The body follows at the group gap. `dismissible={false}` blocks Escape, the overlay, and the close. The title-to-content gap is `dialog-title-to-content` (16). The body gap is `dialog-group-gap` (24). The content-to-footer gap is `dialog-content-to-footer` (32). The width is `size-dialog`.
- **API** — [Pattern] `SegmentedControl` `options`, `value`, `onChange`, `size`, `width` (`fit` | `fill`), `layout` (`equal` | `scroll`), `surface`, `aria-label`, and `panelIdPrefix`. With the prefix the track is a tablist; without it, a radiogroup. Arrow keys wrap. Home and End jump. Only the selected option is in the tab order. State is styled from data attributes, not ARIA attributes.
- **API** — [Pattern] `Tag` `label` and `dot` (`active` | `warning` | `error` | `neutral` | `lavender`). One size. The label is uppercase. `tag-bg` and `tag-label` stay dark in both themes.
- **API** — [Brand] `Surface` `level`: `hero` | `featured` | `subtle` | `item`. The level radius is hero 40, featured 20, subtle 10. Item is the floor (4). The nested radius is the parent's radius minus `nestedPad`; when that padding is at least the radius, the floor applies. Hero and featured stay on the wash. Subtle and item follow `surface`. There is no padding prop and no border.
- **API** — [Pattern] `Surface` and `ListRow` `nestedPad` is a spacing token name (`spacing-3`) or a CSS length. It sets `--surface-nested-pad`. Every nested surface sets its pad.
- **API** — [Pattern] `Notice` `tone` (`info` | `warning` | `error`), `title`, `body`, and `action`. Tone changes the icon only. Info and warning are `role="status"`. Error is `role="alert"`. It is a featured surface. Without a title the body is `text-primary`; with a title it is `text-secondary`. Tone follows the consequence: an error means the primary action can't run as it is, so it becomes notReady and points at the notice. If the action still works, the tone is warning, not error.
- **API** — [Pattern] `NoticeStack` takes `Notice` children and renders them error, then warning, then info, with the group gap between them.
- **API** — [Brand] `shortAddress`, `splitAddressForDisplay`, `formatHash`, `groupAddress`, `Address`, `AddressGroups`, and `CopyButton`. Any Armada product shortens an Armada address the same way: shielded 8 + 4, EVM `0x` + 4 + 4, hashes 6 + 6, with a single `…`. `Address` is mono and puts the full value in the title. `CopyButton` `label` and `copiedLabel` override the names.
- **API** — [Pattern] `ListRow` `leading`, `title`, `subtitle`, `trailing`, `chevron`, `onClick`, and `href`. `trailing` is a value. When `onClick` or `href` is set, a chevron follows that value. `chevron={false}` hides it. A plain row never shows one, and has no hover. Wash hover is frost. Panel hover is `surface-raised`. Focus uses `:focus-visible`.
- **API** — [App] In the Armada app, `TokenBadge` is the USDC mark. `size`: `md` | `sm`.
- **API** — [Pattern] `ThemeToggle` `theme` and `onToggle`. It is `IconButton` `secondary` `sm`. The product keeps theme storage.
- **API** — [Pattern] `RollingBalanceValue` `value`, `enableRoll`, `mode`, `fromValue`, `rollTrigger`, and the motion overrides. Reduced motion shows the value still.
- **API** — [Pattern] `FlowModalOverlay` `label`, `onClose`, `initialFocusRef`, and `skipEnter`. The backdrop is `overlay-flow` at `zIndex-flow`. Reduced motion drops the fade. `onClose` does not run while exiting.
- **API** — [Pattern] `Spinner` `size`, `tone`, and `variant`. It is `aria-hidden`. `current` uses the parent's text colour. The medium size is the medium spinner. `sweep` uses `motion-duration-sweep`. `static` and reduced motion show the ticks still.
- **API** — [App] In the Armada app, the medium spinner is the activity ring.
- **API** — [Pattern] Page layers use `zIndex-panel`, `zIndex-flow`, `zIndex-dialog`, and `zIndex-tooltip`, low to high. A dialog opens over a panel and a flow. Inside one component, stacking uses `zIndex-local`, `zIndex-local-raised`, and `zIndex-local-top`.
- **API** — [Brand] `--semantic-gradient-wash-strength` is 0.4 in light and 0 in dark, so the page wash (Sunrise, to bottom, over `surface-bg`) shows in light only.
- **API** — [Brand] `Button` and `IconButton` hero mix each Sunrise stop toward transparent by `gradient-rest-strength` (80%) at rest, and use the stops at full strength on hover. The angle is 135° on a round button and 90° on a pill. Disabled does not use the gradient. Buttons have no border.
- **API** — [Brand] `modalActionRowEnter` uses `animation-fill-mode: backwards`, so a not-ready footer button stays full colour after the enter, including with reduced motion. `ModalStepSwitch` plays the exit, then mounts the next step.
- **API** — [Brand] `sidePanelExitMs()` and `bottomSheetExitMs()` return 0 when the user prefers reduced motion. Otherwise they are `SIDE_PANEL_EXIT_MS` (240) and `BOTTOM_SHEET_EXIT_MS` (320).
- **API** — [Pattern] Focus containers (`SidePanel`, `BottomSheet`, `Dialog`, `FlowModalOverlay`) take focus on open and draw no ring. Focus is trapped, restored on close, and a nested dialog pauses the trap. The page does not scroll behind a sheet.

## Check

- **Check** — [Brand] `check:rules`. No legacy token name in `src` or `preview`: the deprecated `legacyAliases` in `tokens/armada-tokens.json`, including `purple-*` and the radius t-shirt names. Current primitives (`neutral-50`, `--primitives-color-white-*`, `--primitives-color-neutral-*`, `--primitives-color-gray-*`, `--primitives-color-status-*`) are not aliases. Radius primitives are named by value.
- **Check** — [Brand] `check:rules`. In `src/components/**/*.css`: no hex colour, no hardcoded px (a `* 1px` or `/ 1px` unit on a unitless token, a `0px` fallback, and an `@media` prelude are not sizes), no raw `ms` or `s` duration, no raw `z-index` number, and no `[data-theme]`.
- **Check** — [Brand] `check:rules`. In `src/components/**/*.css`: no `opacity` below 1 on `:hover`, `:active`, `:disabled`, or `[aria-disabled]`. `opacity: 1` is allowed.
- **Check** — [Brand] `check:rules`. In `src/components/**/*.css`: no `:focus` without `-visible`, except TextField and TextArea, which show focus on click.
- **Check** — [Brand] `check:rules`. In `src/components/**/*.css`: a `linear-gradient` or `radial-gradient` on `background`, `background-image`, `border-image`, or `fill` is built from `gradient-sunrise-start`, `gradient-sunrise-mid`, and `gradient-sunrise-end`. A gradient on `mask-image` or `-webkit-mask-image` is not a colour.
- **Check** — [Brand] `check:rules`. In `preview`: no `style` prop on a package component unless every property is a custom property. No import of a component's `.module.css` from outside that component.
- **Check** — [Brand] `check:rules`. In `docs`, `AGENTS.md`, `README.md`, `.cursor`, and comments in `src`: no name from the local `.names-denylist`. If that file is absent, this part is skipped.
- **Check** — [Brand] `check:parity`. `dist/tokens.css` and `dist/typography.css` match the website and the app. A legacy-name count is printed and does not fail the run. Extras are printed and do not fail the run.
- **Check** — [Brand] `check:rules -- <folder>`. That folder is checked with the CSS value rules: hardcoded px, a raw duration, a raw z-index, opacity below 1 on `:hover`, `:active`, `:disabled`, or `[aria-disabled]`, a colour gradient that is not Sunrise, a legacy token name, and a scaled token. With no folder, the package checks are unchanged. If `sandbox/` or `proposals/` exists, the default run applies those same rules there.
- **Check** — [Brand] `check:rules`. A `var(--...)` multiplied by anything other than `1px`, `1ms`, `1`, or `-1` is a scaled token, in component CSS, `src/styles`, and a folder passed on the command. The preview is not read. It passes only with `/* allow scaled-token: <reason> */` on the same line or the line above. `tokens/armada-tokens.json` and `scripts/build.mjs` are not read. An agent never adds the allow comment.
- **Check** — [Brand] `check:rules`. Every folder in `src/components` has a section in `AGENTS.md`.
- **Check** — [Brand] `check:rules`. Nothing under `src` imports from `proposals/`.
- **Check** — [Brand] `npm run check:quick`. Typecheck and `check:rules`, while working. `npm run check` is the check before pushing. The pre-commit hook stays typecheck and `check:rules`.
- **Check** — [Brand] `npm run check`. Typecheck, `check:rules`, and `check:parity`. A failing check means the code is wrong. The check is not loosened to pass.

## Review

- **Review** — [Brand] "What is the one thing to read first?" One primary message per screen, dialog, and card. Primary text is that message and the values.
- **Review** — [Brand] "Which text is secondary or muted, and what does each support?" Secondary supports something primary next to it. Muted is metadata. Never stack paragraphs of the same tone.
- **Review** — [Brand] "Does the title say the outcome?" The title says the outcome, not the mechanism. Copy says what happens and what to do next.
- **Review** — [Brand] "What is grouped, and what separates the groups?" Related things sit tight. A field and its hint are `hint`. Groups are 24 apart. When something seems to need more space, it usually needs grouping.
- **Review** — [Brand] "Is the gap between the content and the actions the largest one?" Content and actions get 32. `Dialog` already applies `dialog-content-to-footer`. The same tokens on `FlowFooter`'s margin would enforce it for a flow.
- **Review** — [Brand] "Is any risky or advanced path given equal weight?" The safe path leads. An advanced or risky path is a quieter control, not a peer of the safe path.
- **Review** — [Brand] "Are the tabs peers?" Tabs are for peers. `SegmentedControl` `panelIdPrefix` only switches the role. It cannot know whether the options are peers, and no small prop would know that.
- **Review** — [Brand] "For a setting that stays chosen, does every option have a name and a visible selected state?" A link that is another way to do the task has no selected state. A setting does. The quieter setting is still clearly an option.
- **Review** — [Brand] "For a setting that stays chosen, does choosing the risky option show a warning Notice?"
- **Review** — [Brand] "Is anything disabled that could guide instead?" If it cannot happen yet, the control stays full colour and a click points at what is missing. Disabled is only for something that cannot happen here.
- **Review** — [Brand] "Is a control that cannot run here grey, with no fade?" Grey comes from `disabled`. The fade is `check:rules`. This question is the screen that still looks faded.
- **Review** — [Brand] "Is there more than one primary?" One primary per view.
- **Review** — [Brand] "Is the Sunrise hero used for anything other than the product's signature action?" In the Armada app that is Shield. `variant="hero"` is allowed on any button. A screen-level type for that action would be a new flow API, not a small change to `Button`.
- **Review** — [Brand] "Are all actions in the footer?" Dialog and flow actions live in `footer` / `FlowFooter`. Never a loose button in the dialog body. Rejecting a `Button` inside `children` would need to walk arbitrary children, which is not a small prop change.
- **Review** — [Brand] "Does a trailing arrow mean this leaves the current flow?" A trailing arrow-right means another site, the app, or an external link. An `external` boolean that is the only way to pass that icon would enforce it.
- **Review** — [Brand] "Is a featured surface one message, with at most one action?" A featured surface is a banner. If it needs more, it is a screen, a sheet, or a panel. `Surface` cannot count messages inside `children`.
- **Review** — [Brand] "Does a panel use a level's fill?" A panel shares a radius with a level and never that level's fill. The three panel components already use `surface-default`. This question is a screen that paints the featured fill on a panel anyway.
- **Review** — [Brand] "Are controls on the wash frost, and controls on a panel grey?" `surface` applies it when the control uses the prop. This question is a control that does not.
- **Review** — [Brand] "Does a secondary button share its fill with a field on the same surface?" On a wash both are frost-raised. On a panel both are `surface-raised`. In light, a disabled button shares that fill and the label colour tells them apart.
- **Review** — [Pattern] "Did a screen set the surface by hand inside a panel?" Only override `surface` when the control sits on a different background. The provider already exists. Removing the prop would also remove the legitimate override.
- **Review** — [Brand] "Is any gradient other than Sunrise, or is Sunrise on a disabled control?" `check:rules` covers a gradient in component CSS. This question covers a gradient painted outside that CSS, and Sunrise on a disabled control the component styles do not own.
- **Review** — [Brand] "Does tone show as a tinted fill or a border?" `Notice` `tone` changes the icon only. There is no tinted fill and no border. This question is any other surface that tints by status.
- **Review** — [Brand] "Does a state use opacity?" `check:rules` covers component CSS. This question covers opacity set from a screen.
- **Review** — [Brand] "Does any copy explain a mechanism instead of an outcome?"
- **Review** — [Brand] "Does a placeholder repeat the label, or show a format?" The label says what the field is. A placeholder on an Armada address shows `0zk…` or `0x…`. Search and compact fields stay unlabelled. `TextField` could reject a `placeholder` equal to `label`.
- **Review** — [Brand] "If money is involved, does the copy say what happened to it and what happens next, with no may or might?" Say what happened to the money and what happens next. Never "may" or "might".
- **Review** — [Brand] "Do focus rings use :focus-visible, and do focus containers stay unringed?" `check:rules` covers `:focus` in component CSS. This question covers a ring added outside that CSS. Tooltip triggers must be focusable controls.
- **Review** — [Brand] "Is every tap target at least 44?" `IconButton` `sm` already extends the hit area. This question covers any other control under 44.
- **Review** — [Brand] "Is every duration a token, and is reduced motion respected?" `check:rules` covers raw durations in component CSS. Reduced motion in a screen's own animation is this question.
- **Review** — [Pattern] `className` is for layout only, on every component that takes it. Putting `className` on an outer wrapper, and not on the node that paints the fill, would stop it from overriding colour.
- **Review** — [Brand] Do not add a legacy alias unless a rename needs one. No REVIEW.md question covers aliases. A check that fails when `legacyAliases` grows would enforce it. That is a check, not a small prop change.
- **Review** — [Brand] Name components by role (`hero`, `primary`, `secondary`, `ghost`). Name tokens by material (the Frost family). No REVIEW.md question covers naming.
- **Review** — [Pattern] Use `Tooltip` `centered` for a one-line name or a confirmation, `rich` for a title and a few lines, and `action` for the label under a round icon button. Put the trigger's position on the Tooltip's `className`, not on the trigger.
- **Review** — [Pattern] Use a label on a form field the person must keep reading. Field icons sit at the same inset on both sides.
- **Review** — [Pattern] Every amount entry uses `AmountInput`. Numbers only. Focus on open on desktop.
- **Review** — [App] In the Armada app, a phone shows the keypad for an amount and nothing is focused.
- **Review** — [Pattern] `SegmentedControl` `width="fill"` when it switches the content below it. `width="fit"` in a header or a filter.
- **Review** — [App] In the Armada app, Shield and Unshield use `sm` on wash. The activity filter uses `sm`, `scroll`, on panel.
- **Review** — [App] In the Armada app, the balance card actions use `IconButton` `size="lg"`.
- **Review** — [App] In the Armada app, the wallet network name is `Tag` with no dot.
- **Review** — [Brand] Any Armada product shortens an address: shielded 8 + 4, EVM `0x` + 4 + 4, hashes 6 + 6. Never slice an address by hand. The helpers are `shortAddress` and `formatHash`.
- **Review** — [App] Validation of an address stays in the Armada app. No small prop can stop a caller from slicing a string.
- **Review** — [App] In the Armada app, settings label and value rows are not `ListRow`.
- **Review** — [Pattern] Page-wide messages are not `Notice`. `Notice` sits after the content and before the footer.
- **Review** — [App] In the Armada app, the activity recovery strip is a page-wide message, not a Notice.
- **Review** — [Pattern] A dialog is a decision or a secret, not a flow. A flow uses `FlowShell`. Secondary text is only a hint.
- **Review** — [Brand] Read `docs/PRINCIPLES.md` before designing. Before finishing, answer `docs/REVIEW.md`. Answer only the principles the change touches. Most changes touch three to five. Listing every principle is a sign you didn't decide. Copy a source in unchanged first, and clean it in a second commit. When no rule or component covers a design decision, build 2 or 3 options of that one part, name the one to continue with, list it under "Decisions to review" in `docs/MIGRATION.md`, and continue. Options are only for that part, never a whole screen. A product fact that is not known is still an assumption.
- **Review** — [Brand] "Which product facts did you assume?" The design system doesn't know how the product works. List every product fact under Assumptions in the reply and in the Decisions to review entry. If one assumption decides the whole design, ask before building. Do not invent a fallback, a timing, or a step without listing it. Do not rename existing product copy without flagging it.
- **Review** — [Brand] "Did you introduce any value, colour, type style, or surface the system doesn't have?" A screen is made from tokens, surface levels, type, spacing, states, and existing patterns. A token is multiplied only by 1px or 1ms to give it a unit. An agent never adds an allow comment. A missing value uses the nearest token, and says so, or is a question. Use a token for what it means. Rows in a list are one group (8 apart), not sections (24).
- **Review** — [Brand] "What did you build beyond the request, and what in the task or the code made it needed?" Build what the task needs to work, including the states and steps it implies. Needed comes from the task, the product code, and the existing flows. An addition is listed under Also built, with why it is needed, in its own commit. A missing state is a bug. An unrelated screen is a decision nobody asked for.
- **Review** — [Pattern] A one-off stays in the screen's folder. A component that would be reused is built in `proposals/<name>/` with a README: the need, why existing components don't fit, the API, and at least two real places it would be used. Say so in the reply. A new folder is not added to `src/components` without review. `proposals/` is not built, not exported, and not imported by `src`.
- **Review** — [Brand] The preview shows components and their states, never a full product screen.
- **Review** — [Brand] Products load Geist and Geist Mono, and set font smoothing on `html`. The package does not do this.
