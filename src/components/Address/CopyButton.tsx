// Copies a value and swaps to a check for a moment. The names are overridable.

import { useEffect, useRef, useState } from 'react'
import { CheckIcon, DocumentDuplicateIcon } from '@heroicons/react/24/outline'
import styles from './CopyButton.module.css'

const COPIED_MS = 2000

export interface CopyButtonProps {
  value: string
  label?: string
  copiedLabel?: string
  className?: string
}

export function CopyButton({ value, label = 'Copy', copiedLabel = 'Copied', className }: CopyButtonProps) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current)
    }
  }, [])

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(value)
    } catch {
      return
    }
    setCopied(true)
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), COPIED_MS)
  }

  const cls = [styles.copy, copied && styles.copied, className].filter(Boolean).join(' ')
  return (
    <button type="button" className={cls} aria-label={copied ? copiedLabel : label} onClick={() => void onCopy()}>
      <span className={styles.slot}>
        <DocumentDuplicateIcon className={`${styles.icon} ${styles.copyIcon}`} strokeWidth={1.75} aria-hidden />
        <CheckIcon className={`${styles.icon} ${styles.checkIcon}`} strokeWidth={1.75} aria-hidden />
      </span>
    </button>
  )
}
