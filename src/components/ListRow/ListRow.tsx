// A row on a subtle surface. Clickable only when onClick or href is set.
// className is for layout only. Settings label and value rows are not this.

import type { MouseEvent, ReactNode } from 'react'
import { Surface } from '../Surface'
import styles from './ListRow.module.css'

export interface ListRowProps {
  leading?: ReactNode
  title: ReactNode
  subtitle?: ReactNode
  trailing?: ReactNode
  surface?: 'wash' | 'panel'
  onClick?: (event: MouseEvent<HTMLElement>) => void
  href?: string
  className?: string
}

export function ListRow({
  leading,
  title,
  subtitle,
  trailing,
  surface = 'wash',
  onClick,
  href,
  className,
}: ListRowProps) {
  const clickable = href != null || onClick != null
  const cls = [styles.row, clickable && styles.interactive, styles[surface], className].filter(Boolean).join(' ')

  return (
    <Surface
      as={href != null ? 'a' : clickable ? 'button' : 'div'}
      level="subtle"
      surface={surface}
      className={cls}
      href={href}
      type={href == null && clickable ? 'button' : undefined}
      onClick={onClick}
    >
      {leading}
      <span className={styles.copy}>
        <span className={styles.title}>{title}</span>
        {subtitle != null ? <span className={styles.subtitle}>{subtitle}</span> : null}
      </span>
      {trailing != null ? <span className={styles.trailing}>{trailing}</span> : null}
    </Surface>
  )
}
