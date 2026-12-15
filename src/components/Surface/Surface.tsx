// A surface at one of the four levels. Padding stays on the content, so a nested
// radius can subtract it. className is for layout only.

import type { ElementType, HTMLAttributes } from 'react'
import styles from './Surface.module.css'

export type SurfaceLevel = 'hero' | 'featured' | 'subtle' | 'item'

export interface SurfaceProps extends HTMLAttributes<HTMLElement> {
  level: SurfaceLevel
  as?: ElementType
  className?: string
}

export function Surface({
  level,
  as: Component = 'div',
  className,
  ...props
}: SurfaceProps) {
  const cls = [styles.surface, styles[level], className].filter(Boolean).join(' ')
  return <Component className={cls} {...props} />
}

/** Set --surface-nested-pad to the padding between this and the parent surface. */
export const surfaceNestedClass = styles.nested
