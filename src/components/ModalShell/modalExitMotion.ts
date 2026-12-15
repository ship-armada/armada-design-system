// ABOUTME: Exit timing for the modal. Content leaves, then the header, then the backdrop.
// ABOUTME: The numbers match the motion tokens. The timeout in the step switch reads the numbers.
import type { CSSProperties } from 'react'

/**
 * Open: header, then the body after the body duration.
 * Close: content, then header, then backdrop. The header stays until the content has started leaving.
 * Step change: wrap bodies in ModalStepSwitch. The outgoing step exits, then the next step mounts
 * with no enter delay. Do not remount with `key` alone — that skips the exit.
 */
export const MODAL_STEP_EXIT_MS = 220

/** Close order: content, header, backdrop. Matches the modal exit tokens. */
export const MODAL_CONTENT_EXIT_MS = 260
export const MODAL_HEADER_EXIT_MS = 260
export const MODAL_HEADER_EXIT_DELAY_MS = 180
export const MODAL_OVERLAY_EXIT_MS = 180
export const MODAL_OVERLAY_EXIT_DELAY_MS = MODAL_HEADER_EXIT_DELAY_MS + MODAL_HEADER_EXIT_MS

export const MODAL_EXIT_TOTAL_MS = MODAL_OVERLAY_EXIT_DELAY_MS + MODAL_OVERLAY_EXIT_MS

export const MODAL_EXIT_TIMING_VARS = {
  '--modal-content-exit-ms': 'var(--semantic-motion-duration-modal-exit)',
  '--modal-header-exit-ms': 'var(--semantic-motion-duration-modal-exit)',
  '--modal-header-exit-delay': 'var(--semantic-motion-duration-modal-exit-delay)',
  '--modal-overlay-exit-ms': 'var(--semantic-motion-duration-modal-exit-delay)',
  '--modal-overlay-exit-delay':
    'calc(var(--semantic-motion-duration-modal-exit-delay) + var(--semantic-motion-duration-modal-exit))',
  '--modal-exit-easing': 'var(--semantic-motion-ease-out)',
} as CSSProperties
