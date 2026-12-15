// The wallet pill. Visual only: the app owns the wallet and passes the label.
// An address label is already shortened by the package address rule.
// loading is the transient state (hydration). disabled is the grey, unavailable state.

import type { ReactNode } from 'react'
import { Spinner } from '../Spinner'
import styles from './WalletButton.module.css'

export interface WalletButtonProps {
  label: string
  icon?: ReactNode
  onClick?: () => void
  ariaLabel?: string
  disabled?: boolean
  loading?: boolean
  className?: string
}

export function WalletButton({
  label,
  icon,
  onClick,
  ariaLabel = 'Wallet',
  disabled = false,
  loading = false,
  className,
}: WalletButtonProps) {
  return (
    <button
      type="button"
      className={[styles.btn, loading && styles.loading, className].filter(Boolean).join(' ')}
      onClick={onClick}
      aria-label={ariaLabel}
      aria-busy={loading ? true : undefined}
      disabled={disabled}
    >
      <span className={styles.icon} aria-hidden="true">
        {loading ? <Spinner size="sm" tone="current" /> : icon}
      </span>
      <span className={styles.text}>{label}</span>
    </button>
  )
}
