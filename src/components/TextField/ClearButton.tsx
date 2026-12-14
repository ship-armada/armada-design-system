// Clears a field without moving focus out of it.
// Rest is transparent. Hover follows the field surface, and only on a fine pointer.

import type { ButtonHTMLAttributes, MouseEvent } from 'react'
import { XMarkIcon } from '@heroicons/react/24/outline'
import styles from './ClearButton.module.css'

export type ClearButtonSurface = 'wash' | 'panel'

export interface ClearButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'type'> {
  /** Wash hovers with frost. Panel hovers with the surface hover fill. */
  surface?: ClearButtonSurface
  /** Accessible name. */
  label?: string
  /** Empty field: hidden and removed from the tab order. */
  hidden?: boolean
  onClear?: () => void
}

export function ClearButton({
  surface = 'wash',
  label = 'Clear',
  hidden = false,
  onClear,
  onMouseDown,
  onClick,
  className,
  disabled,
  ...props
}: ClearButtonProps) {
  return (
    <button
      {...props}
      type="button"
      className={[
        styles.clear,
        surface === 'panel' ? styles.panel : styles.wash,
        hidden ? styles.hidden : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      aria-label={label}
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : 0}
      disabled={hidden || disabled}
      onMouseDown={(event: MouseEvent<HTMLButtonElement>) => {
        event.preventDefault()
        onMouseDown?.(event)
      }}
      onClick={(event) => {
        onClear?.()
        onClick?.(event)
      }}
    >
      <XMarkIcon className={styles.icon} strokeWidth={2} aria-hidden />
    </button>
  )
}
