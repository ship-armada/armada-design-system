# Migration

## Decisions to review

A new entry says what was decided, the options considered (if any), the assumptions (if any), and what a person needs to choose.

- Decided:
- Options:
- Assumptions:
- A person needs to choose:

- Decided: the dialog intro stays body-sm.
- Options: `role-body` (15, 400, line height 1.4) or `role-supporting` (13, 400, no tracking).
- Assumptions: none. It is a primary sentence.
- A person needs to choose: which role the intro belongs to.

- Decided: the floating field label stays on the field-label tokens (12, weight 400, line height 16px).
- Options: `role-label` (12, 500, line height 1, tracking +0.02em), or keep the 16px line box.
- Assumptions: a labelled field is 56px, from 11 + 16 + 20 + 9.
- A person needs to choose: `role-label`'s line height is 1 (12px). The field's line height token is 16px, and the height is built from it.

- Decided: `--primitives-fontSize-12` exists. `ui-label-md` and `ui-label-tag` still store the literal 12.
- Options: point those two at the primitive, or keep the literal.
- Assumptions: none.
- A person needs to choose: pointing them emits `calc(12 * 1px)`. Parity treats that as different from `12px`. Only a person changes the check.

### When the app connects

Renames. These names already exist in the package. Do not add the old name. Use the package name.

- `surface-banner` → `surface-featured`
- `surface-tooltip` → `tooltip-bg`, `tooltip-text`, `tooltip-text-secondary`, `tooltip-border`
- `surface-segment` → `segment-indicator`
- `text-on-segment` → `segment-indicator-text`
- `surface-main` → `frost-raised`
- `--semantic-motion-theme` → `--semantic-motion-duration-theme`

`flowLabel` and `headerTitle` are `title`. `frostRaised` and `frost` are `wash`. `raised` is `panel`. `gradient` is `hero`, `solid` is `primary`, `frosted` is `secondary`, and `tinted` is `secondary` with `surface="panel"`. BalanceActionButton is IconButton with a label: `primary` is `hero`, `subtle` is `secondary`, `surface="frost"` is `wash`, `surface="tint"` is `panel`. `layout="compact"` and `testingClickId` are gone. WalletMenu's `.labeledAction` size is `size="md"`. ArmadaSymbol is ArmadaLogo at `variant="mark"`. `mono` and `white` are `tone="current"`. CopyableAddress becomes Address plus CopyButton. AddressReveal stays in the app. Theme storage stays in the app.

