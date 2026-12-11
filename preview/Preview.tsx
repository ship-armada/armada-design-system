import { useEffect, useState } from "react"
import { ArrowRightIcon, PlusIcon } from "@heroicons/react/24/outline"
import { Button } from "../dist/react.js"
import type { ButtonSize, ButtonSurface, ButtonVariant } from "../dist/react.js"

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

export function Preview() {
  const [theme, setTheme] = useState<"dark" | "light">("dark")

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
      <Matrix title="Sunrise wash" id="sunrise-wash" tone="wash" />
      <Matrix title="Panel" id="panel" tone="panel" />
    </>
  )
}
