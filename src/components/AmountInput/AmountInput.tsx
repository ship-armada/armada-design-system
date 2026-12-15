// A large amount. Digits and one decimal point. The caret is drawn; the native one stays hidden.
// The screen renders any error message. This field only marks it invalid and points at that description.

import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type AnimationEvent,
  type CSSProperties,
  type Ref,
} from 'react'
import {
  formatAmountInputDisplay,
  hasActiveAmount,
  sanitizeAmountEdit,
} from '../../utils/amountInput'
import { useAmountEntryMode, type AmountEntryMode } from '../../hooks/useAmountEntryMode'
import nudgeStyles from '../../styles/incompleteCtaNudge.module.css'
import styles from './AmountInput.module.css'

export type AmountInputMode = 'auto' | AmountEntryMode

export interface AmountInputProps {
  value: string
  onChange: (value: string) => void
  /** Accessible name. Required, because the big numeral is decorative. */
  'aria-label': string
  /** When set, the field is invalid and described by this text. The screen draws the message. */
  error?: string
  /** auto follows the phone layout, with ?keypad=1 or ?keypad=0 overriding it. */
  mode?: AmountInputMode
  /** Focus on the next tick after mount, in input mode only. */
  focusOnOpen?: boolean
  inputRef?: Ref<HTMLInputElement>
  shaking?: boolean
  onShakeAnimationEnd?: (event: AnimationEvent<HTMLDivElement>) => void
  className?: string
}

/** Font size, in the unitless token scale, that keeps `neededPx` inside `availablePx`. Never below `minPx`. */
function fittedAmountFontSize(
  neededPx: number,
  availablePx: number,
  maxPx: number,
  minPx: number,
): number | null {
  if (availablePx <= 1 || neededPx <= 0 || maxPx <= 0) return null
  if (neededPx <= availablePx) return null
  const fitted = Math.floor(((availablePx - 1) / neededPx) * maxPx)
  const floor = Number.isFinite(minPx) && minPx > 0 ? minPx : 1
  return Math.max(floor, fitted)
}

/** Space between the caret bar and the digit stroke. The bar itself is half of spacing-1. */
const CARET_GAP_PX = 2
const CARET_BAR_PX = 2

function caretOffset(input: HTMLInputElement): number {
  const index = input.selectionStart ?? input.value.length
  const before = input.value.slice(0, index)
  const computed = getComputedStyle(input)
  const fontSize = Number.parseFloat(computed.fontSize)
  // Geist Mono digits leave 0.05em before the stroke. The glyphs shift back by that
  // amount, so the caret is measured in that same shifted box.
  const inkInset = Number.isFinite(fontSize) ? fontSize * 0.05 : 0
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('2d')
  if (!context) return before ? 0 : -(CARET_GAP_PX + CARET_BAR_PX)
  context.font = `${computed.fontStyle} ${computed.fontWeight} ${computed.fontSize} ${computed.fontFamily}`
  const origin = -inkInset
  if (!before) {
    const glyph = input.value.slice(index) || '0'
    const metrics = context.measureText(glyph)
    const inkLeft = origin - metrics.actualBoundingBoxLeft
    return inkLeft - CARET_GAP_PX - CARET_BAR_PX
  }
  const metrics = context.measureText(before)
  const inkRight = origin + metrics.actualBoundingBoxRight
  return inkRight + CARET_GAP_PX
}

/** Keep the caret inside the visible part of a scrolled amount. */
function revealCaret(field: HTMLElement, left: number) {
  const start = left - CARET_GAP_PX
  const end = left + CARET_BAR_PX + CARET_GAP_PX
  const viewStart = field.scrollLeft
  const viewEnd = viewStart + field.clientWidth
  if (end > viewEnd) field.scrollLeft = end - field.clientWidth
  else if (start < viewStart) field.scrollLeft = Math.max(0, start)
}

function assignRef(ref: Ref<HTMLInputElement> | undefined, node: HTMLInputElement | null) {
  if (typeof ref === 'function') {
    ref(node)
    return
  }
  if (ref) (ref as { current: HTMLInputElement | null }).current = node
}

