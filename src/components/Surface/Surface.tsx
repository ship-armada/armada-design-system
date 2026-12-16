// A surface at one of the four levels. className is for layout only.
// Hero and featured sit on the page. Inside an opaque panel, use subtle or item
// with surface="panel". Nesting decides the radius: a surface inside another
// reads the parent's radius and passes its own to its children. nestedPad is
// the padding between them, a spacing token name or a CSS length. The level
// decides the fill.

import type { CSSProperties, ElementType, HTMLAttributes } from 'react'
import { useSurfaceContext } from './SurfaceContext'
import styles from './Surface.module.css'

export type SurfaceLevel = 'hero' | 'featured' | 'subtle' | 'item'

/** A spacing token name (`spacing-3`) or a CSS length (`var(--primitives-spacing-3)`, `12px`). */
export type NestedPad = string

type SurfaceDom = {
  as?: ElementType
  className?: string
  href?: string
  target?: string
  rel?: string
  type?: 'button' | 'submit' | 'reset'
  nestedPad?: NestedPad
} & Omit<HTMLAttributes<HTMLElement>, 'className'>

function nestedPadCss(pad: string): string {
  const value = pad.trim()
  if (value.includes('(') || /^-?\d*\.?\d+(px|rem|em|%|vh|vw|ch|ex)$/.test(value)) return value
  if (value.startsWith('--')) return `var(${value})`
  if (value.startsWith('primitives-') || value.startsWith('semantic-')) return `var(--${value})`
  return `var(--primitives-${value})`
}

export type SurfaceProps =
  | (SurfaceDom & { level: 'hero' | 'featured'; surface?: 'wash' })
  | (SurfaceDom & { level: 'subtle' | 'item'; surface?: 'wash' | 'panel' })

export function Surface({
  level,
  surface: surfaceProp,
  as: Component = 'div',
  className,
  nestedPad,
  style,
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
  const padStyle: CSSProperties | undefined = nestedPad
    ? ({ ...style, '--surface-nested-pad': nestedPadCss(nestedPad) } as CSSProperties)
    : style
  return (
    <Component className={cls} style={padStyle} {...props}>
      <span className={styles.pass}>{children}</span>
    </Component>
  )
}
