// A small centred decision on top of the page or another surface.
// Confirm something, or handle a secret. Not a flow.
// dismissible false blocks Escape, the overlay, and the close control.
// The container takes focus and draws no ring.

import { useEffect, useId, useRef, useState, type AnimationEvent, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { XMarkIcon } from '@heroicons/react/24/outline'
import { MOTION_DURATION_MS } from '../../generated/motion'
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock'
import { useEscapeKey } from '../../hooks/useEscapeKey'
import { useFocusTrap } from '../../hooks/useFocusTrap'
import { useRegisterNestedDialog } from '../../hooks/nestedDialog'
import { useRestoreFocus } from '../../hooks/useRestoreFocus'
import { IconButton } from '../IconButton'
import { SurfaceProvider } from '../Surface/SurfaceContext'
import { Text } from '../Text'
import styles from './Dialog.module.css'

/** Close duration when motion is allowed. Matches the dialog exit token. */
export const DIALOG_EXIT_MS = MOTION_DURATION_MS['dialog-out']

/** 0 when the user prefers reduced motion, so the dialog unmounts without waiting. */
export function dialogExitMs() {
  if (typeof window === 'undefined') return DIALOG_EXIT_MS
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : DIALOG_EXIT_MS
}

interface DialogBaseProps {
  open: boolean
  onClose: () => void
  title: string
  dismissible?: boolean
  /** The next group: a field, a list, a choice. Absent when the dialog is only the intro group. */
  children?: ReactNode
  footer?: ReactNode
}

export type DialogProps = DialogBaseProps &
  (
    | {
        /** The one primary sentence. Role-body, between the title and the body. */
        intro?: undefined
        /** Explains the intro. Not allowed without an intro. */
        detail?: undefined
      }
    | {
        /** The one primary sentence. Role-body, between the title and the body. */
        intro: ReactNode
        /** The secondary line that explains the intro. Role-supporting, 8 below it. */
        detail?: ReactNode
      }
  )

export function Dialog({
  open,
  onClose,
  title,
  intro,
  detail,
  dismissible = true,
  children,
  footer,
}: DialogProps) {
  const titleId = useId()
  const dialogRef = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(open)
  const [exiting, setExiting] = useState(false)
  const [settled, setSettled] = useState(false)
  const isTop = useRegisterNestedDialog(open)

  useBodyScrollLock(open || exiting)
  useRestoreFocus(open)
  useEscapeKey(dismissible ? onClose : () => undefined, open && isTop)
  useFocusTrap(dialogRef, open && isTop)

  useEffect(() => {
    if (open) {
      setMounted(true)
      setExiting(false)
      setSettled(false)
      return
    }

    if (!mounted) return

    const exitMs = dialogExitMs()
    if (exitMs === 0) {
      setMounted(false)
      setExiting(false)
      setSettled(false)
      return
    }

    setExiting(true)
    const timer = window.setTimeout(() => {
      setMounted(false)
      setExiting(false)
      setSettled(false)
    }, exitMs)
    return () => window.clearTimeout(timer)
  }, [open, mounted])

  useEffect(() => {
    if (!open || !isTop) return
    dialogRef.current?.focus({ preventScroll: true })
  }, [open, isTop])

  const hasIntro = intro != null && intro !== ''
  const hasDetail = detail != null && detail !== ''
  if (hasDetail && !hasIntro) {
    console.warn('Dialog: detail explains the intro, so it needs an intro.')
  }

  if (!mounted) return null

  const stayStill = settled && !exiting

  const onEnterEnd = (event: AnimationEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return
    if (!exiting) setSettled(true)
  }

  return createPortal(
    <SurfaceProvider value="panel">
    <div
      className={[
        styles.overlay,
        exiting && styles.overlayExit,
        stayStill && styles.overlayStill,
      ]
        .filter(Boolean)
        .join(' ')}
      role="presentation"
      onClick={dismissible ? onClose : undefined}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={[styles.dialog, exiting && styles.dialogExit, stayStill && styles.dialogStill]
          .filter(Boolean)
          .join(' ')}
        tabIndex={-1}
        ref={dialogRef}
        onClick={(event) => event.stopPropagation()}
        onAnimationEnd={onEnterEnd}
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
          {hasIntro ? (
            <div className={styles.introGroup}>
              <Text as="p" variant="role-body">
                {intro}
              </Text>
              {hasDetail ? (
                <Text as="p" variant="role-supporting" tone="secondary">
                  {detail}
                </Text>
              ) : null}
            </div>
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
