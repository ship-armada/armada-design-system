import { useEffect, useState } from "react"
import {
  ArrowRightIcon,
  ArrowTopRightOnSquareIcon,
  ClipboardDocumentIcon,
  PaperAirplaneIcon,
  PlusIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/outline"
import { ArmadaLogo, Button, IconButton, Spinner, Text, Tooltip } from "../dist/react.js"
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
        <Button {...shared} label="Save" />
      </div>
      <div className="state">
        <span className="stateName">Leading icon</span>
        <Button {...shared} label="Save" leadingIcon={<PlusIcon />} />
      </div>
      <div className="state">
        <span className="stateName">Trailing icon</span>
        <Button {...shared} label="Open" trailingIcon={<ArrowRightIcon />} />
      </div>
      <div className="state">
        <span className="stateName">Loading</span>
        <Button {...shared} label="Save" loading />
      </div>
      <div className="state">
        <span className="stateName">Not ready</span>
        <Button {...shared} label="Add amount" notReady onNotReadyClick={() => undefined} />
      </div>
      <div className="state">
        <span className="stateName">Disabled</span>
        <Button {...shared} label="Save" disabled />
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
  const shared = { variant, surface, size, icon: <PlusIcon />, "aria-label": "Add" }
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
          <IconButton variant="secondary" size="md" surface="panel" icon={<ClipboardDocumentIcon />} label="Copy" />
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
            <Tooltip variant="centered" content="Copied to clipboard">
              <Button label="Copy" variant="secondary" surface={surface} />
            </Tooltip>
          </div>
          <div className="state">
            <span className="stateName">Centered open</span>
            <Tooltip variant="centered" content="Copied to clipboard" open>
              <Button label="Copy" variant="secondary" surface={surface} />
            </Tooltip>
          </div>
        </div>
        <div className="tooltipRow">
          <div className="state">
            <span className="stateName">Rich</span>
            <Tooltip
              variant="rich"
              title="Network fee"
              description="Paid to the relayer."
              bullets={["Included in the quote", "Same on both chains"]}
            >
              <Button label="Fee" variant="secondary" surface={surface} />
            </Tooltip>
          </div>
          <div className="state">
            <span className="stateName">Rich open</span>
            <Tooltip
              variant="rich"
              title="Network fee"
              description="Paid to the relayer."
              bullets={["Included in the quote", "Same on both chains"]}
              open
            >
              <Button label="Fee" variant="secondary" surface={surface} />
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
    </>
  )
}
