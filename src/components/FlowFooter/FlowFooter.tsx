// ABOUTME: A footer pair. Secondary sits on the left, primary on the right.
// ABOUTME: Stack is for a long label: primary on top, secondary below, both full width.
import type { ReactNode } from 'react'
import { Button, type ButtonVariant } from '../Button'
import styles from './FlowFooter.module.css'

export interface FlowAction {
  label: string
  onClick?: () => void
  disabled?: boolean
  /** Spinner, full colour, and the click is blocked. */
  loading?: boolean
  /** Full colour. The click calls onNotReadyClick instead of onClick. */
  notReady?: boolean
  onNotReadyClick?: () => void
  /** Override. Secondary defaults to secondary. Ghost only when a screen sets it. */
  variant?: ButtonVariant
  /** Optional icon after the label. None unless the screen passes one. */
  trailingIcon?: ReactNode
  type?: 'button' | 'submit' | 'reset'
}

export interface FlowFooterProps {
  primary: FlowAction
  secondary?: FlowAction
  /** Layout only. */
  className?: string
  /** Row: two equal buttons, secondary left, primary right. Stack: primary on top, secondary below. */
  layout?: 'row' | 'stack'
}

function FooterButton({ action, fallback }: { action: FlowAction; fallback: ButtonVariant }) {
  return (
    <Button
      variant={action.variant ?? fallback}
      size="md"
      label={action.label}
      trailingIcon={action.trailingIcon}
      disabled={action.disabled}
      loading={action.loading}
      notReady={action.notReady}
      onNotReadyClick={action.onNotReadyClick}
      onClick={action.onClick}
      type={action.type ?? 'button'}
    />
  )
}

export function FlowFooter({ primary, secondary, className, layout = 'row' }: FlowFooterProps) {
  const cls = [styles.root, layout === 'stack' && styles.rootStack, className].filter(Boolean).join(' ')

  if (layout === 'stack') {
    return (
      <footer className={cls}>
        <FooterButton action={primary} fallback="primary" />
        {secondary ? <FooterButton action={secondary} fallback="secondary" /> : null}
      </footer>
    )
  }

  return (
    <footer className={cls}>
      {secondary ? (
        <div className={styles.slot}>
          <FooterButton action={secondary} fallback="secondary" />
        </div>
      ) : null}
      <div className={styles.slot}>
        <FooterButton action={primary} fallback="primary" />
      </div>
    </footer>
  )
}
