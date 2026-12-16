# Migration

## Decisions to review

- On a phone, amount entry shows a keypad and focuses nothing. That is written as how every amount entry works. It may be only the Armada app.
- Shield and Unshield as the small wash control, and the activity filter's names (All, Shield, Unshield, Sent, Requests, Received, Earn), are this app's screens. Not decided whether the package rules should name them.
- The balance card's large icon buttons, the wallet network name as a tag with no dot, and the USDC mark on the earn and deposit tile are this app. Not decided whether those sentences stay in the package.
- The medium spinner is called the activity ring. Not decided whether that name is the component or this app.
- Shielded addresses shorten to 8 + 4, EVM addresses to 0x + 4 + 4, and hashes to 6 + 6. Written as the package rule. Not decided whether every product uses those cuts, or only the Armada app. Placeholders `0zk…` and `0x…` are the same question.
- The activity recovery strip is the example of a page-wide message that is not a Notice. That strip is this app. The rule that a page-wide message is not a Notice is separate.
- Shield and Unshield are the example of tabs in a flow header. Not decided whether that pair is the pattern or this app.
- The website uses Tag for Use cases, What Armada is not, and Shielded MPC. That is the website, not a rule for every product.
- The hero surface keeps the frost wash, not Sunrise. Sunrise is the brand gradient. The hero card is `surface-hero`, the frost wash to the bottom, because painting that card with Sunrise would make the balance look like a button.
- The export preview does not encrypt. Download backup saves a placeholder JSON and advances, and Verify backup marks it verified when a file is chosen and the passphrase is not empty, because the preview has no wallet to check. Verify stays full colour until both are present, and a click before that focuses the missing file or shakes the passphrase.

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

### When the website connects

- Secondary text is 60% ink (`text-secondary`).
- Brand stops are the Sunrise values. Drop override lines that repeat Frost or those stops once the package tokens are what the page loads.
- The Button `ink` variant, its playground entry, and the button-ink tokens go. This package's Button has no ink variant.
- The header "Armada App" control is frost secondary over the hero image and violet primary after scroll. The white-pill override goes.
- The playground copy of ConfirmedScreenLayout goes. The component stays in the app.
- Old per-variant button size tokens stay until the website no longer reads them.
- `semantic-motion-duration-spin` and `semantic-component-button-spinner-stroke` are unused. Delete them once the website no longer needs the names.

### Later

Decimals are fixed at 6 because the asset is USDC. Before adding another asset, such as ETH with 18 decimals, make that cap a parameter in the amount helper and a `decimals` prop on AmountInput, defaulting to 6.

For ETH, what someone types is capped at 8 decimals. An amount filled in by Max, a percent, or paste is shown at up to 8 decimals, always rounded down, with no ellipsis. Max sends the exact full balance, with no leftover dust, minus the gas reserve. The review screen shows the full exact amount.
