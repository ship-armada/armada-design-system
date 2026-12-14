import incompleteCtaNudgeStyles from "./styles/incompleteCtaNudge.module.css"

export { Button } from "./components/Button"
export type { ButtonProps, ButtonVariant, ButtonSize, ButtonSurface } from "./components/Button"
export { IconButton } from "./components/IconButton"
export type { IconButtonProps, IconButtonVariant, IconButtonSize, IconButtonSurface } from "./components/IconButton"
export { Spinner } from "./components/Spinner"
export type { SpinnerProps, SpinnerSize, SpinnerTone, SpinnerVariant } from "./components/Spinner"
export { Text } from "./components/Text"
export type { TextProps, TextTone, TypographyVariant } from "./components/Text"
export { ArmadaLogo } from "./components/ArmadaLogo"
export type { ArmadaLogoProps, ArmadaLogoVariant, ArmadaLogoTone } from "./components/ArmadaLogo"
export { default as Tooltip } from "./components/Tooltip/Tooltip"
export { TextField, ClearButton } from "./components/TextField"
export type {
  TextFieldProps,
  TextFieldSize,
  TextFieldSurface,
  TextFieldValueFont,
  ClearButtonProps,
  ClearButtonSurface,
} from "./components/TextField"
export { TextArea } from "./components/TextArea"
export type { TextAreaProps, TextAreaSurface } from "./components/TextArea"
export { NumericKeypad } from "./components/NumericKeypad/NumericKeypad"
export type { NumericKeypadProps, NumericKeypadKey } from "./components/NumericKeypad/NumericKeypad"
export {
  sanitizeAmountInput,
  sanitizeAmountEdit,
  formatAmountInputDisplay,
  applyKeypadDigit,
  applyKeypadDecimal,
  applyKeypadBackspace,
  hasActiveAmount,
  applyKeypadKey,
} from "./utils/amountInput"
export { useAmountEntryMode } from "./hooks/useAmountEntryMode"
export type { AmountEntryMode } from "./hooks/useAmountEntryMode"
export { useMobileLayout, MOBILE_LAYOUT_MAX_WIDTH_PX, MOBILE_LAYOUT_QUERY } from "./hooks/useMobileLayout"
export { useNudgeShake } from "./hooks/useNudgeShake"
export { AmountInput } from "./components/AmountInput/AmountInput"
export type { AmountInputProps, AmountInputMode } from "./components/AmountInput/AmountInput"

/** One-shot nudge shake class. Pair with useNudgeShake. */
export const incompleteCtaShakeClass = incompleteCtaNudgeStyles.shake
