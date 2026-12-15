// A row on a subtle surface. Clickable only when onClick or href is set.
// className is for layout only. Settings label and value rows are not this.

import type { CSSProperties, MouseEvent, ReactNode } from 'react'
import { Surface } from '../Surface'
import { useSurfaceContext } from '../Surface/SurfaceContext'
import styles from './ListRow.module.css'

export interface ListRowProps {
  leading?: ReactNode
  title: ReactNode
  subtitle?: ReactNode
  trailing?: ReactNode
  surface?: 'wash' | 'panel'
  onClick?: (event: MouseEvent<HTMLElement>) => void
  href?: string
  id?: string
  style?: CSSProperties
  'aria-label'?: string
  className?: string
}

export function ListRow({
  leading,
  title,
  subtitle,
  trailing,
  surface: surfaceProp,
  onClick,
  href,
  id,
  style,
  'aria-label': ariaLabel,
  className,
}: ListRowProps) {
  const inherited = useSurfaceContext()
  const surface = surfaceProp ?? inherited
  const clickable = href != null || onClick != null
  const cls = [styles.row, clickable && styles.interactive, styles[surface], className].filter(Boolean).join(' ')

  return (
    <Surface
      as={href != null ? 'a' : clickable ? 'button' : 'div'}
      level="subtle"
      surface={surface}
      id={id}
      style={style}
      className={cls}
      href={href}
      aria-label={ariaLabel}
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
