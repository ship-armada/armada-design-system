// A single-line field. surface is wash or panel. valueFont is ui or mono.
// leading and trailing are decorative only (aria-hidden). Put interactive controls outside the field.
// label is optional and only on large. It floats when the field is focused or has a value.

import { forwardRef, useId, useState, type InputHTMLAttributes, type ReactNode } from 'react'
import { useSurfaceContext } from '../Surface/SurfaceContext'
import { Text } from '../Text'
import { ClearButton } from './ClearButton'
import styles from './TextField.module.css'

export type TextFieldSize = 'md' | 'lg'
export type TextFieldSurface = 'wash' | 'panel'
export type TextFieldValueFont = 'ui' | 'mono'

type TextFieldShared = Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'className'> & {
  /** Wash is frost-raised. Panel is the raised surface. */
  surface?: TextFieldSurface
  valueFont?: TextFieldValueFont
  /** Decorative. Hidden from assistive technology. */
  leading?: ReactNode
  /** Decorative. Hidden from assistive technology. */
  trailing?: ReactNode
  clearable?: boolean
  clearAriaLabel?: string
  onClear?: () => void
  /** Under the field, 8 apart. Linked with aria-describedby, after any error the screen already set. */
  hint?: ReactNode
  className?: string
}

export type TextFieldProps =
  | (TextFieldShared & {
      size?: TextFieldSize
      label?: undefined
    })
  | (TextFieldShared & {
      size: 'lg'
      /** Names the field. Floats while focused or filled. */
      label: string
    })

const SURFACE_CLASS: Record<TextFieldSurface, string> = {
  wash: styles.surfaceWash!,
  panel: styles.surfacePanel!,
}

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  {
    size = 'md',
    surface: surfaceProp,
    valueFont = 'ui',
    leading,
    trailing,
    clearable = false,
    clearAriaLabel = 'Clear',
    onClear,
    hint,
    className,
    id,
    type = 'text',
    value,
    defaultValue,
    label,
    onInput,
    disabled,
    'aria-label': ariaLabel,
    'aria-describedby': describedBy,
    ...inputProps
  },
  ref,
) {
  const inherited = useSurfaceContext()
  const surface = surfaceProp ?? inherited
  const generatedId = useId()
  const hintId = useId()
  const inputId = id ?? (label ? generatedId : undefined)
  const described = [describedBy, hint != null && hint !== '' ? hintId : undefined].filter(Boolean).join(' ') || undefined
  const hasValue = String(value ?? '').length > 0
  const [uncontrolledFilled, setUncontrolledFilled] = useState(
    () => String(defaultValue ?? '').length > 0,
  )
  const filled = value !== undefined ? hasValue : uncontrolledFilled

  const input = (
    <input
      {...inputProps}
      ref={ref}
      id={inputId}
      type={type}
      value={value}
      defaultValue={defaultValue}
      disabled={disabled}
      aria-label={label ? undefined : ariaLabel}
      aria-describedby={described}
      onInput={(event) => {
        if (value === undefined) setUncontrolledFilled(event.currentTarget.value.length > 0)
        onInput?.(event)
      }}
      className={[styles.input, valueFont === 'mono' ? styles.inputMono : styles.inputUi].join(' ')}
    />
  )

  return (
    <span className={[styles.root, className].filter(Boolean).join(' ')}>
    <span
      className={[
        styles.field,
        size === 'lg' ? styles.sizeLg : styles.sizeMd,
        SURFACE_CLASS[surface],
        label ? styles.labelled : '',
        label && filled ? styles.floating : '',
        (clearable && !disabled) || trailing ? styles.insetEnd : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {leading ? (
        <span className={styles.slot} aria-hidden>
          {leading}
        </span>
      ) : null}
      {label ? (
        <span className={styles.control}>
          {input}
          <label className={styles.label} htmlFor={inputId}>
            {label}
          </label>
        </span>
      ) : (
        input
      )}
      {clearable && !disabled ? (
        <ClearButton surface={surface} label={clearAriaLabel} hidden={!hasValue} onClear={onClear} />
      ) : null}
      {trailing ? (
        <span className={styles.slot} aria-hidden>
          {trailing}
        </span>
      ) : null}
    </span>
    {hint != null && hint !== '' ? (
      <Text id={hintId} as="p" variant="role-supporting" tone="secondary">
        {hint}
      </Text>
    ) : null}
    </span>
  )
})