- The 436px flow column and the 434px Request screen use `content-column`. Settings dialogs use a full-width footer pair. Screens with their own button rows use FlowFooter.
- Secondary hover and press stay on frost-hover and frost-pressed. The app's opaque neutral-100/200 hover is not the package fill.
- VaultPositionBar inside the balance card is a nested surface: the parent's radius minus the padding, and not below the floor (4). It is built on ListRow, with frost hover on the wash.
- Icon tiles in activity rows and the Earn row use the floor (4).
- Activity cards use the subtle level (10).
- FirstSendNotice, MergeNotesNotice, TxTimingNote, WalletDeclinedNotice, RelayerStatusBanner, and GasBalanceNotice become Notice. Shield review moves its notices below the summary. GasBalanceNotice loses its amber border. HistoryRecoveryBanner stays out.
- The three copies of the address rule (`lib/address`, `lib/format` `truncateAddress`, `dashboardFormat` `truncateArmadaAddress`) become the package utils. `...` becomes `…`.
- WalletMenu's USDC row, RecentActivityList items, ChainSelect options, and VaultPositionBar become ListRow. Settings label and value rows stay as they are. A row on a wash hovers with frost; a row on a panel hovers with surface-raised-hover and surface-raised-pressed.
- `components/ui/Modal` becomes Dialog. ClearHistoryDialog, ResetWalletDialog, and RecoverySecretExportDialog render inside it. The app modal sets `border-radius: var(--semantic-borderRadius-modal)` with no `* 1px`, and that token is unitless, so those dialogs paint square until they connect.
- A dialog opens over a side panel. The side panel's raw 200 is gone, and a dialog does not share `zIndex-modal` with the flow.
- Connecting uses the wallet pill with a Spinner in place of the provider icon. WalletButton is removed.
- Export recovery secret gets a container and a copy button for the revealed hex.
- Export recovery secret: no tabs, title 'Back up your wallet', hex behind a link, new copy.
- Pale lavender chips on opaque panels become grey (surface-raised). Affects the wallet panel's action circles.
- ActivityAllPanel passes panelClassName that forces the old 380px width; remove it so the panel uses the 420px content column.
- The app's Tabs is removed. Where a control switches the content under it and the options are peers, use SegmentedControl and pass `panelIdPrefix` so each tab's `aria-controls` points at the panel id the screen renders.
- SendButton folds into Button `hero`. Click-tracking ids (`testingClickId`, `data-testing-click`) are not in the package.
- SendRecipientStep uses IconButton and ClearButton, not their CSS modules. AmountFieldWarning does not import Tooltip's CSS.
- `components/ui/Tooltip` is retired. RestoreFlow, FeeInfo, FeeBreakdownTooltip, and InfoTip use this Tooltip.
- ActivityTickSpinner is replaced by Spinner.
- The settings dropdown arrow uses a token, not a hardcoded hex.
- Connect wallet uses the same Button everywhere. There is no special header variant.
- ConfirmedScreenLayout and DepositAmountCard stay in the app. DepositAmountCard is rebuilt on AmountInput. "View on explorer" is secondary.
- Old per-variant button size tokens stay until the app no longer reads them.
- `semantic-motion-duration-spin` and `semantic-component-button-spinner-stroke` are unused. Delete them once the app no longer needs the names.
- The flow header is spacing-11 (44). It was 46.
- A tooltip action is spacing-8 (32). It was 30.
- The side panel and the sheet shadow blur is spacing-12 (48). It was 50.
- "Recent activity", activity times, and "View all": 11 with +0.06em becomes role-meta (12, +0.02em).
- Flow card and modal titles: 500 becomes 600 (role-title), except the line above a big amount, which is role-step-label (500).
- The banner's supporting line uses the secondary colour token instead of a hand-mixed 60% of primary.
- Charis SIL in the shield amount step is a leftover. The app uses Geist only.

### When the website connects

- Secondary text is 60% ink (`text-secondary`).
- Brand stops are the Sunrise values. Drop override lines that repeat Frost or those stops once the package tokens are what the page loads.
- The Button `ink` variant, its playground entry, and the button-ink tokens go. This package's Button has no ink variant.
- The header "Armada App" control is frost secondary over the hero image and violet primary after scroll. The white-pill override goes.
- The playground copy of ConfirmedScreenLayout goes. The component stays in the app.
- Old per-variant button size tokens stay until the website no longer reads them.
- `semantic-motion-duration-spin` and `semantic-component-button-spinner-stroke` are unused. Delete them once the website no longer needs the names.

### Later

The rest of the font size scale could move to value names (`--primitives-fontSize-12` is the first), with the t-shirt names as aliases.

The dialog spacing tokens (`dialog-title-to-content`, `dialog-group-gap`, `dialog-content-to-footer`) are the general spacing rhythm from Principle 2, used outside dialogs too (NoticeStack, FlowFooter). Rename them to rhythm names with the old names as deprecated aliases.

The scaled-token check does not read token definitions. These multiply a token and need a person's review:

- `semantic-spacing-site-title-to-body` is the title size times 0.5, in `tokens/armada-tokens.json` and `scripts/build.mjs`.
- `semantic-spacing-site-body-to-cta` is the body size times 1.6, in the same places.
- `semantic-component-token-badge-sm` is `spacing-8` plus `spacing-1` times 0.5, in `tokens/armada-tokens.json`.

Decimals are fixed at 6 because the asset is USDC. Before adding another asset, such as ETH with 18 decimals, make that cap a parameter in the amount helper and a `decimals` prop on AmountInput, defaulting to 6.

For ETH, what someone types is capped at 8 decimals. An amount filled in by Max, a percent, or paste is shown at up to 8 decimals, always rounded down, with no ellipsis. Max sends the exact full balance, with no leftover dust, minus the gas reserve. The review screen shows the full exact amount.
