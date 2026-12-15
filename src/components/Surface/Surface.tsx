// A surface at one of the four levels. className is for layout only.
// Hero and featured sit on the page. Inside an opaque panel, use subtle or item
// with surface="panel". An item's radius is the parent's minus --surface-nested-pad,
// never below the floor. Set that pad on the item.

import type { ElementType, HTMLAttributes } from 'react'
import styles from './Surface.module.css'

export type SurfaceLevel = 'hero' | 'featured' | 'subtle' | 'item'

type SurfaceDom = {
  as?: ElementType
  className?: string
} & Omit<HTMLAttributes<HTMLElement>, 'className'>

export type SurfaceProps =
  | (SurfaceDom & { level: 'hero' | 'featured'; surface?: 'wash' })
  | (SurfaceDom & { level: 'subtle' | 'item'; surface?: 'wash' | 'panel' })

export function Surface({
  level,
  surface = 'wash',
  as: Component = 'div',
  className,
  ...props
}: SurfaceProps) {
  const onPanel = surface === 'panel'
  const cls = [
    styles.surface,
    styles[level],
    onPanel && level === 'subtle' && styles.subtlePanel,
    onPanel && level === 'item' && styles.itemPanel,
    className,
  ]
    .filter(Boolean)
    .join(' ')
  return <Component className={cls} {...props} />
}
