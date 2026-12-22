// A pill button for one action: hero, primary, secondary, ghost, link, or danger.
// Secondary follows the surface under it, wash or panel. Icons are optional on either side.
// Link is text with an underline: no fill, no icon. Danger replaces primary when the action cannot be undone.

import { useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react'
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
  const showSpinner = useDelayedIndicator(loading)
  const busy = loading || showSpinner
  const showTrailing = showSpinner || (!isLink && trailingIcon != null)
  const nudge = notReady && !disabled
  const nodeRef = useRef<HTMLButtonElement | HTMLAnchorElement | null>(null)
  const [lockedWidth, setLockedWidth] = useState<number | null>(null)

  useLayoutEffect(() => {
    const node = nodeRef.current
    if (!node) return
    if (busy) {
      setLockedWidth((current) => current ?? node.getBoundingClientRect().width)
      return
    }
    setLockedWidth(null)
  }, [busy])

  const cls = [
    styles.btn,
    styles[variant],
    styles[size],
    surface === 'panel' && styles.panel,
    !isLink && leadingIcon != null && styles.leading,
    showTrailing && styles.trailing,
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
      <span>{label}</span>
      {showTrailing ? (
        <span className={styles.icon} aria-hidden="true">
          {showSpinner ? <Spinner size="sm" tone="current" /> : trailingIcon}
        </span>
      ) : null}
    </>
  )

  const lockStyle: CSSProperties | undefined =
    lockedWidth != null ? { width: lockedWidth } : undefined

  if (href !== undefined) {
    return (
      <a
        ref={(node) => {
          nodeRef.current = node
        }}
        className={cls}
        style={lockStyle}
        href={disabled ? undefined : href}
        target={target}
        rel={rel}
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
      ref={(node) => {
        nodeRef.current = node
      }}
      type={type}
      className={cls}
      style={lockStyle}
      disabled={disabled}
      aria-disabled={nudge && !busy ? true : undefined}
      aria-busy={busy ? true : undefined}
      onClick={handleClick}
    >
      {content}
    </button>
  )
}