export const AmountInput = forwardRef<HTMLInputElement, AmountInputProps>(function AmountInput(
  {
    value,
    onChange,
    'aria-label': ariaLabel,
    error,
    mode = 'auto',
    focusOnOpen = true,
    inputRef,
    shaking = false,
    onShakeAnimationEnd,
    className,
  },
  forwardedRef,
) {
  const detected = useAmountEntryMode()
  const resolved: AmountEntryMode = mode === 'auto' ? detected : mode
  const keypad = resolved === 'keypad'
  const descriptionId = useId()
  const innerRef = useRef<HTMLInputElement>(null)
  const rootRef = useRef<HTMLDivElement>(null)
  const fieldRef = useRef<HTMLSpanElement>(null)
  const displayRef = useRef<HTMLSpanElement>(null)
  const measureRef = useRef<HTMLSpanElement>(null)
  const overflowingRef = useRef(false)
  const [focused, setFocused] = useState(false)
  const [caretLeft, setCaretLeft] = useState(0)
  const [fittedFont, setFittedFont] = useState<number | null>(null)
  const [overflowing, setOverflowing] = useState(false)
  overflowingRef.current = overflowing
  const display = formatAmountInputDisplay(value)
  const active = hasActiveAmount(value)
  const invalid = Boolean(error)

  const setInput = useCallback(
    (node: HTMLInputElement | null) => {
      innerRef.current = node
      assignRef(forwardedRef, node)
      assignRef(inputRef, node)
    },
    [forwardedRef, inputRef],
  )

  const opened = useRef(false)

  useEffect(() => {
    if (opened.current) return
    if (!focusOnOpen || keypad) {
      opened.current = true
      return
    }
    const id = window.setTimeout(() => {
      opened.current = true
      const input = innerRef.current
      input?.focus({ preventScroll: true })
      if (input && document.activeElement === input) setFocused(true)
    }, 0)
    return () => window.clearTimeout(id)
  }, [focusOnOpen, keypad])

  const syncCaret = useCallback(() => {
    const input = innerRef.current
    if (!input) return
    const next = caretOffset(input)
    setCaretLeft((current) => (Math.abs(current - next) < 0.5 ? current : next))
    const field = fieldRef.current
    if (field && overflowingRef.current) revealCaret(field, next)
  }, [])

  useEffect(() => {
    if (!focused) return
    const onSelectionChange = () => {
      if (document.activeElement !== innerRef.current) return
      syncCaret()
    }
    document.addEventListener('selectionchange', onSelectionChange)
    return () => document.removeEventListener('selectionchange', onSelectionChange)
  }, [focused, syncCaret])

  useLayoutEffect(() => {
    if (!focused) return
    syncCaret()
  }, [focused, display, fittedFont, syncCaret])

  useLayoutEffect(() => {
    const field = fieldRef.current
    const input = innerRef.current
    const displayEl = displayRef.current
    if (!field || !input) return
    if (!overflowing) {
      input.style.width = ''
      if (field.scrollLeft !== 0) field.scrollLeft = 0
      return
    }
    const textWidth = displayEl?.scrollWidth ?? 0
    input.style.width = textWidth > 0 ? `${textWidth}px` : ''
    if (keypad) {
      field.scrollLeft = Math.max(0, field.scrollWidth - field.clientWidth)
      return
    }
    if (focused) revealCaret(field, caretOffset(input))
  }, [overflowing, display, fittedFont, focused, keypad])

  useLayoutEffect(() => {
    const root = rootRef.current
    const measure = measureRef.current
    if (!root || !measure) return

    const fit = () => {
      const boxStyle = getComputedStyle(root)
      const padX = (parseFloat(boxStyle.paddingLeft) || 0) + (parseFloat(boxStyle.paddingRight) || 0)
      const available = root.clientWidth - padX
      const max =
        Number(boxStyle.getPropertyValue('--semantic-component-amount-font-size')) ||
        Number(boxStyle.getPropertyValue('--primitives-fontSize-4xl'))
      const min = parseFloat(boxStyle.getPropertyValue('--semantic-component-amount-font-size-min'))
      const needed = measure.scrollWidth
      const next = fittedAmountFontSize(needed, available, max, min)
      const size = next ?? max
      const widthAtSize = max > 0 ? (needed * size) / max : needed
      const nextOverflow = Number.isFinite(min) && min > 0 && size <= min && widthAtSize > available + 1
      setFittedFont((current) => (current === next ? current : next))
      setOverflowing((current) => (current === nextOverflow ? current : nextOverflow))
    }

    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(root)
    return () => observer.disconnect()
  }, [display])

  return (
    <div
      ref={rootRef}
      className={[styles.root, keypad ? styles.keypad : '', shaking ? nudgeStyles.shake : '', className]
        .filter(Boolean)
        .join(' ')}
      onAnimationEnd={onShakeAnimationEnd}
    >
      <span ref={measureRef} className={styles.measureHost} aria-hidden>
        {display || '0'}
      </span>
      <span
        ref={fieldRef}
        className={[styles.field, active ? styles.fieldHasValue : '', overflowing ? styles.fieldScroll : '']
          .filter(Boolean)
          .join(' ')}
        style={
          fittedFont === null
            ? undefined
            : ({ '--amount-font-size': String(fittedFont) } as CSSProperties)
        }
      >
        <span
          ref={displayRef}
          className={[styles.display, active ? styles.displayActive : '', invalid ? styles.displayError : '']
            .filter(Boolean)
            .join(' ')}
          aria-hidden
        >
          {active ? display : '0'}
        </span>
        <input
          ref={setInput}
          type="text"
          inputMode={keypad ? 'none' : 'decimal'}
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          data-1p-ignore
          data-lpignore="true"
          className={[styles.input, keypad ? styles.inputInert : ''].filter(Boolean).join(' ')}
          value={display}
          onChange={(event) => onChange(sanitizeAmountEdit(event.target.value, display))}
          aria-label={ariaLabel}
          aria-invalid={invalid || undefined}
          aria-describedby={invalid ? descriptionId : undefined}
          readOnly={keypad}
          tabIndex={keypad ? -1 : undefined}
          onFocus={() => {
            setFocused(true)
            syncCaret()
          }}
          onBlur={() => setFocused(false)}
        />
        {focused && !keypad ? (
          <span
            className={[styles.caret, invalid ? styles.caretError : ''].filter(Boolean).join(' ')}
            style={{ left: caretLeft }}
            aria-hidden
          />
        ) : null}
      </span>
      {invalid ? (
        <span id={descriptionId} className={styles.describedBy}>
          {error}
        </span>
      ) : null}
    </div>
  )
})
