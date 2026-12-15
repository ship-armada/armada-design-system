// ABOUTME: Portaled dialog for a flow: blurred backdrop, scroll lock, focus trap, Escape, and restored focus.
// ABOUTME: A nested dialog pauses the trap. Closing skips Escape and the trap.
import { useEffect, useRef, type ReactNode, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock'
import { useEscapeKey } from '../../hooks/useEscapeKey'
import { useFocusTrap } from '../../hooks/useFocusTrap'
import { useNestedDialogCount } from '../../hooks/nestedDialog'
import { useRestoreFocus } from '../../hooks/useRestoreFocus'
import styles from './FlowModalOverlay.module.css'

export interface FlowModalOverlayProps {
  /** Accessible name for the dialog. */
  label: string
  exiting?: boolean
  onClose: () => void
  initialFocusRef?: RefObject<HTMLElement | null>
  /** Skip the backdrop fade-in when one flow hands off to another. */
  skipEnter?: boolean
  children: ReactNode
}

export function FlowModalOverlay({
  label,
  exiting = false,
  onClose,
  initialFocusRef,
  skipEnter = false,
  children,
}: FlowModalOverlayProps) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const nestedDialogCount = useNestedDialogCount()
  const focusTrapActive = nestedDialogCount === 0

  useBodyScrollLock(true)
  useRestoreFocus(true)
  useEscapeKey(onClose, !exiting)
  useFocusTrap(dialogRef, focusTrapActive && !exiting)

  useEffect(() => {
    if (exiting || !focusTrapActive) return
    const target = initialFocusRef?.current ?? dialogRef.current
    target?.focus({ preventScroll: true })
  }, [exiting, focusTrapActive, initialFocusRef])

  const overlayClassName = [
    styles.overlay,
    skipEnter && styles.overlaySkipEnter,
    exiting && styles.overlayExiting,
  ]
    .filter(Boolean)
    .join(' ')

  return createPortal(
    <div className={overlayClassName}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        aria-hidden={nestedDialogCount > 0 ? true : undefined}
        className={styles.dialog}
        tabIndex={-1}
      >
        {children}
      </div>
    </div>,
    document.body,
  )
}
