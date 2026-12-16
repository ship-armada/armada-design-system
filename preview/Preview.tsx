import { useEffect, useId, useRef, useState } from "react"
import {
  ArrowDownIcon,
  ArrowRightIcon,
  ArrowTopRightOnSquareIcon,
  ChartBarIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  ClipboardDocumentIcon,
  EyeIcon,
  EyeSlashIcon,
  InformationCircleIcon,
  MagnifyingGlassIcon,
  PaperAirplaneIcon,
  PlusIcon,
  PowerIcon,
  ShieldCheckIcon,
  WalletIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline"
import {
  Address,
  AddressGroups,
  AmountInput,
  applyKeypadKey,
  ArmadaLogo,
  Button,
  BottomSheet,
  CopyButton,
  Dialog,
  FlowFooter,
  FlowShell,
  incompleteCtaShakeClass,
  hasActiveAmount,
  modalActionRowEnter,
  SidePanel,
  IconButton,
  ListRow,
  Notice,
  NumericKeypad,
  RollingBalanceValue,
  formatHash,
  shortAddress,
  SegmentedControl,
  Spinner,
  Surface,
  Tag,
  ThemeToggle,
  TokenBadge,
  Text,
  TextArea,
  TextField,
  Tooltip,
  useNudgeShake,
} from "../dist/react.js"
import type {
  ArmadaLogoTone,
  ButtonSize,
  ButtonSurface,
  ButtonVariant,
  IconButtonSize,
  IconButtonSurface,
  IconButtonVariant,
  TextTone,
} from "../dist/react.js"

const SHIELDED_ADDRESS = "0zk1qyqk8f3a91c2b7d4e6f80a1b2c3d4e5f6a7b8c9d05xlt"
const EVM_ADDRESS = "0x7a3f91c2b4d8e6a1c0f5b2d9e8a7c6b5d4e3f2a1"
const TX_HASH = "0x6c62a1b4d8e6f09c3a7b2d1e5f8a4c6b9d0e1f2a3b4c5d6e7fc0ffee0187b9ab"
const RECOVERY_SECRET = "0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef"

const rows: Array<{ name: string; variant: ButtonVariant; surface: ButtonSurface }> = [
  { name: "Hero", variant: "hero", surface: "wash" },
  { name: "Primary", variant: "primary", surface: "wash" },
  { name: "Secondary wash", variant: "secondary", surface: "wash" },
  { name: "Secondary panel", variant: "secondary", surface: "panel" },
  { name: "Ghost", variant: "ghost", surface: "wash" },
]

const sizes: Array<{ id: ButtonSize; name: string }> = [
  { id: "sm", name: "Small" },
  { id: "md", name: "Medium" },
  { id: "lg", name: "Large" },
]

function States({
  variant,
  surface,
  size,
}: {
  variant: ButtonVariant
  surface: ButtonSurface
  size: ButtonSize
}) {
  const shared = { variant, surface, size }
  return (
    <div className="states">
      <div className="state">
        <span className="stateName">Rest</span>
        <Button {...shared} label="Shield" />
      </div>
      <div className="state">
        <span className="stateName">Leading icon</span>
        <Button {...shared} label="Shield" leadingIcon={<PlusIcon />} />
      </div>
      <div className="state">
        <span className="stateName">Trailing icon</span>
        <Button {...shared} label="Continue" trailingIcon={<ArrowRightIcon />} />
      </div>
      <div className="state">
        <span className="stateName">Loading</span>
        <Button {...shared} label="Review" loading />
      </div>
      <div className="state">
        <span className="stateName">Not ready</span>
        <Button {...shared} label="Input amount" notReady onNotReadyClick={() => undefined} />
      </div>
      <div className="state">
        <span className="stateName">Disabled</span>
        <Button {...shared} label="Back" disabled />
      </div>
    </div>
  )
}

function Matrix({ title, id, tone }: { title: string; id: string; tone: "wash" | "panel" }) {
  return (
    <section className={`stage ${tone}`} aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      <div className="scroll">
        <table className="matrix">
          <caption className="sr">{title}: each role at small, medium, and large, in every state</caption>
          <thead>
            <tr>
              <th scope="col">Role</th>
              {sizes.map((size) => (
                <th key={size.id} scope="col">
                  {size.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.name}>
                <th scope="row">{row.name}</th>
                {sizes.map((size) => (
                  <td key={size.id}>
                    <States variant={row.variant} surface={row.surface} size={size.id} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

const iconRows: Array<{ name: string; variant: IconButtonVariant; surface: IconButtonSurface }> = [
  { name: "Hero", variant: "hero", surface: "wash" },
  { name: "Primary", variant: "primary", surface: "wash" },
  { name: "Secondary wash", variant: "secondary", surface: "wash" },
  { name: "Secondary panel", variant: "secondary", surface: "panel" },
  { name: "Ghost", variant: "ghost", surface: "wash" },
]

function IconStates({
  variant,
  surface,
  size,
}: {
  variant: IconButtonVariant
  surface: IconButtonSurface
  size: IconButtonSize
}) {
  const shared = { variant, surface, size, icon: <PlusIcon />, "aria-label": "Shield" }
  const hit = size === "sm" ? "tapSm" : ""
  return (
    <div className="states">
      <div className="state">
        <span className="stateName">Rest</span>
        <span className={hit}>
          <IconButton {...shared} />
        </span>
      </div>
      <div className="state">
        <span className="stateName">Loading</span>
        <span className={hit}>
          <IconButton {...shared} loading />
        </span>
      </div>
      <div className="state">
        <span className="stateName">Not ready</span>
        <span className={hit}>
          <IconButton {...shared} notReady onNotReadyClick={() => undefined} />
        </span>
      </div>
      <div className="state">
        <span className="stateName">Disabled</span>
        <span className={hit}>
          <IconButton {...shared} disabled />
        </span>
      </div>
    </div>
  )
}

function IconMatrix({
  title,
  id,
  tone,
}: {
  title: string
  id: string
  tone: "wash" | "panel"
}) {
  return (
    <section className={`stage ${tone}`} aria-labelledby={id}>
      <h3 id={id}>{title}</h3>
      <div className="scroll">
        <table className="matrix">
          <caption className="sr">{title}: each round role at small, medium, and large, in every state</caption>
          <thead>
            <tr>
              <th scope="col">Role</th>
              {sizes.map((size) => (
                <th key={size.id} scope="col">
                  {size.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {iconRows.map((row) => (
              <tr key={row.name}>
                <th scope="row">{row.name}</th>
                {sizes.map((size) => (
                  <td key={size.id}>
                    <IconStates variant={row.variant} surface={row.surface} size={size.id} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <LabeledRow tone={tone} />
    </section>
  )
}

function LabeledRow({ tone }: { tone: "wash" | "panel" }) {
  return (
    <div className="labeled">
      <p className="labeledName">IconButton with label</p>
      {tone === "wash" ? (
        <>
          <IconButton variant="hero" size="lg" icon={<ShieldCheckIcon />} label="Shield" />
          <IconButton variant="secondary" size="lg" icon={<PaperAirplaneIcon />} label="Send" />
        </>
      ) : (
        <>
          <IconButton variant="secondary" size="md" surface="panel" icon={<ClipboardDocumentIcon />} label="Copy address" />
          <IconButton
            variant="secondary"
            size="md"
            surface="panel"
            icon={<ArrowTopRightOnSquareIcon />}
            label="Explorer"
            disabled
          />
        </>
      )}
    </div>
  )
}

const textTones: TextTone[] = ["primary", "secondary", "muted"]
const logoTones: ArmadaLogoTone[] = ["gem", "deep", "current", "auto"]

function TextStage({
  title,
  id,
  tone,
}: {
  title: string
  id: string
  tone: "wash" | "panel"
}) {
  return (
    <section className={`stage ${tone}`} aria-labelledby={id}>
      <h3 id={id}>{title}</h3>
      <div className="spinners">
        {textTones.map((textTone) => (
          <Text key={textTone} variant="ui-body-lg" tone={textTone}>
            {textTone}
          </Text>
        ))}
      </div>
    </section>
  )
}

function LogoStage({
  title,
  id,
  tone,
  showPair = false,
}: {
  title: string
  id: string
  tone: "wash" | "panel"
  showPair?: boolean
}) {
  return (
    <section className={`stage ${tone}`} aria-labelledby={id}>
      <h3 id={id}>{title}</h3>
      <div className="logos">
        {logoTones.map((logoTone) => (
          <div key={logoTone} className="state">
            <span className="stateName">{logoTone}</span>
            <div className="logoPair">
              <ArmadaLogo variant="full" tone={logoTone} />
              <ArmadaLogo variant="mark" tone={logoTone} />
            </div>
          </div>
        ))}
        {showPair ? (
          <div className="state">
            <span className="stateName">Two on one page</span>
            <div className="logoPair">
              <ArmadaLogo variant="mark" tone="gem" />
              <ArmadaLogo variant="mark" tone="gem" />
            </div>
          </div>
        ) : null}
      </div>
    </section>
  )
}

function SpinnerStage({
  title,
  id,
  tone,
}: {
  title: string
  id: string
  tone: "wash" | "panel"
}) {
  return (
    <section className={`stage ${tone}`} aria-labelledby={id}>
      <h3 id={id}>{title}</h3>
      <div className="spinners">
        <div className="state">
          <span className="stateName">Small sweep</span>
          <span className="spinnerSlot">
            <Spinner size="sm" />
          </span>
        </div>
        <div className="state">
          <span className="stateName">Small static</span>
          <span className="spinnerSlot">
            <Spinner size="sm" variant="static" />
          </span>
        </div>
        <div className="state">
          <span className="stateName">Medium sweep</span>
          <Spinner size="md" />
        </div>
        <div className="state">
          <span className="stateName">Medium static</span>
          <Spinner size="md" variant="static" />
        </div>
      </div>
    </section>
  )
}

function TooltipStage({
  title,
  id,
  tone,
}: {
  title: string
  id: string
  tone: "wash" | "panel"
}) {
  const surface = tone
  return (
    <section className={`stage ${tone}`} aria-labelledby={id}>
      <h3 id={id}>{title}</h3>
      <div className="tooltips">
        <div className="tooltipRow">
          <div className="state">
            <span className="stateName">Centered</span>
            <Tooltip
              variant="centered"
              content={"This is your shielded address.\nClick to copy."}
            >
              <Button label="Copy address" variant="secondary" surface={surface} />
            </Tooltip>
          </div>
          <div className="state">
            <span className="stateName">Centered open</span>
            <Tooltip
              variant="centered"
              content={"Your funds are safe on chain — we just couldn’t finish loading your shielded balance here. This is usually a temporary network problem."}
              open
            >
              <Button label="Copy address" variant="secondary" surface={surface} />
            </Tooltip>
          </div>
        </div>
        <div className="tooltipRow">
          <div className="state">
            <span className="stateName">Rich</span>
            <Tooltip
              variant="rich"
              title="Fee breakdown"
              description="Protocol fee + relayer fee come out of your USDC. Network gas is paid by the relayer (you don't pay native gas)."
              bullets={["Protocol fee: -", "Relayer fee: -"]}
            >
              <Button label="Fee breakdown" variant="secondary" surface={surface} />
            </Tooltip>
          </div>
          <div className="state">
            <span className="stateName">Rich open</span>
            <Tooltip
              variant="rich"
              title="Fee breakdown"
              description="Protocol fee is taken from your deposit in USDC. Network gas is paid separately from your wallet."
              bullets={["Protocol fee: -", "Network gas: Paid in native token (e.g. ETH)"]}
              open
            >
              <Button label="Fee breakdown" variant="secondary" surface={surface} />
            </Tooltip>
          </div>
        </div>
        <div className="tooltipRow">
          <div className="state">
            <span className="stateName">Action</span>
            <Tooltip variant="action" content="Shield">
              <IconButton variant="secondary" surface={surface} icon={<ShieldCheckIcon />} aria-label="Shield" />
            </Tooltip>
          </div>
          <div className="state">
            <span className="stateName">Action open</span>
            <Tooltip variant="action" content="Shield" open>
              <IconButton variant="secondary" surface={surface} icon={<ShieldCheckIcon />} aria-label="Shield" />
            </Tooltip>
          </div>
        </div>
      </div>
    </section>
  )
}

function FieldStage({
  title,
  id,
  tone,
}: {
  title: string
  id: string
  tone: "wash" | "panel"
}) {
  const surface = tone
  const [clearableMd, setClearableMd] = useState("0zk1qyqszq…qszqgpqy")
  const [clearableLg, setClearableLg] = useState("0x7a3f…91c2")
  const recipientAddress = "0zk1qyqszq…qszqgpqy"
  const [labelledClear, setLabelledClear] = useState(recipientAddress)
  const [note, setNote] = useState("Pay the invoice")

  return (
    <section className={`stage ${tone}`} aria-labelledby={id}>
      <h3 id={id}>{title}</h3>
      <div className="fields">
        <div className="fieldExample">
          <label className="stateName" htmlFor={`${id}-md-empty`}>
            Medium empty
          </label>
          <TextField id={`${id}-md-empty`} size="md" surface={surface} placeholder="Amount" />
          {id === "field-page" ? <RadiusCaption selector="#field-page-md-empty" label="Field" /> : null}
        </div>
        <div className="fieldExample">
          <label className="stateName" htmlFor={`${id}-md-filled`}>
            Medium filled
          </label>
          <TextField id={`${id}-md-filled`} size="md" surface={surface} defaultValue="128.00" />
        </div>
        <div className="fieldExample">
          <label className="stateName" htmlFor={`${id}-md-leading`}>
            Medium leading icon
          </label>
          <TextField
            id={`${id}-md-leading`}
            size="md"
            surface={surface}
            placeholder="Search address, amount or tx hash"
            leading={<MagnifyingGlassIcon />}
          />
        </div>
        <div className="fieldExample">
          <label className="stateName" htmlFor={`${id}-md-clear`}>
            Medium clearable
          </label>
          <TextField
            id={`${id}-md-clear`}
            size="md"
            surface={surface}
            value={clearableMd}
            onChange={(event) => setClearableMd(event.target.value)}
            clearable
            onClear={() => setClearableMd("")}
          />
        </div>
        <div className="fieldExample">
          <label className="stateName" htmlFor={`${id}-md-disabled`}>
            Medium disabled
          </label>
          <TextField id={`${id}-md-disabled`} size="md" surface={surface} defaultValue="0zk1qyqszq…qszqgpqy" disabled />
        </div>
        <div className="fieldExample">
          <label className="stateName" htmlFor={`${id}-md-disabled-leading`}>
            Medium disabled with leading icon
          </label>
          <TextField
            id={`${id}-md-disabled-leading`}
            size="md"
            surface={surface}
            defaultValue="0zk1qyqszq…qszqgpqy"
            leading={<MagnifyingGlassIcon />}
            disabled
          />
        </div>
        <div className="fieldExample">
          <label className="stateName" htmlFor={`${id}-lg-empty`}>
            Large empty
          </label>
          <TextField id={`${id}-lg-empty`} size="lg" surface={surface} placeholder="Amount" />
        </div>
        <div className="fieldExample">
          <label className="stateName" htmlFor={`${id}-lg-filled`}>
            Large filled
          </label>
          <TextField id={`${id}-lg-filled`} size="lg" surface={surface} defaultValue="128.00" />
        </div>
        <div className="fieldExample">
          <label className="stateName" htmlFor={`${id}-lg-leading`}>
            Large leading icon
          </label>
          <TextField
            id={`${id}-lg-leading`}
            size="lg"
            surface={surface}
            placeholder="Search address, amount or tx hash"
            leading={<MagnifyingGlassIcon />}
          />
        </div>
        <div className="fieldExample">
          <label className="stateName" htmlFor={`${id}-lg-clear`}>
            Large clearable
          </label>
          <TextField
            id={`${id}-lg-clear`}
            size="lg"
            surface={surface}
            value={clearableLg}
            onChange={(event) => setClearableLg(event.target.value)}
            clearable
            onClear={() => setClearableLg("")}
          />
        </div>
        <div className="fieldExample">
          <label className="stateName" htmlFor={`${id}-lg-disabled`}>
            Large disabled
          </label>
          <TextField id={`${id}-lg-disabled`} size="lg" surface={surface} defaultValue="0x7a3f…91c2" disabled />
        </div>
        <div className="fieldExample">
          <span className="stateName">Large disabled with label</span>
          <TextField
            id={`${id}-lg-disabled-label`}
            size="lg"
            surface={surface}
            label="Recipient"
            placeholder="0zk… or 0x… address"
            defaultValue={recipientAddress}
            valueFont="mono"
            disabled
          />
        </div>
        <p className="fieldNote">Click a field to see focus.</p>
        <div className="fieldExample">
          <span className="stateName">Large with label, empty</span>
          <TextField
            id={`${id}-label-empty`}
            size="lg"
            surface={surface}
            label="Recipient"
            placeholder="0zk… or 0x… address"
          />
        </div>
        <div className="fieldExample">
          <span className="stateName">Large with label, filled</span>
          <TextField
            id={`${id}-label-filled`}
            size="lg"
            surface={surface}
            label="Amount"
            placeholder="0.00"
            defaultValue="128.00"
          />
        </div>
        <div className="fieldExample">
          <span className="stateName">Large with label, leading icon</span>
          <TextField
            id={`${id}-label-leading`}
            size="lg"
            surface={surface}
            label="Recipient"
            placeholder="0zk… or 0x… address"
            leading={<MagnifyingGlassIcon />}
          />
        </div>
        <div className="fieldExample">
          <span className="stateName">Large with label, clearable</span>
          <TextField
            id={`${id}-label-clear`}
            size="lg"
            surface={surface}
            label="Recipient"
            placeholder="0zk… or 0x… address"
            valueFont="mono"
            value={labelledClear}
            onChange={(event) => setLabelledClear(event.target.value)}
            clearable
            onClear={() => setLabelledClear("")}
          />
        </div>
        <div className="fieldExample">
          <span className="stateName">Large with label, disabled</span>
          <TextField
            id={`${id}-label-disabled`}
            size="lg"
            surface={surface}
            label="Amount"
            placeholder="0.00"
            defaultValue="128.00"
            disabled
          />
        </div>
        <div className="fieldExample">
          <label className="stateName" htmlFor={`${id}-area`}>
            Note
          </label>
          <TextArea id={`${id}-area`} surface={surface} placeholder="What's it for?" />
        </div>
        <div className="fieldExample">
          <label className="stateName" htmlFor={`${id}-area-count`}>
            Note with count
          </label>
          <TextArea
            id={`${id}-area-count`}
            surface={surface}
            placeholder="What's it for?"
            value={note}
            onChange={(event) => setNote(event.target.value)}
            showCount
            maxLength={80}
          />
        </div>
      </div>
    </section>
  )
}

const amountSteps = [
  { label: "1,000", value: "1000" },
  { label: "10,000", value: "10000" },
  { label: "100,000", value: "100000" },
  { label: "1,000,000", value: "1000000" },
  { label: "100,000,000", value: "100000000" },
  { label: "123,456,789,012.45", value: "123456789012.45" },
]

function AmountSteps() {
  const [values, setValues] = useState(amountSteps.map((step) => step.value))

  return (
    <div className="amountSteps">
      {amountSteps.map((step, index) => (
        <div className="amountStep" key={step.value}>
          <span className="stateName">{step.label}</span>
          <AmountInput
            aria-label={`Amount ${step.label}`}
            value={values[index] ?? ""}
            onChange={(next) =>
              setValues((current) => current.map((item, itemIndex) => (itemIndex === index ? next : item)))
            }
            mode="input"
            focusOnOpen={false}
          />
        </div>
      ))}
    </div>
  )
}

function AmountStage() {
  const [empty, setEmpty] = useState("")
  const [filled, setFilled] = useState("128.5")
  const [bad, setBad] = useState("0.5")
  const [confirm, setConfirm] = useState("")
  const [keypad, setKeypad] = useState("")
  const { shaking, nudge, onShakeAnimationEnd } = useNudgeShake()

  return (
    <>
    <div className="amounts">
      <div className="fieldExample">
        <span className="stateName">Empty, input</span>
        <AmountInput aria-label="Amount" value={empty} onChange={setEmpty} mode="input" />
      </div>
      <div className="fieldExample">
        <span className="stateName">Filled, input</span>
        <AmountInput
          aria-label="Filled amount"
          value={filled}
          onChange={setFilled}
          mode="input"
          focusOnOpen={false}
        />
      </div>
    </div>
    <AmountSteps />
    <div className="amounts">
      <div className="fieldExample">
        <span className="stateName">Error, input</span>
        <AmountInput
          aria-label="Amount with an error"
          value={bad}
          onChange={setBad}
          mode="input"
          focusOnOpen={false}
          error="That's more than you can shield"
        />
        <p className="fieldNote" aria-hidden="true">
          That&apos;s more than you can shield
        </p>
      </div>
      <div className="fieldExample">
        <span className="stateName">Shake, input</span>
        <AmountInput
          aria-label="Amount to confirm"
          value={confirm}
          onChange={setConfirm}
          mode="input"
          focusOnOpen={false}
          shaking={shaking}
          onShakeAnimationEnd={onShakeAnimationEnd}
        />
        <Button label="Continue" onClick={nudge} />
      </div>
      <div className="fieldExample">
        <span className="stateName">Keypad</span>
        <AmountInput
          aria-label="Amount on the keypad"
          value={keypad}
          onChange={setKeypad}
          mode="keypad"
          focusOnOpen={false}
        />
        <NumericKeypad onKey={(key) => setKeypad((current) => applyKeypadKey(current, key))} />
      </div>
    </div>
    </>
  )
}

const FLOW_STEPS = ["Amount", "Review", "Confirm"]

function FlowFooterStage() {
  return (
    <>
      <div className="stage wash">
        <h3 className="footerLabel">Row</h3>
        <div className="footerColumn">
          <FlowFooter
            secondary={{ label: "Back", onClick: () => undefined }}
            primary={{ label: "Continue", onClick: () => undefined }}
          />
        </div>
      </div>
      <div className="stage wash">
        <h3 className="footerLabel">Row, narrow</h3>
        <div className="footerNarrow">
          <FlowFooter
            secondary={{ label: "Back", onClick: () => undefined }}
            primary={{ label: "Continue", onClick: () => undefined }}
          />
        </div>
      </div>
      <div className="stage wash">
        <h3 className="footerLabel">Stack</h3>
        <div className="footerColumn">
          <FlowFooter
            layout="stack"
            secondary={{ label: "Back", onClick: () => undefined }}
            primary={{ label: "Review", onClick: () => undefined }}
          />
        </div>
      </div>
    </>
  )
}

const ACTIVITY_ROWS = [
  {
    title: "Shield from Ethereum Sepolia",
    time: "3 days ago",
    amount: "+10,000",
    positive: true,
    icon: <PlusIcon />,
  },
  {
    title: "Sent to 0zk7b…e02a",
    time: "5 days ago",
    amount: "−45.00",
    positive: false,
    icon: <ArrowRightIcon />,
  },
  {
    title: "Received from 0x91c…4d10",
    time: "1 week ago",
    amount: "+12.50",
    positive: true,
    icon: <ArrowDownIcon />,
  },
] as const

function DashboardColumn({ idPrefix }: { idPrefix: string }) {
  return (
    <div className="dashboardColumn">
      <Surface as="section" level="hero" className="balanceCard" aria-label="USDC shielded balance">
        <IconButton
          className="balanceEye"
          variant="ghost"
          size="sm"
          icon={<EyeIcon />}
          aria-label="Hide balance"
          onClick={() => undefined}
        />
        <div className="balanceBody">
          <Tooltip
            variant="centered"
            content={"This is your shielded address.\nClick to copy."}
          >
            <button
              type="button"
              className="addressChip"
              aria-label={`Copy Armada address ${shortAddress(SHIELDED_ADDRESS)}`}
            >
              <Address address={SHIELDED_ADDRESS} />
            </button>
          </Tooltip>
          <div className="balanceStack">
            <Text variant="ui-label-md" tone="secondary" className="balanceLabel">
              USDC shielded balance
            </Text>
            <Text as="p" variant="display-xl" className="balanceFigure">
              10,000
            </Text>
          </div>
          <div className="balanceActions">
            <IconButton variant="hero" size="lg" icon={<PlusIcon />} label="Shield" onClick={() => undefined} />
            <IconButton variant="secondary" size="lg" icon={<ArrowRightIcon />} label="Send" onClick={() => undefined} />
            <IconButton variant="secondary" size="lg" icon={<ArrowDownIcon />} label="Request" onClick={() => undefined} />
            <IconButton variant="secondary" size="lg" icon={<ChartBarIcon />} label="Earn" onClick={() => undefined} />
          </div>
        </div>
        <ListRow
          id={`${idPrefix}-earn-row`}
          style={{ "--surface-nested-pad": "var(--balance-card-padding)" }}
          aria-label="Manage shielded vault"
          onClick={() => undefined}
          leading={
            <Surface
              level="item"
              id={`${idPrefix}-earn-icon`}
              className="earnRowIcon"
              style={{ "--surface-nested-pad": "var(--primitives-spacing-3)" }}
              aria-hidden
            >
              <ChartBarIcon />
            </Surface>
          }
          title={
            <span className="earnRowAmount">
              <Text as="span" variant="mono-sm">
                2,400.00
              </Text>
              <Text as="span" variant="mono-sm">
                USDC
              </Text>
            </span>
          }
          subtitle="Earning 4.20% APY"
          trailing={
            <span className="earnRowTrail">
              <Text as="span" variant="mono-sm" className="earnRowEarned">
                +18.20
              </Text>
              <ChevronRightIcon className="earnRowChevron" aria-hidden />
            </span>
          }
        />
      </Surface>

      <Surface as="aside" level="featured" className="earnBanner" aria-label="Estimated yearly yield ~4.2%">
        <Tooltip
          className="earnInfo"
          variant="rich"
          title="How the shielded vault works"
          description="The vault lends your USDC on Aave and earns its interest. The rate changes with demand for borrowing."
          bullets={[
            "The vault keeps a share of what you earn; the rate shown is already after it.",
            "Move USDC back to your private balance whenever you like, for the usual relayer fee.",
            "Your vault position is held in your shielded balance, not linked to your public address.",
          ]}
        >
          <IconButton
            variant="ghost"
            size="sm"
            icon={<InformationCircleIcon />}
            aria-label="How the shielded vault works"
          />
        </Tooltip>
        <div className="earnIconTile" aria-hidden>
          <span className="earnCluster">
            <TokenBadge size="sm" className="tokenBadge" />
            <span className="earnBadge">
              <ChartBarIcon />
            </span>
          </span>
        </div>
        <div className="earnCopy">
          <Text as="p" variant="ui-body-lg" className="earnTitle">
            Earn ~4.2% APY
          </Text>
          <Text as="p" variant="ui-body-sm" tone="secondary">
            Add USDC to Armada&apos;s shielded vault and start earning now.
          </Text>
        </div>
      </Surface>

      <section className="activityBlock" aria-label="Recent activity">
        <div className="activityHeader">
          <Text as="h2" variant="ui-label-sm" tone="secondary">
            Recent activity
          </Text>
          <Button variant="ghost" size="sm" label="View all" onClick={() => undefined} />
        </div>
        <ul className="activityList">
          {ACTIVITY_ROWS.map((row) => (
            <li key={row.title}>
              <Surface as="article" level="subtle" className="activityRow">
                <Surface
                  level="item"
                  className="activityGlyph"
                  style={{ "--surface-nested-pad": "var(--primitives-spacing-3)" }}
                  aria-hidden
                >
                  {row.icon}
                </Surface>
                <div className="activityCopy">
                  <Text as="p" variant="ui-body-sm" className="activityLabel">
                    {row.title}
                  </Text>
                  <Text as="p" variant="ui-label-sm" tone="muted" className="activityTime">
                    {row.time}
                  </Text>
                </div>
                <Text
                  as="p"
                  variant="mono-sm"
                  className={row.positive ? "activityAmount activityAmountPositive" : "activityAmount"}
                >
                  {row.amount}
                </Text>
              </Surface>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

function DashboardStage() {
  return (
    <div className="stage wash">
      <div className="dashboardFrames">
        <figure className="dashboardFrame">
          <figcaption className="frameCaption">Desktop · 420 column</figcaption>
          <DashboardColumn idPrefix="desktop" />
          <RadiusCaption selector="#desktop-earn-row" label="Earn row" />
          <RadiusCaption selector="#desktop-earn-icon" label="Earn row icon" />
        </figure>
        <figure className="phoneFrame">
          <figcaption className="frameCaption">Phone · 375</figcaption>
          <DashboardColumn idPrefix="phone" />
          <RadiusCaption selector="#phone-earn-row" label="Earn row" />
          <RadiusCaption selector="#phone-earn-icon" label="Earn row icon" />
        </figure>
      </div>
    </div>
  )
}

const WALLET_CHAINS = [
  { name: "Ethereum Sepolia", amount: "1,000.00" },
  { name: "Arbitrum Sepolia", amount: "240.00" },
] as const

function WalletPanelStage() {
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [copied, setCopied] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const total = hidden ? "••••••" : "1,240.00"

  return (
    <>
      <button
        type="button"
        className="walletPill"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <span className="walletPillIcon" aria-hidden>
          <WalletIcon />
        </span>
        <Text as="span" variant="mono-sm">
          0x7a3f…91c2
        </Text>
      </button>
      <SidePanel open={open} onClose={() => setOpen(false)} ariaLabel="Wallet">
        <div className="walletPanel">
          <IconButton
            className="walletClose"
            variant="ghost"
            size="sm"
            icon={<XMarkIcon />}
            aria-label="Close"
            onClick={() => setOpen(false)}
          />
          <div className="walletBody">
            <div className="walletIdentity">
              <span className="walletHeroIcon" aria-hidden>
                <WalletIcon />
              </span>
              <Text as="p" variant="mono-lg" className="walletAddress">
                0x7a3f…91c2
              </Text>
              <span className="networkTag">Ethereum Sepolia</span>
            </div>
            <div className="walletActions">
              <IconButton
                variant="secondary"
                size="md"
                icon={hidden ? <EyeSlashIcon /> : <EyeIcon />}
                label={hidden ? "Show" : "Hide"}
                onClick={() => setHidden((value) => !value)}
              />
              <IconButton
                variant="secondary"
                size="md"
                icon={copied ? <CheckIcon /> : <ClipboardDocumentIcon />}
                label={copied ? "Copied" : "Copy"}
                onClick={() => {
                  void navigator.clipboard?.writeText("0x7a3f…91c2")
                  setCopied(true)
                }}
              />
              <IconButton
                variant="secondary"
                size="md"
                icon={<ArrowTopRightOnSquareIcon />}
                label="Explorer"
                onClick={() => undefined}
              />
              <IconButton
                variant="secondary"
                size="md"
                icon={<PowerIcon />}
                label="Disconnect"
                onClick={() => setOpen(false)}
              />
            </div>
            <div className="usdcBlock">
              <Text as="p" variant="ui-label-md" tone="muted" className="usdcLabel">
                Your USDC wallet balance
              </Text>
              <button
                type="button"
                className="usdcRow usdcTotalRow"
                aria-expanded={expanded}
                aria-controls="wallet-chain-breakdown"
                onClick={() => setExpanded((value) => !value)}
              >
                <span className="usdcGlyph" aria-hidden>
                  USDC
                </span>
                <span className="usdcIdentity">
                  <Text as="span" variant="ui-body-sm">
                    USDC
                  </Text>
                  <Text as="span" variant="ui-label-sm" tone="muted">
                    2 networks
                  </Text>
                </span>
                <Text as="span" variant="ui-body-sm" className="usdcAmount">
                  {total}
                </Text>
                <ChevronDownIcon className={expanded ? "usdcChevron usdcChevronOpen" : "usdcChevron"} aria-hidden />
              </button>
              {expanded ? (
                <div id="wallet-chain-breakdown" className="usdcBreakdown">
                  {WALLET_CHAINS.map((chain) => (
                    <div key={chain.name} className="chainRow">
                      <span className="chainMark" aria-hidden>
                        {chain.name.slice(0, 1)}
                      </span>
                      <Text as="span" variant="ui-body-sm" tone="muted" className="chainName">
                        {chain.name}
                      </Text>
                      <Text as="span" variant="ui-body-sm" tone="muted" className="usdcAmount">
                        {hidden ? "••••••" : chain.amount}
                      </Text>
                      <span className="chainSpacer" aria-hidden />
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
            <Button
              className="walletShield"
              variant="hero"
              label="Shield your USDC"
              leadingIcon={<PlusIcon />}
              onClick={() => undefined}
            />
          </div>
        </div>
      </SidePanel>
    </>
  )
}

function PanelsStage() {
  return (
    <div className="stage wash">
      <div className="modalOpeners">
        <WalletPanelStage />
      </div>
    </div>
  )
}

const NETWORKS = ["Ethereum Sepolia", "Arbitrum Sepolia", "Base Sepolia"] as const

function NetworkStage() {
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState<(typeof NETWORKS)[number]>("Ethereum Sepolia")

  return (
    <div className="stage wash">
      <div className="phoneFrame">
        <button
          type="button"
          className="networkTrigger"
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-label="Network"
          onClick={() => setOpen(true)}
        >
          <span className="networkMark" aria-hidden>
            {selected.slice(0, 1)}
          </span>
          <span className="networkCopy">
            <Text as="span" variant="ui-label-sm" tone="secondary">
              Network
            </Text>
            <Text as="span" variant="ui-body-sm">
              {selected}
            </Text>
          </span>
          <ChevronDownIcon className="networkChevron" aria-hidden />
        </button>
      </div>
      <BottomSheet
        open={open}
        onClose={() => setOpen(false)}
        title="Network"
        ariaLabel="Network"
        sheetClassName="phoneSheet"
      >
        <ul className="networkList" role="listbox" aria-label="Network">
          {NETWORKS.map((name) => {
            const isSelected = name === selected
            return (
              <li key={name} role="presentation">
                <button
                  type="button"
                  role="option"
                  className="networkOption"
                  aria-selected={isSelected}
                  onClick={() => {
                    setSelected(name)
                    setOpen(false)
                  }}
                >
                  <span className="networkMark" aria-hidden>
                    {name.slice(0, 1)}
                  </span>
                  <Text as="span" variant="ui-body-sm" className="networkOptionLabel">
                    {name}
                  </Text>
                  {isSelected ? <CheckIcon className="networkCheck" aria-hidden /> : null}
                </button>
              </li>
            )
          })}
          <li role="presentation" className="networkNotice">
            More chains supported soon
          </li>
        </ul>
      </BottomSheet>
    </div>
  )
}

function ShieldAmountStep({
  mode,
  value,
  onChange,
  onCancel,
}: {
  mode: "input" | "keypad"
  value: string
  onChange: (next: string) => void
  onCancel?: () => void
}) {
  const ready = hasActiveAmount(value)
  return (
    <div className="shieldStep">
      <AmountInput
        aria-label="Shield amount"
        value={value}
        onChange={onChange}
        mode={mode}
        focusOnOpen={mode === "input"}
      />
      <div className="shieldBalance">
        <Text as="span" variant="ui-label-md">
          Balance 1,240.00 USDC
        </Text>
        <Button variant="ghost" size="sm" label="Max" onClick={() => onChange("1240")} />
      </div>
      {mode === "keypad" ? (
        <div className="shieldKeypad">
          <NumericKeypad fullWidth onKey={(key) => onChange(applyKeypadKey(value, key))} />
        </div>
      ) : null}
      <FlowFooter
        className={modalActionRowEnter}
        secondary={mode === "keypad" || !onCancel ? undefined : { label: "Cancel", onClick: onCancel }}
        primary={{
          label: ready ? "Review" : "Input amount",
          notReady: !ready,
          onNotReadyClick: () => undefined,
          onClick: () => undefined,
        }}
      />
    </div>
  )
}

function ModalStage() {
  const [open, setOpen] = useState(false)
  const [amount, setAmount] = useState("")
  const [keypadAmount, setKeypadAmount] = useState("")

  return (
    <div className="stage wash">
      <div className="dashboardFrames">
        <div className="dashboardColumn">
          <Button label="Shield" onClick={() => setOpen(true)} />
        </div>
        <div className="phoneFrame">
          <ShieldAmountStep mode="keypad" value={keypadAmount} onChange={setKeypadAmount} />
        </div>
      </div>
      {open ? (
        <FlowShell
          open
          title="Shield"
          steps={FLOW_STEPS}
          currentStep={1}
          stepKey="amount"
          onClose={() => setOpen(false)}
        >
          <ShieldAmountStep
            mode="input"
            value={amount}
            onChange={setAmount}
            onCancel={() => setOpen(false)}
          />
        </FlowShell>
      ) : null}
    </div>
  )
}

const ACTIVITY_FILTERS = [
  { id: "all", label: "All" },
  { id: "shield", label: "Shield" },
  { id: "unshield", label: "Unshield" },
  { id: "sent", label: "Sent" },
  { id: "requests", label: "Requests" },
  { id: "received", label: "Received" },
  { id: "earn", label: "Earn" },
]

function SegmentStage({
  title,
  id,
  surface,
}: {
  title: string
  id: string
  surface: "wash" | "panel"
}) {
  const [direction, setDirection] = useState("shield")
  const [filter, setFilter] = useState("all")
  const prefix = `shield-direction-${surface}`
  return (
    <div className={`stage ${surface}`} aria-labelledby={id}>
      <h3 id={id}>{title}</h3>
      <div className="segmentStack">
        <SegmentedControl
          size="sm"
          surface={surface}
          aria-label="Shield or unshield"
          panelIdPrefix={prefix}
          options={[
            { id: "shield", label: "Shield" },
            { id: "unshield", label: "Unshield" },
          ]}
          value={direction}
          onChange={setDirection}
        />
        <div
          id={`${prefix}-${direction}`}
          role="tabpanel"
          aria-labelledby={`${prefix}-${direction}-tab`}
        >
          <Text as="p" variant="ui-body-md">
            {direction === "shield" ? "Shield your USDC" : "Unshield your USDC"}
          </Text>
        </div>
        <div className="segmentFilter">
          <SegmentedControl
            size="sm"
            layout="scroll"
            surface={surface}
            aria-label="Filter by transaction type"
            options={ACTIVITY_FILTERS}
            value={filter}
            onChange={setFilter}
          />
        </div>
      </div>
    </div>
  )
}

function TagStage({ title, id, surface }: { title: string; id: string; surface: "wash" | "panel" }) {
  return (
    <div className={`stage ${surface}`} aria-labelledby={id}>
      <h3 id={id}>{title}</h3>
      <div className="tagRow">
        <Tag label="Ethereum Sepolia" />
        <Tag label="Use cases" dot="lavender" />
        <Tag label="What Armada is not" dot="lavender" />
        <Tag label="Shielded MPC" />
      </div>
    </div>
  )
}

function SurfaceCaption({ children }: { children: string }) {
  return (
    <Text as="p" variant="ui-label-sm" tone="muted" className="surfaceCaption">
      {children}
    </Text>
  )
}

function RadiusCaption({ selector, label }: { selector: string; label: string }) {
  const [radius, setRadius] = useState("")
  useEffect(() => {
    const read = () => {
      const node = document.querySelector(selector)
      if (!(node instanceof HTMLElement)) return
      const own = getComputedStyle(node).borderTopLeftRadius
      const painted = own && own !== "0px" ? own : getComputedStyle(node.parentElement ?? node).borderTopLeftRadius
      setRadius(painted)
    }
    read()
    const observer = new MutationObserver(read)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] })
    return () => observer.disconnect()
  }, [selector])
  return (
    <Text as="p" variant="ui-label-sm" tone="muted" className="surfaceCaption">
      {label} · {radius}
    </Text>
  )
}

function SurfaceStage({ title, id, surface }: { title: string; id: string; surface: "wash" | "panel" }) {
  return (
    <div className={`stage ${surface}`} aria-labelledby={id}>
      <h3 id={id}>{title}</h3>
      <div className="surfaceStack">
        {surface === "wash" ? (
          <>
            <div className="surfaceExample">
              <Surface level="hero" className="surfaceHero">
                <div className="balanceStack">
                  <Text variant="ui-label-md" tone="secondary" className="balanceLabel">
                    USDC shielded balance
                  </Text>
                  <Text as="p" variant="display-xl" className="balanceFigure">
                    10,000
                  </Text>
                </div>
              </Surface>
              <SurfaceCaption>hero · 40 · frost hero wash</SurfaceCaption>
            </div>
            <div className="surfaceExample">
              <Surface level="featured" className="surfaceFeatured">
                <Surface
                  id="radius-earn"
                  level="item"
                  className="surfaceEarnTile"
                  style={{ "--surface-nested-pad": "var(--primitives-spacing-2)" }}
                >
                  <span className="earnCluster" aria-hidden>
                    <TokenBadge size="sm" className="tokenBadge" />
                    <span className="earnBadge">
                      <ChartBarIcon />
                    </span>
                  </span>
                </Surface>
                <div className="earnCopy">
                  <Text as="p" variant="ui-body-lg" className="earnTitle">
                    Earn ~4.20% APY
                  </Text>
                  <Text as="p" variant="ui-body-sm" tone="secondary">
                    Add USDC to Armada&apos;s shielded vault and start earning now.
                  </Text>
                </div>
              </Surface>
              <SurfaceCaption>featured · 20 · surface-featured</SurfaceCaption>
              <RadiusCaption selector="#radius-earn" label="Earn tile" />
            </div>
            <div className="surfaceExample">
              <Surface level="subtle" className="surfaceActivity">
                <Surface
                  id="radius-activity"
                  level="item"
                  className="surfaceActivityIcon"
                  style={{ "--surface-nested-pad": "var(--primitives-spacing-3)" }}
                  aria-hidden
                >
                  <PlusIcon />
                </Surface>
                <div className="activityCopy">
                  <Text as="p" variant="ui-body-sm">
                    Shield from Ethereum Sepolia
                  </Text>
                  <Text as="p" variant="ui-label-sm" tone="muted">
                    3 days ago
                  </Text>
                </div>
                <Text as="p" variant="mono-sm" className="activityAmount activityAmountPositive">
                  +10,000
                </Text>
              </Surface>
              <RadiusCaption selector="#radius-activity" label="Activity icon" />
            </div>
            <div className="surfaceExample">
              <Surface level="hero" className="nestHero">
                <Surface
                  level="subtle"
                  className="nestSubtle"
                  style={{ "--surface-nested-pad": "var(--primitives-spacing-8)" }}
                >
                  <Surface
                    id="radius-nest-item"
                    level="item"
                    className="nestItem"
                    style={{ "--surface-nested-pad": "var(--primitives-spacing-3)" }}
                    aria-hidden
                  >
                    <ChartBarIcon />
                  </Surface>
                </Surface>
              </Surface>
              <RadiusCaption selector="#radius-nest-item" label="Item inside a subtle inside a hero" />
            </div>
          </>
        ) : (
          <div className="surfaceExample">
            <Surface id="radius-wallet" level="subtle" surface="panel" className="surfaceWallet">
              <Surface
                level="item"
                surface="panel"
                className="surfaceToken"
                style={{ "--surface-nested-pad": "var(--primitives-spacing-3)" }}
                aria-hidden
              >
                <TokenBadge size="md" />
              </Surface>
              <span className="usdcIdentity">
                <Text as="span" variant="ui-body-sm">
                  USDC
                </Text>
                <Text as="span" variant="ui-label-sm" tone="muted">
                  2 networks
                </Text>
              </span>
              <Text as="span" variant="ui-body-sm" className="usdcAmount">
                1,240.00
              </Text>
            </Surface>
            <RadiusCaption selector="#radius-wallet" label="Wallet row" />
          </div>
        )}
      </div>
    </div>
  )
}

function MotionStage({
  theme,
  onToggle,
}: {
  theme: "dark" | "light"
  onToggle: () => void
}) {
  const [shown, setShown] = useState("10,000")
  const [previous, setPrevious] = useState("10,000")
  const next = shown === "10,000" ? "1,240.00" : "10,000"
  const roll = () => {
    setPrevious(shown)
    setShown(next)
  }
  return (
    <>
      {(["wash", "panel"] as const).map((surface) => (
        <div key={surface} className={`stage ${surface}`}>
          <h3>{surface === "wash" ? "Page (wash in light, solid in dark)" : "Panel"}</h3>
          <div className="rollRow">
            <ThemeToggle theme={theme} onToggle={onToggle} />
            <RollingBalanceValue
              className="rollValue"
              value={shown}
              mode="fromValue"
              fromValue={previous}
            />
            <Button label={next} onClick={roll} />
          </div>
        </div>
      ))}
    </>
  )
}

function AddressStage() {
  return (
    <div className="stage wash">
      <div className="noticeStack">
        <div id="address-shielded" className="addressRow">
          <Address address={SHIELDED_ADDRESS} />
          <CopyButton value={SHIELDED_ADDRESS} label="Copy shielded address" copiedLabel="Shielded address copied" />
        </div>
        <div id="address-evm">
          <Address address={EVM_ADDRESS} />
        </div>
        <div id="address-hash">
          <Text as="span" variant="mono-sm" title={TX_HASH}>
            {formatHash(TX_HASH)}
          </Text>
        </div>
        <AddressGroups value={SHIELDED_ADDRESS} />
      </div>
    </div>
  )
}

function ListRowTile({ surface }: { surface: "wash" | "panel" }) {
  return (
    <Surface
      level="item"
      surface={surface}
      className="listRowTile"
      style={{ "--surface-nested-pad": "var(--primitives-spacing-3)" }}
      aria-hidden
    >
      <ChartBarIcon />
    </Surface>
  )
}

function ListRowValue({ chevron = false }: { chevron?: boolean }) {
  return (
    <span className="listRowTrailing">
      <Text as="span" variant="ui-body-sm">
        1,250.00
      </Text>
      {chevron ? <ChevronRightIcon /> : null}
    </span>
  )
}

function ListRowStage({ surface }: { surface: "wash" | "panel" }) {
  const hoverClass = surface === "wash" ? "listRowHoverWash" : "listRowHoverPanel"
  return (
    <div className={`stage ${surface}`}>
      <h3>{surface === "wash" ? "Wash" : "Panel"}</h3>
      <div className="listRowStack">
        <Text as="p" variant="ui-label-sm" tone="muted" className="surfaceCaption">
          Clickable · TokenBadge
        </Text>
        <ListRow
          surface={surface}
          leading={<TokenBadge />}
          title="USDC"
          subtitle="Shielded balance"
          trailing={<ListRowValue chevron />}
          onClick={() => undefined}
        />
        <Text as="p" variant="ui-label-sm" tone="muted" className="surfaceCaption">
          Plain · item tile
        </Text>
        <ListRow
          surface={surface}
          leading={<ListRowTile surface={surface} />}
          title="Received"
          subtitle="From a shielded address"
          trailing={<ListRowValue />}
        />
        <Text as="p" variant="ui-label-sm" tone="muted" className="surfaceCaption">
          Hover
        </Text>
        <ListRow
          surface={surface}
          className={hoverClass}
          leading={<TokenBadge />}
          title="Ethereum"
          subtitle="Send on this network"
          trailing={<ChevronRightIcon className="listRowChevron" />}
          onClick={() => undefined}
        />
      </div>
    </div>
  )
}

function DialogStage() {
  const [which, setWhich] = useState<"clear" | "reset" | "export" | null>(null)
  const [typed, setTyped] = useState("")
  const resetFieldRef = useRef<HTMLInputElement>(null)
  const { shaking, nudge, onShakeAnimationEnd } = useNudgeShake()
  const [exportMode, setExportMode] = useState<"file" | "hex">("file")
  const [passphrase, setPassphrase] = useState("")
  const [downloaded, setDownloaded] = useState(false)
  const [backupFile, setBackupFile] = useState<File | null>(null)
  const [verifyPassphrase, setVerifyPassphrase] = useState("")
  const [verified, setVerified] = useState(false)
  const [revealed, setRevealed] = useState(false)
  const passphraseHintId = useId()
  const passphraseRef = useRef<HTMLInputElement>(null)
  const verifyPassphraseRef = useRef<HTMLInputElement>(null)
  const backupFileRef = useRef<HTMLInputElement>(null)
  const exportShake = useNudgeShake()
  const verifyShake = useNudgeShake()
  const resetReady = typed.trim().toLowerCase() === "reset"
  const passphraseReady = passphrase.length >= 8
  const verifyReady = backupFile !== null && verifyPassphrase.length > 0
  const close = () => {
    setWhich(null)
    setExportMode("file")
    setPassphrase("")
    setDownloaded(false)
    setBackupFile(null)
    setVerifyPassphrase("")
    setVerified(false)
    setRevealed(false)
    if (backupFileRef.current) backupFileRef.current.value = ""
  }
  const downloadBackup = () => {
    const blob = new Blob([JSON.stringify({ kind: "armada-backup-preview" }, null, 2)], {
      type: "application/json",
    })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = "armada-backup.json"
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
    setDownloaded(true)
  }
  const focusExportSwitch = () => {
    window.requestAnimationFrame(() => {
      document.querySelector<HTMLButtonElement>(".exportSwitch")?.focus()
    })
  }

  return (
    <div className="stage wash">
      <div className="walletRow">
        <Button variant="secondary" label="Clear local history" onClick={() => setWhich("clear")} />
        <Button variant="secondary" label="Reset private wallet" onClick={() => setWhich("reset")} />
        <Button variant="secondary" label="Export recovery secret" onClick={() => setWhich("export")} />
      </div>
      <Dialog
        open={which === "clear"}
        onClose={close}
        title="Clear local history"
        footer={
          <FlowFooter
            primary={{ label: "Clear history", onClick: close }}
            secondary={{ label: "Cancel", onClick: close }}
          />
        }
      >
        <Text as="p" variant="ui-body-sm" tone="secondary">
          This deletes the locally-stored activity records on this device. Your wallet stays intact and your funds
          are unaffected. Past transactions that hit the chain will be re-scanned and reappear automatically;
          locally-only state (pending/failed records that never reached the chain) cannot be recovered.
        </Text>
      </Dialog>
      <Dialog
        open={which === "reset"}
        onClose={close}
        title="Reset private wallet"
        footer={
          <FlowFooter
            primary={{
              label: "Reset wallet",
              onClick: close,
              notReady: !resetReady,
              onNotReadyClick: () => {
                nudge()
                resetFieldRef.current?.focus()
              },
            }}
            secondary={{ label: "Cancel", onClick: close }}
          />
        }
      >
        <Text as="p" variant="ui-body-sm" tone="secondary">
          This deletes your wallet and key material from this device. You&apos;ll need to re-sign with your EVM wallet
          (or paste your recovery secret) afterwards. Anything not also preserved in an exported backup will be lost
          permanently.
        </Text>
        <div className={shaking ? incompleteCtaShakeClass : undefined} onAnimationEnd={onShakeAnimationEnd}>
          <TextField
            ref={resetFieldRef}
            size="lg"
            label="Type reset to confirm"
            value={typed}
            onChange={(event) => setTyped(event.target.value)}
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
          />
        </div>
      </Dialog>
      <Dialog
        open={which === "export"}
        onClose={close}
        title="Back up your wallet"
        footer={
          <div className="exportFooter">
            {exportMode === "hex" ? (
              revealed ? (
                <FlowFooter primary={{ label: "Done", onClick: close }} />
              ) : (
                <FlowFooter
                  primary={{ label: "Reveal secret", onClick: () => setRevealed(true) }}
                  secondary={{ label: "Cancel", onClick: close }}
                />
              )
            ) : downloaded ? (
              verified ? (
                <FlowFooter primary={{ label: "Done", onClick: close }} />
              ) : (
                <FlowFooter
                  primary={{
                    label: "Verify backup",
                    notReady: !verifyReady,
                    onNotReadyClick: () => {
                      if (!backupFile) {
                        backupFileRef.current?.focus()
                        return
                      }
                      verifyShake.nudge()
                      verifyPassphraseRef.current?.focus()
                    },
                    onClick: () => setVerified(true),
                  }}
                  secondary={{ label: "Skip", onClick: close }}
                />
              )
            ) : (
              <FlowFooter
                primary={{
                  label: "Download backup",
                  notReady: !passphraseReady,
                  onNotReadyClick: () => {
                    exportShake.nudge()
                    passphraseRef.current?.focus()
                  },
                  onClick: downloadBackup,
                }}
                secondary={{ label: "Cancel", onClick: close }}
              />
            )}
            {exportMode === "hex" ? (
              <Button
                variant="ghost"
                size="sm"
                className="exportSwitch"
                label="Back to backup file"
                onClick={() => {
                  setExportMode("file")
                  focusExportSwitch()
                }}
              />
            ) : !downloaded ? (
              <Button
                variant="ghost"
                size="sm"
                className="exportSwitch"
                label="Show the raw secret instead"
                onClick={() => {
                  setExportMode("hex")
                  focusExportSwitch()
                }}
              />
            ) : null}
          </div>
        }
      >
        {exportMode === "hex" ? (
          revealed ? (
            <div className="secretStack">
              <Surface
                level="subtle"
                className="secretSurface"
                style={{ "--surface-nested-pad": "var(--primitives-spacing-5)" }}
              >
                <CopyButton
                  className="secretCopy"
                  value={RECOVERY_SECRET}
                  label="Copy recovery secret"
                  copiedLabel="Recovery secret copied"
                />
                <AddressGroups value={RECOVERY_SECRET} />
              </Surface>
              <Text as="p" variant="ui-body-sm" tone="secondary">
                Anyone with this can spend your balance.
              </Text>
            </div>
          ) : (
            <Text as="p" variant="ui-body-sm" tone="secondary">
              The raw recovery secret is 64 hexadecimal characters. Anyone with this value can spend your private
              balance — never paste it into a website you don&apos;t fully trust.
            </Text>
          )
        ) : downloaded ? (
          <div className="exportPanel">
            <Text as="p" variant="ui-body-sm">
              Backup downloaded. Keep this file safe.
            </Text>
            <Text as="p" variant="ui-body-sm" tone="secondary">
              Confirm it restores: re-upload the file you just saved and enter the same passphrase. We decrypt it
              locally and check it matches your wallet.
            </Text>
            <label className="fileField">
              <Text as="span" variant="ui-label-sm" tone="secondary">
                Backup file
              </Text>
              <input
                ref={backupFileRef}
                type="file"
                accept="application/json,.json"
                onChange={(event) => {
                  setBackupFile(event.target.files?.[0] ?? null)
                  setVerified(false)
                }}
              />
            </label>
            <div
              className={verifyShake.shaking ? incompleteCtaShakeClass : undefined}
              onAnimationEnd={verifyShake.onShakeAnimationEnd}
            >
              <TextField
                ref={verifyPassphraseRef}
                size="lg"
                type="password"
                label="Passphrase"
                autoComplete="off"
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                value={verifyPassphrase}
                onChange={(event) => {
                  setVerifyPassphrase(event.target.value)
                  setVerified(false)
                }}
              />
            </div>
            {verified ? (
              <Text as="p" variant="ui-body-sm">
                Verified — this backup restores correctly.
              </Text>
            ) : null}
          </div>
        ) : (
          <>
            <Text as="p" variant="ui-body-sm">
              Download an encrypted backup. To restore your wallet you&apos;ll need the file and this passphrase.
            </Text>
            <div className="passphraseGroup">
              <div
                className={exportShake.shaking ? incompleteCtaShakeClass : undefined}
                onAnimationEnd={exportShake.onShakeAnimationEnd}
              >
                <TextField
                  ref={passphraseRef}
                  size="lg"
                  type="password"
                  label="Passphrase"
                  aria-describedby={passphraseHintId}
                  autoComplete="new-password"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  value={passphrase}
                  onChange={(event) => setPassphrase(event.target.value)}
                />
              </div>
              <Text id={passphraseHintId} as="p" variant="ui-label-sm" tone="secondary">
                At least 8 characters. Longer is stronger.
              </Text>
            </div>
          </>
        )}
      </Dialog>
    </div>
  )
}

function NoticeStage() {
  return (
    <div className="stage wash">
      <div className="noticeStack">
        <Text as="p" variant="ui-label-sm" tone="muted" className="surfaceCaption">
          Error · title
        </Text>
        <Notice
          tone="error"
          title="No relayer configured"
          body="This transaction can't be submitted right now."
        />
        <Text as="p" variant="ui-label-sm" tone="muted" className="surfaceCaption">
          Error
        </Text>
        <Notice
          tone="error"
          body="Couldn't find an available relayer, so this transaction can't be submitted right now — please try again in a moment."
        />
        <Text as="p" variant="ui-label-sm" tone="muted" className="surfaceCaption">
          Warning · title and action
        </Text>
        <Notice
          tone="warning"
          title="Too many small notes"
          body="Your balance is spread across more small notes than this transaction can use. Merge them first, then continue."
          action={<Button variant="secondary" size="sm" label="Merge notes" onClick={() => undefined} />}
        />
        <Text as="p" variant="ui-label-sm" tone="muted" className="surfaceCaption">
          Warning · title
        </Text>
        <Notice
          tone="warning"
          title="New recipient"
          body="You haven't sent to this address before. Check it carefully."
        />
        <Text as="p" variant="ui-label-sm" tone="muted" className="surfaceCaption">
          Warning · title
        </Text>
        <Notice
          tone="warning"
          title="Taking longer than usual"
          body="The network may be busy. You can close this tab — we'll keep checking."
        />
        <Text as="p" variant="ui-label-sm" tone="muted" className="surfaceCaption">
          Warning
        </Text>
        <Notice
          tone="warning"
          body="Not enough ETH in your wallet to pay network gas. Add funds on this chain, then try again."
        />
        <Text as="p" variant="ui-label-sm" tone="muted" className="surfaceCaption">
          Info · title
        </Text>
        <Notice
          tone="info"
          title="You cancelled in your wallet, so nothing was shielded."
          body="Confirm to try again."
        />
        <Text as="p" variant="ui-label-sm" tone="muted" className="surfaceCaption">
          Info · one line
        </Text>
        <div id="notice-oneline">
          <Notice tone="info" body="Looking for an available relayer…" />
        </div>
      </div>
    </div>
  )
}

export function Preview() {
  const [theme, setTheme] = useState<"dark" | "light">("dark")
  const [showTap, setShowTap] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const next = theme === "dark" ? "light" : "dark"

  return (
    <>
      <header className="bar">
        <h1>Button</h1>
        <button type="button" className="theme" aria-pressed={theme === "light"} onClick={() => setTheme(next)}>
          Use {next} theme
        </button>
      </header>
      <Matrix title="Page (wash in light, solid in dark)" id="sunrise-wash" tone="wash" />
      <Matrix title="Panel" id="panel" tone="panel" />
      <section className={showTap ? "iconButtons showTap" : "iconButtons"} aria-labelledby="icon-button">
        <div className="bar">
          <h2 id="icon-button">IconButton</h2>
          <label className="tapToggle">
            <input
              type="checkbox"
              checked={showTap}
              onChange={(event) => setShowTap(event.target.checked)}
            />
            Show tap areas
          </label>
        </div>
        <IconMatrix title="Page (wash in light, solid in dark)" id="icon-sunrise-wash" tone="wash" />
        <IconMatrix title="Panel" id="icon-panel" tone="panel" />
      </section>
      <section aria-labelledby="spinner">
        <div className="bar">
          <h2 id="spinner">Spinner</h2>
        </div>
        <SpinnerStage title="Page (wash in light, solid in dark)" id="spinner-page" tone="wash" />
        <SpinnerStage title="Panel" id="spinner-panel" tone="panel" />
      </section>
      <section aria-labelledby="text">
        <div className="bar">
          <h2 id="text">Text</h2>
        </div>
        <TextStage title="Page (wash in light, solid in dark)" id="text-page" tone="wash" />
        <TextStage title="Panel" id="text-panel" tone="panel" />
      </section>
      <section aria-labelledby="logo">
        <div className="bar">
          <h2 id="logo">ArmadaLogo</h2>
        </div>
        <LogoStage title="Page (wash in light, solid in dark)" id="logo-page" tone="wash" showPair />
        <LogoStage title="Panel" id="logo-panel" tone="panel" />
      </section>
      <section aria-labelledby="tooltip">
        <div className="bar">
          <h2 id="tooltip">Tooltip</h2>
        </div>
        <TooltipStage title="Page (wash in light, solid in dark)" id="tooltip-page" tone="wash" />
        <TooltipStage title="Panel" id="tooltip-panel" tone="panel" />
      </section>
      <section aria-labelledby="fields">
        <div className="bar">
          <h2 id="fields">TextField and TextArea</h2>
        </div>
        <FieldStage title="Page (wash in light, solid in dark)" id="field-page" tone="wash" />
        <FieldStage title="Panel" id="field-panel" tone="panel" />
      </section>
      <section aria-labelledby="amount">
        <div className="bar">
          <h2 id="amount">Amount</h2>
        </div>
        <AmountStage />
      </section>
      <section aria-labelledby="dashboard">
        <div className="bar">
          <h2 id="dashboard">Dashboard</h2>
        </div>
        <DashboardStage />
      </section>
      <section aria-labelledby="panels">
        <div className="bar">
          <h2 id="panels">Wallet</h2>
        </div>
        <PanelsStage />
      </section>
      <section aria-labelledby="network">
        <div className="bar">
          <h2 id="network">Network</h2>
        </div>
        <NetworkStage />
      </section>
      <section aria-labelledby="modal">
        <div className="bar">
          <h2 id="modal">Shield</h2>
        </div>
        <ModalStage />
      </section>
      <section aria-labelledby="flow-footer">
        <div className="bar">
          <h2 id="flow-footer">FlowFooter</h2>
        </div>
        <FlowFooterStage />
      </section>
      <section aria-labelledby="segments">
        <div className="bar">
          <h2 id="segments">SegmentedControl</h2>
        </div>
        <SegmentStage title="Page (wash in light, solid in dark)" id="segments-page" surface="wash" />
        <SegmentStage title="Panel" id="segments-panel" surface="panel" />
      </section>
      <section aria-labelledby="tags">
        <div className="bar">
          <h2 id="tags">Tag</h2>
        </div>
        <TagStage title="Page (wash in light, solid in dark)" id="tags-page" surface="wash" />
        <TagStage title="Panel" id="tags-panel" surface="panel" />
      </section>
      <section aria-labelledby="surfaces">
        <div className="bar">
          <h2 id="surfaces">Surface</h2>
        </div>
        <SurfaceStage title="Page (wash in light, solid in dark)" id="surfaces-page" surface="wash" />
        <SurfaceStage title="Panel" id="surfaces-panel" surface="panel" />
      </section>
      <section aria-labelledby="addresses">
        <div className="bar">
          <h2 id="addresses">Address</h2>
        </div>
        <AddressStage />
      </section>
      <section aria-labelledby="notices">
        <div className="bar">
          <h2 id="notices">Notice</h2>
        </div>
        <NoticeStage />
      </section>
      <section aria-labelledby="list-rows">
        <div className="bar">
          <h2 id="list-rows">ListRow</h2>
        </div>
        <ListRowStage surface="wash" />
        <ListRowStage surface="panel" />
      </section>
      <section aria-labelledby="dialogs">
        <div className="bar">
          <h2 id="dialogs">Dialog</h2>
        </div>
        <DialogStage />
      </section>
      <section aria-labelledby="motion">
        <div className="bar">
          <h2 id="motion">Theme and balance</h2>
        </div>
        <MotionStage theme={theme} onToggle={() => setTheme(next)} />
      </section>
    </>
  )
}
