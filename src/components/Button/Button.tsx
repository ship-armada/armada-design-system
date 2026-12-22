// A pill button for one action: hero, primary, secondary, ghost, link, or danger.
// Secondary follows the surface under it, wash or panel. Icons are optional on either side.
// Link is text with an underline: no fill, no icon. Danger replaces primary when the action cannot be undone.

import type { MouseEvent, ReactNode } from 'react'
import { useDelayedIndicator } from '../../hooks/useDelayedIndicator'
import { Spinner } from '../Spinner'
import { useSurfaceContext } from '../Surface/SurfaceContext'
import styles from './Button.module.css'

export type ButtonVariant = 'hero' | 'primary' | 'secondary' | 'ghost' | 'link' | 'danger'
export type ButtonSize = 'sm' | 'md' | 'lg'
export type ButtonSurface = 'wash' | 'panel'

export interface ButtonProps {
  variant?: ButtonVariant
  size?: ButtonSize
  /** Only secondary uses this. Wash is frost. Panel is the control tint. */
  surface?: ButtonSurface
  label: string
  leadingIcon?: ReactNode
  trailingIcon?: ReactNode
  /** Keeps the variant colours, shows a spinner, and blocks the click. */
  loading?: boolean
  /** Truly unavailable: native disabled and the grey look. */
  disabled?: boolean
  /** Full colour. The click calls onNotReadyClick instead of onClick. */
  notReady?: boolean
  onNotReadyClick?: () => void
  /** When set, renders a link with the same classes. */
  href?: string
  target?: string
  rel?: string
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  /** Layout only. */
  className?: string
}

export function Button({
  variant = 'primary',
  size = 'md',
  surface: surfaceProp,
  label,
  leadingIcon,
  trailingIcon,
  loading = false,
  disabled = false,
  notReady = false,
  onNotReadyClick,
  href,
  target,
  rel,
  onClick,
  type = 'button',
  className,
}: ButtonProps) {
  const inherited = useSurfaceContext()
  const surface = surfaceProp ?? inherited
  const isLink = variant === 'link'
  const showSpinner = useDelayedIndicator(loading) && !isLink
  const busy = loading || showSpinner
  const hasTrailing = !isLink && trailingIcon != null
  const replaceLabel = showSpinner && !hasTrailing
  const nudge = notReady && !disabled

  const cls = [
    styles.btn,
    styles[variant],
    styles[size],
    surface === 'panel' && styles.panel,
    !isLink && leadingIcon != null && styles.leading,
    hasTrailing && styles.trailing,
    busy && styles.loading,
    disabled && styles.disabled,
    nudge && !busy && styles.notReady,
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ')

  const handleClick = (event: MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    if (busy || disabled) {
      event.preventDefault()
      return
    }
    if (notReady) {
      event.preventDefault()
      onNotReadyClick?.()
      return
    }
    onClick?.()
  }

  const content = (
    <>
      {!isLink && leadingIcon != null ? (
        <span className={styles.icon} aria-hidden="true">
          {leadingIcon}
        </span>
      ) : null}
      <span className={styles.labelSlot}>
        <span className={replaceLabel ? styles.labelHidden : undefined}>{label}</span>
        {replaceLabel ? (
          <span className={`${styles.icon} ${styles.spinnerOverlay}`} aria-hidden="true">
            <Spinner size="sm" tone="current" />
          </span>
        ) : null}
      </span>
      {hasTrailing ? (
        <span className={styles.icon} aria-hidden="true">
          {showSpinner ? <Spinner size="sm" tone="current" /> : trailingIcon}
        </span>
      ) : null}
    </>
  )

  if (href !== undefined) {
    return (
      <a
        className={cls}
        href={disabled ? undefined : href}
        target={target}
        rel={rel}
        aria-label={showSpinner ? label : undefined}
        aria-disabled={disabled || nudge ? true : undefined}
        aria-busy={busy ? true : undefined}
        tabIndex={disabled ? -1 : undefined}
        onClick={handleClick}
      >
        {content}
      </a>
    )
  }

  return (
    <button
      type={type}
      className={cls}
      disabled={disabled}
      aria-label={showSpinner ? label : undefined}
      aria-disabled={nudge && !busy ? true : undefined}
      aria-busy={busy ? true : undefined}
      onClick={handleClick}
    >
      {content}
    </button>
  )
}
