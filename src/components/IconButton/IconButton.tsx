// A round button for one action, shown as an icon, with an optional label under it.
// Secondary follows the surface under it, wash or panel.

import { forwardRef, type MouseEvent, type ReactNode } from 'react'
import { useDelayedIndicator } from '../../hooks/useDelayedIndicator'
import { Spinner } from '../Spinner'
import { useSurfaceContext } from '../Surface/SurfaceContext'
import styles from './IconButton.module.css'

export type IconButtonVariant = 'hero' | 'primary' | 'secondary' | 'ghost'
export type IconButtonSize = 'sm' | 'md' | 'lg'
export type IconButtonSurface = 'wash' | 'panel'

type IconButtonShared = {
  variant?: IconButtonVariant
  size?: IconButtonSize
  /** Only secondary uses this. Wash is frost. Panel is the control tint. */
  surface?: IconButtonSurface
  icon: ReactNode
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

type IconButtonWithLabel = IconButtonShared & {
  /** Visible name under the circle. The button's accessible name when aria-label is omitted. */
  label: string
  'aria-label'?: string
}

type IconButtonIconOnly = IconButtonShared & {
  label?: undefined
  'aria-label': string
}

export type IconButtonProps = IconButtonWithLabel | IconButtonIconOnly

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  {
    variant = 'primary',
    size = 'md',
    surface: surfaceProp,
    icon,
    label,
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
  const inherited = useSurfaceContext()
  const surface = surfaceProp ?? inherited
  const showSpinner = useDelayedIndicator(loading)
  const busy = loading || showSpinner
  const nudge = notReady && !disabled

  const classNames = [
    styles.button,
    styles[variant],
    styles[size],
    surface === 'panel' && styles.panel,
    busy && styles.loading,
    disabled && styles.disabled,
    nudge && !busy && styles.notReady,
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ')

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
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

  return (
    <button
      ref={ref}
      type={type}
      className={classNames}
      onClick={handleClick}
      disabled={disabled}
      aria-label={ariaLabel}
      aria-disabled={nudge && !busy ? true : undefined}
      aria-busy={busy ? true : undefined}
    >
      <span className={styles.circle}>
        <span className={styles.icon} aria-hidden="true">
          {showSpinner ? <Spinner size="sm" tone="current" /> : icon}
        </span>
      </span>
      {label !== undefined ? (
        <span className={`${styles.label} armada-text-ui-label-md`}>{label}</span>
      ) : null}
    </button>
  )
})
