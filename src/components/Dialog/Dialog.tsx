// A small centred decision on top of the page or another surface.
// Confirm something, or handle a secret. Not a flow.
// dismissible false blocks Escape, the overlay, and the close control.
// The container takes focus and draws no ring.

import { useEffect, useId, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { XMarkIcon } from '@heroicons/react/24/outline'
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock'
import { useEscapeKey } from '../../hooks/useEscapeKey'
import { useFocusTrap } from '../../hooks/useFocusTrap'
import { useRegisterNestedDialog } from '../../hooks/nestedDialog'
import { useRestoreFocus } from '../../hooks/useRestoreFocus'
import { IconButton } from '../IconButton'
import { SurfaceProvider } from '../Surface/SurfaceContext'
import { Text } from '../Text'
import styles from './Dialog.module.css'

export interface DialogProps {
  open: boolean
  onClose: () => void
  title: string
  /** The one primary sentence. Role-body, between the title and the body. */
  intro?: ReactNode
  dismissible?: boolean
  children: ReactNode
  footer?: ReactNode
}

export function Dialog({
  open,
  onClose,
  title,
  intro,
  dismissible = true,
  children,
  footer,
}: DialogProps) {
  const titleId = useId()
  const dialogRef = useRef<HTMLDivElement>(null)
  const isTop = useRegisterNestedDialog(open)

  useBodyScrollLock(open)
  useRestoreFocus(open)
  useEscapeKey(dismissible ? onClose : () => undefined, open && isTop)
  useFocusTrap(dialogRef, open && isTop)

  useEffect(() => {
    if (!open || !isTop) return
    dialogRef.current?.focus({ preventScroll: true })
  }, [open, isTop])

  if (!open) return null

  return createPortal(
    <SurfaceProvider value="panel">
    <div
      className={styles.overlay}
      role="presentation"
      onClick={dismissible ? onClose : undefined}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={styles.dialog}
        tabIndex={-1}
        ref={dialogRef}
        onClick={(event) => event.stopPropagation()}
      >
        <div className={styles.header}>
          <h2 id={titleId} className={`${styles.title} armada-text-role-title`}>
            {title}
          </h2>
          {dismissible ? (
            <IconButton
              variant="ghost"
              size="sm"
              icon={<XMarkIcon strokeWidth={1.5} aria-hidden />}
              aria-label="Close"
              onClick={onClose}
            />
          ) : null}
        </div>
        <div className={styles.body}>
          {intro != null && intro !== '' ? (
            <Text as="p" variant="role-body">
              {intro}
            </Text>
          ) : null}
          {children}
        </div>
        {footer != null ? <div className={styles.footer}>{footer}</div> : null}
      </div>
    </div>
    </SurfaceProvider>,
    document.body,
  )
}
