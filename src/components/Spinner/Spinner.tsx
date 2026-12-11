// A ring of ticks. Sweep marks something in progress. Static is the same ring, still.
// Small sits in an icon slot. Medium is the activity ring.

import { useMemo, type CSSProperties } from "react"
import styles from "./Spinner.module.css"

const TICKS = { sm: 12, md: 24 } as const

export type SpinnerSize = keyof typeof TICKS
export type SpinnerTone = "lavender" | "current"
export type SpinnerVariant = "sweep" | "static"

export interface SpinnerProps {
  size?: SpinnerSize
  tone?: SpinnerTone
  variant?: SpinnerVariant
}

export function Spinner({ size = "md", tone = "lavender", variant = "sweep" }: SpinnerProps) {
  const count = TICKS[size]
  const ticks = useMemo(() => Array.from({ length: count }, (_, index) => index), [count])

  const className = [styles.spinner, styles[size], styles[tone], variant === "static" ? styles.static : ""]
    .filter(Boolean)
    .join(" ")

  return (
    <span
      className={className}
      style={{ "--tick-count": count } as CSSProperties}
      aria-hidden="true"
    >
      <span className={styles.ring}>
        {ticks.map((index) => (
          <span key={index} className={styles.tick} style={{ "--i": index } as CSSProperties} />
        ))}
      </span>
    </span>
  )
}
