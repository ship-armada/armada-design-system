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

/** Font size, in the unitless token scale, that keeps `neededPx` inside `availablePx`. */
function fittedAmountFontSize(neededPx: number, availablePx: number, maxPx: number): number | null {
  if (availablePx <= 1 || neededPx <= 0 || maxPx <= 0) return null
  if (neededPx <= availablePx) return null
  return Math.max(1, Math.floor(((availablePx - 1) / neededPx) * maxPx))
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
  const measureRef = useRef<HTMLSpanElement>(null)
  const [focused, setFocused] = useState(false)
  const [caretLeft, setCaretLeft] = useState(0)
  const [fittedFont, setFittedFont] = useState<number | null>(null)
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
      const next = fittedAmountFontSize(measure.scrollWidth, available, max)
      setFittedFont((current) => (current === next ? current : next))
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
      <span
        className={[styles.field, active ? styles.fieldHasValue : ''].filter(Boolean).join(' ')}
        style={
          fittedFont === null
            ? undefined
            : ({ '--amount-font-size': String(fittedFont) } as CSSProperties)
        }
      >
        <span ref={measureRef} className={styles.measure} aria-hidden>
          {display || '0'}
        </span>
        <span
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
