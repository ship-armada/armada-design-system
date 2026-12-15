// A panel that slides in from the right, over a scrim.
// Escape, the scrim, and the close control dismiss it. The page does not scroll behind it.

import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { XMarkIcon } from '@heroicons/react/24/outline'
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock'
import { useEscapeKey } from '../../hooks/useEscapeKey'
import { IconButton } from '../IconButton'
import styles from './SidePanel.module.css'

/** Slide-out duration when motion is allowed. Matches the panel exit token. */
export const SIDE_PANEL_EXIT_MS = 240

/** 0 when the user prefers reduced motion, so the panel unmounts without waiting. */
export function sidePanelExitMs() {
  if (typeof window === 'undefined') return SIDE_PANEL_EXIT_MS
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : SIDE_PANEL_EXIT_MS
}

export interface SidePanelProps {
  open: boolean
  onClose: () => void
  title?: string
  ariaLabel?: string
  /** Layout only. */
  panelClassName?: string
  /** Layout only. */
  headerClassName?: string
  /** Layout only. */
  bodyClassName?: string
  children: ReactNode
}

export function SidePanel({
  open,
  onClose,
  title,
  ariaLabel,
  panelClassName,
  headerClassName,
  bodyClassName,
  children,
}: SidePanelProps) {
  const titleId = useId()
  const dialogRef = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(open)
  const [exiting, setExiting] = useState(false)

  useBodyScrollLock(open || exiting)
  useEscapeKey(onClose, mounted && !exiting)

  useEffect(() => {
    if (open) {
      setMounted(true)
      setExiting(false)
      return
    }

    if (!mounted) return

    const exitMs = sidePanelExitMs()
    if (exitMs === 0) {
      setMounted(false)
      setExiting(false)
      return
    }

    setExiting(true)
    const timer = window.setTimeout(() => {
      setMounted(false)
      setExiting(false)
    }, exitMs)
    return () => window.clearTimeout(timer)
  }, [open, mounted])

  useEffect(() => {
    if (!mounted || exiting || !open) return
    dialogRef.current?.focus()
  }, [mounted, exiting, open])

  if (!mounted) return null

  const panelClassNameResolved = [styles.panel, panelClassName, exiting && styles.panelExit]
    .filter(Boolean)
    .join(' ')

  return createPortal(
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
        className={panelClassNameResolved}
        tabIndex={-1}
        ref={dialogRef}
        onClick={(event) => event.stopPropagation()}
      >
        {title ? (
          <div className={[styles.header, headerClassName].filter(Boolean).join(' ')}>
            <h2 id={titleId} className={styles.title}>
              {title}
            </h2>
            <IconButton
              variant="ghost"
              size="sm"
              icon={<XMarkIcon strokeWidth={1.5} aria-hidden />}
              aria-label="Close"
              onClick={onClose}
            />
          </div>
        ) : null}

        <div className={[styles.body, bodyClassName].filter(Boolean).join(' ')}>{children}</div>
      </div>
    </div>,
    document.body,
  )
}
