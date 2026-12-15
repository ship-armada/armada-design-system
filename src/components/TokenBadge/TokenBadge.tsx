// The USDC mark, clipped to a square. size is md (the progress card) or sm (the earn tile).

import TokenUSDC from '@web3icons/react/icons/tokens/TokenUSDC'
import styles from './TokenBadge.module.css'

export type TokenBadgeSize = 'sm' | 'md'

export interface TokenBadgeProps {
  size?: TokenBadgeSize
  className?: string
}

export function TokenBadge({ size = 'md', className }: TokenBadgeProps) {
  const classNames = [styles.badge, size === 'sm' ? styles.sm : styles.md, className]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={classNames} aria-hidden>
      <TokenUSDC variant="branded" className={styles.icon} />
    </div>
  )
}
