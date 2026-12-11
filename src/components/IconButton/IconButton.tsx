// A round button for one action, shown as an icon.
// Secondary follows the surface under it, wash or panel.

import { forwardRef, type MouseEvent, type ReactNode } from 'react'
import styles from './IconButton.module.css'

export type IconButtonVariant = 'hero' | 'primary' | 'secondary' | 'ghost'
export type IconButtonSize = 'sm' | 'md' | 'lg'
export type IconButtonSurface = 'wash' | 'panel'

export interface IconButtonProps {
  variant?: IconButtonVariant
  size?: IconButtonSize
  /** Only secondary uses this. Wash is frost. Panel is the control tint. */
  surface?: IconButtonSurface
  icon: ReactNode
  'aria-label': string
  /** Keeps the variant colours, replaces the icon with a spinner, and blocks the click. */
  loading?: boolean
  /** Truly unavailable: native disabled and the grey look. */
  disabled?: boolean
  /** Full colour. The click calls onNotReadyClick instead of onClick. */
  notReady?: boolean
  onNotReadyClick?: () => void
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  /** Layout only. */
  className?: string
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  {
    variant = 'primary',
    size = 'md',
    surface = 'wash',
    icon,
    'aria-label': ariaLabel,
    loading = false,
    disabled = false,
    notReady = false,
    onNotReadyClick,
    onClick,
    type = 'button',
    className,
  },
  ref,
) {
  const nudge = notReady && !disabled

  const classNames = [
    styles.button,
    styles[variant],
    styles[size],
    surface === 'panel' && styles.panel,
    loading && styles.loading,
    disabled && styles.disabled,
    nudge && !loading && styles.notReady,
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ')

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (loading || disabled) {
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

  return (
    <button
      ref={ref}
      type={type}
      className={classNames}
      onClick={handleClick}
      disabled={disabled}
      aria-label={ariaLabel}
      aria-disabled={nudge ? true : undefined}
      aria-busy={loading ? true : undefined}
    >
      <span className={styles.icon} aria-hidden="true">
        {loading ? <span className={styles.spinner} /> : icon}
      </span>
    </button>
  )
})
