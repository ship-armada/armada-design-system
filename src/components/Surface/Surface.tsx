// A surface at one of the four levels. className is for layout only.
// Hero and featured sit on the page. Inside an opaque panel, use subtle or item
// with surface="panel". Nesting decides the radius: a surface inside another
// reads the parent's radius and passes its own to its children. Set
// --surface-nested-pad to the padding between them. The level decides the fill.

import type { ElementType, HTMLAttributes } from 'react'
import { useSurfaceContext } from './SurfaceContext'
import styles from './Surface.module.css'

export type SurfaceLevel = 'hero' | 'featured' | 'subtle' | 'item'

type SurfaceDom = {
  as?: ElementType
  className?: string
  href?: string
  target?: string
  rel?: string
  type?: 'button' | 'submit' | 'reset'
} & Omit<HTMLAttributes<HTMLElement>, 'className'>

export type SurfaceProps =
  | (SurfaceDom & { level: 'hero' | 'featured'; surface?: 'wash' })
  | (SurfaceDom & { level: 'subtle' | 'item'; surface?: 'wash' | 'panel' })

export function Surface({
  level,
  surface: surfaceProp,
  as: Component = 'div',
  className,
  children,
  ...props
}: SurfaceProps) {
  const inherited = useSurfaceContext()
  const surface = surfaceProp ?? (level === 'subtle' || level === 'item' ? inherited : 'wash')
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
  return (
    <Component className={cls} {...props}>
      <span className={styles.pass}>{children}</span>
    </Component>
  )
}
