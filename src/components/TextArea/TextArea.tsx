// A multiline field. surface is wash or panel.
// When the count is shown, it describes the field so the limit is announced.

import { useId, type ReactNode, type TextareaHTMLAttributes } from 'react'
import { useSurfaceContext } from '../Surface/SurfaceContext'
import { Text } from '../Text'
import styles from './TextArea.module.css'

export type TextAreaSurface = 'wash' | 'panel'

export interface TextAreaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'className'> {
  /** Wash is frost-raised. Panel is the raised surface. */
  surface?: TextAreaSurface
  showCount?: boolean
  /** Under the field, 8 apart. Linked with aria-describedby, after any error the screen already set. */
  hint?: ReactNode
  className?: string
}

export function TextArea({
  surface: surfaceProp,
  showCount = false,
  hint,
  className,
  id,
  maxLength,
  value,
  'aria-describedby': describedBy,
  ...textareaProps
}: TextAreaProps) {
  const inherited = useSurfaceContext()
  const surface = surfaceProp ?? inherited
  const generatedId = useId()
  const inputId = id ?? generatedId
  const countId = useId()
  const hintId = useId()
  const length = String(value ?? '').length
  const counted = showCount && maxLength != null
  const hasHint = hint != null && hint !== ''
  const description =
    [describedBy, hasHint ? hintId : undefined, counted ? countId : undefined].filter(Boolean).join(' ') ||
    undefined

  return (
    <div className={[styles.root, className].filter(Boolean).join(' ')}>
      <textarea
        {...textareaProps}
        id={inputId}
        value={value}
        maxLength={maxLength}
        aria-describedby={description}
        className={[styles.input, surface === 'panel' ? styles.surfacePanel : styles.surfaceWash].join(' ')}
      />
      {hasHint ? (
        <Text id={hintId} as="p" variant="role-supporting" tone="secondary">
          {hint}
        </Text>
      ) : null}
      {counted ? (
        <p id={countId} className={styles.count}>
          {length}/{maxLength}
        </p>
      ) : null}
    </div>
  )
}
