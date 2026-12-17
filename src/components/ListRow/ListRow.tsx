// A row on a subtle surface. Clickable only when onClick or href is set.
// className is for layout only. Settings label and value rows are not this.

import type { CSSProperties, MouseEvent, ReactNode } from 'react'
import { ChevronRightIcon } from '@heroicons/react/24/outline'
import { Surface, type NestedPad } from '../Surface'
import { useSurfaceContext } from '../Surface/SurfaceContext'
import styles from './ListRow.module.css'

export interface ListRowProps {
  leading?: ReactNode
  title: ReactNode
  subtitle?: ReactNode
  trailing?: ReactNode
  /** Shown after the trailing value when the row is a control. A plain row never shows one. */
  chevron?: boolean
  surface?: 'wash' | 'panel'
  onClick?: (event: MouseEvent<HTMLElement>) => void
  href?: string
  id?: string
  /** Spacing token name or CSS length. Sets the nested radius pad. */
  nestedPad?: NestedPad
  style?: CSSProperties
  'aria-label'?: string
  className?: string
}

export function ListRow({
  leading,
  title,
  subtitle,
  trailing,
  chevron = true,
  surface: surfaceProp,
  onClick,
  href,
  id,
  nestedPad,
  style,
  'aria-label': ariaLabel,
  className,
}: ListRowProps) {
  const inherited = useSurfaceContext()
  const surface = surfaceProp ?? inherited
  const clickable = href != null || onClick != null
  const showChevron = clickable && chevron
  const cls = [styles.row, clickable && styles.interactive, styles[surface], className].filter(Boolean).join(' ')

  return (
    <Surface
      as={href != null ? 'a' : clickable ? 'button' : 'div'}
      level="subtle"
      surface={surface}
      id={id}
      nestedPad={nestedPad}
      style={style}
      className={cls}
      href={href}
      aria-label={ariaLabel}
      type={href == null && clickable ? 'button' : undefined}
      onClick={onClick}
    >
      {leading}
      <span className={styles.copy}>
        <span className={`${styles.title} armada-text-role-row-title`}>{title}</span>
        {subtitle != null ? <span className={`${styles.subtitle} armada-text-role-meta`}>{subtitle}</span> : null}
      </span>
      {trailing != null || showChevron ? (
        <span className={styles.end}>
          {trailing != null ? <span className={styles.trailing}>{trailing}</span> : null}
          {showChevron ? <ChevronRightIcon className={styles.chevron} strokeWidth={1.5} aria-hidden /> : null}
        </span>
      ) : null}
    </Surface>
  )
}
