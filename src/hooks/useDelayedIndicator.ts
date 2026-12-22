// Shows a loading indicator only after feedback-delay, then holds it for feedback-min.
// Fast work never flashes a spinner. The delay and the hold still apply under reduced motion.

import { useEffect, useRef, useState } from 'react'
import { MOTION_FEEDBACK_MS } from '../generated/motion'

const DELAY_MS = MOTION_FEEDBACK_MS.delay
const MIN_MS = MOTION_FEEDBACK_MS.min

/** True when the spinner should show for this loading flag. */
export function useDelayedIndicator(loading: boolean): boolean {
  const [visible, setVisible] = useState(false)
  const visibleRef = useRef(false)
  const shownAtRef = useRef<number | null>(null)
  const delayTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  visibleRef.current = visible

  useEffect(() => {
    const clearTimers = () => {
      if (delayTimerRef.current != null) {
        clearTimeout(delayTimerRef.current)
        delayTimerRef.current = null
      }
      if (hideTimerRef.current != null) {
        clearTimeout(hideTimerRef.current)
        hideTimerRef.current = null
      }
    }

    clearTimers()

    if (loading) {
      if (visibleRef.current) return
      delayTimerRef.current = setTimeout(() => {
        delayTimerRef.current = null
        shownAtRef.current = Date.now()
        setVisible(true)
      }, DELAY_MS)
      return clearTimers
    }

    if (!visibleRef.current) {
      shownAtRef.current = null
      return
    }

    const shownAt = shownAtRef.current ?? Date.now()
    const remaining = Math.max(0, MIN_MS - (Date.now() - shownAt))
    if (remaining === 0) {
      shownAtRef.current = null
      setVisible(false)
      return
    }

    hideTimerRef.current = setTimeout(() => {
      hideTimerRef.current = null
      shownAtRef.current = null
      setVisible(false)
    }, remaining)
    return clearTimers
  }, [loading])

  useEffect(() => {
    return () => {
      if (delayTimerRef.current != null) clearTimeout(delayTimerRef.current)
      if (hideTimerRef.current != null) clearTimeout(hideTimerRef.current)
    }
  }, [])

  return visible
}
