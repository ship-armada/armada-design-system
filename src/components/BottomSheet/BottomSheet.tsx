// A sheet that slides up from the bottom, over a scrim.
// Escape, the scrim, and the close control dismiss it. The page does not scroll behind it.

import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { XMarkIcon } from '@heroicons/react/24/outline'
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock'
import { useEscapeKey } from '../../hooks/useEscapeKey'
import { useFocusTrap } from '../../hooks/useFocusTrap'
import { useNestedDialogCount } from '../../hooks/nestedDialog'
import { useRestoreFocus } from '../../hooks/useRestoreFocus'
import { IconButton } from '../IconButton'
import { SurfaceProvider } from '../Surface/SurfaceContext'
import { MOTION_DURATION_MS } from '../../generated/motion'
import styles from './BottomSheet.module.css'

/** Slide-out duration when motion is allowed. Matches the panel exit token. */
export const BOTTOM_SHEET_EXIT_MS = MOTION_DURATION_MS['panel-out']

/** 0 when the user prefers reduced motion, so the sheet unmounts without waiting. */
export function bottomSheetExitMs() {
  if (typeof window === 'undefined') return BOTTOM_SHEET_EXIT_MS
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : BOTTOM_SHEET_EXIT_MS
}

export interface BottomSheetProps {
  open: boolean
  onClose: () => void
  /** Fires when the sheet has unmounted. */
  onExited?: () => void
  title?: string
  ariaLabel?: string
  /** When a title is set, show the close control. Default true. */
  showClose?: boolean
  /** Layout only. */
  sheetClassName?: string
  /** Layout only. */
  headerClassName?: string
  /** Layout only. */
  bodyClassName?: string
  children: ReactNode
}

export function BottomSheet({
  open,
  onClose,
  onExited,
  title,
  ariaLabel,
  showClose = true,
  sheetClassName,
  headerClassName,
  bodyClassName,
  children,
}: BottomSheetProps) {
  const titleId = useId()
  const dialogRef = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(open)
  const [exiting, setExiting] = useState(false)
  const onExitedRef = useRef(onExited)
  onExitedRef.current = onExited
  const nestedDialogCount = useNestedDialogCount()
  const focusTrapActive = nestedDialogCount === 0

  useBodyScrollLock(open || exiting)
  useRestoreFocus(mounted)
  useEscapeKey(onClose, mounted && !exiting)
  useFocusTrap(dialogRef, mounted && focusTrapActive)

  useEffect(() => {
    if (open) {
      setMounted(true)
      setExiting(false)
      return
    }

    if (!mounted) return

    const exitMs = bottomSheetExitMs()
    if (exitMs === 0) {
      setMounted(false)
      setExiting(false)
      onExitedRef.current?.()
      return
    }

    setExiting(true)
    const timer = window.setTimeout(() => {
      setMounted(false)
      setExiting(false)
      onExitedRef.current?.()
    }, exitMs)
    return () => window.clearTimeout(timer)
  }, [open, mounted])

  useEffect(() => {
    if (!mounted || exiting || !open || !focusTrapActive) return
    dialogRef.current?.focus({ preventScroll: true })
  }, [mounted, exiting, open, focusTrapActive])

  if (!mounted) return null

  const sheetClassNameResolved = [styles.sheet, sheetClassName, exiting && styles.sheetExit]
    .filter(Boolean)
    .join(' ')

  return createPortal(
    <SurfaceProvider value="panel">
    <div
      className={[styles.scrim, exiting && styles.scrimExit].filter(Boolean).join(' ')}
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-label={title ? undefined : ariaLabel}
        aria-hidden={nestedDialogCount > 0 ? true : undefined}
        className={sheetClassNameResolved}
        tabIndex={-1}
        ref={dialogRef}
        onClick={(event) => event.stopPropagation()}
      >
        <div className={styles.handleRow} aria-hidden>
          <span className={styles.handle} />
        </div>

        {title ? (
          <div className={[styles.header, headerClassName].filter(Boolean).join(' ')}>
            <h2 id={titleId} className={`${styles.title} armada-text-role-title`}>
              {title}
            </h2>
            {showClose ? (
              <IconButton
                variant="ghost"
                size="sm"
                icon={<XMarkIcon strokeWidth={1.5} aria-hidden />}
                aria-label="Close"
                onClick={onClose}
              />
            ) : null}
          </div>
        ) : null}

        <div className={[styles.body, bodyClassName].filter(Boolean).join(' ')}>{children}</div>
      </div>
    </div>
    </SurfaceProvider>,
    document.body,
  )
}
