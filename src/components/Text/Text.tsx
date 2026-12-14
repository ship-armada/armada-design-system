// A line of text in one typography variant and one tone.
// variant is the type style. as is the element. tone is the colour. className is for layout only.

import type { ElementType, HTMLAttributes } from 'react'
import { typographyClassName, type TypographyVariant } from '../../generated/variants'
import styles from './Text.module.css'

export type { TypographyVariant }
export type TextTone = 'primary' | 'secondary' | 'muted'

export interface TextProps extends HTMLAttributes<HTMLElement> {
  variant: TypographyVariant
  as?: ElementType
  tone?: TextTone
}

export function Text({
  variant,
  as: Component = 'p',
  tone = 'primary',
  className,
  ...props
}: TextProps) {
  const cls = [typographyClassName(variant), styles.root, styles[tone], className].filter(Boolean).join(' ')
  return <Component className={cls} {...props} />
}
