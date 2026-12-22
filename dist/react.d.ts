import { AnimationEvent as AnimationEvent_2 } from 'react';
import { ButtonHTMLAttributes } from 'react';
import { Context } from 'react';
import { CSSProperties } from 'react';
import { ElementType } from 'react';
import { ForwardRefExoticComponent } from 'react';
import { HTMLAttributes } from 'react';
import { InputHTMLAttributes } from 'react';
import { JSX } from 'react';
import { MouseEvent as MouseEvent_2 } from 'react';
import { ReactNode } from 'react';
import { ReactPortal } from 'react';
import { Ref } from 'react';
import { RefAttributes } from 'react';
import { RefObject } from 'react';
import { TextareaHTMLAttributes } from 'react';

export declare function Address({ address, className }: AddressProps): JSX.Element;

export declare interface AddressDisplayParts {
    prefix: string;
    head: string;
    tail: string;
}

export declare function AddressGroups({ value, className }: AddressGroupsProps): JSX.Element;

export declare interface AddressGroupsProps {
    value: string;
    className?: string;
}

export declare interface AddressProps {
    address: string;
    className?: string;
}

export declare type AmountEntryMode = 'input' | 'keypad';

export declare const AmountInput: ForwardRefExoticComponent<AmountInputProps & RefAttributes<HTMLInputElement>>;

export declare type AmountInputMode = 'auto' | AmountEntryMode;

export declare interface AmountInputProps {
    value: string;
    onChange: (value: string) => void;
    /** Accessible name. Required, because the big numeral is decorative. */
    'aria-label': string;
    /** When set, the field is invalid and described by this text. The screen draws the message. */
    error?: string;
    /** auto follows the phone layout, with ?keypad=1 or ?keypad=0 overriding it. */
    mode?: AmountInputMode;
    /** Focus on the next tick after mount, in input mode only. */
    focusOnOpen?: boolean;
    inputRef?: Ref<HTMLInputElement>;
    shaking?: boolean;
    onShakeAnimationEnd?: (event: AnimationEvent_2<HTMLDivElement>) => void;
    className?: string;
}

/** Delete the last character from keypad entry. */
export declare function applyKeypadBackspace(current: string): string;

/** Insert one decimal point from the on-screen keypad. A leading point becomes `0.`. */
export declare function applyKeypadDecimal(current: string): string;

/** Append a digit from the on-screen keypad. USDC keeps at most 6 decimal places. */
export declare function applyKeypadDigit(current: string, digit: string): string;

/** Apply one keypad key: a digit, the decimal point, or backspace. */
export declare function applyKeypadKey(value: string, key: string): string;

export declare function ArmadaLogo({ variant, tone, size, className, decorative, }: ArmadaLogoProps): JSX.Element;

export declare interface ArmadaLogoProps {
    variant?: ArmadaLogoVariant;
    tone?: ArmadaLogoTone;
    /** Mark only. Rendered size in px. */
    size?: number;
    /** Layout only. */
    className?: string;
    /** Hides the logo from assistive technology. */
    decorative?: boolean;
}

export declare type ArmadaLogoTone = 'gem' | 'deep' | 'current' | 'auto';

export declare type ArmadaLogoVariant = 'full' | 'mark';

export declare type BalanceRollMode = 'fromZero' | 'fromValue';

/** Slide-out duration when motion is allowed. Matches the panel exit token. */
export declare const BOTTOM_SHEET_EXIT_MS: 240;

export declare function BottomSheet({ open, onClose, onExited, title, ariaLabel, showClose, sheetClassName, headerClassName, bodyClassName, children, }: BottomSheetProps): ReactPortal | null;

/** 0 when the user prefers reduced motion, so the sheet unmounts without waiting. */
export declare function bottomSheetExitMs(): 0 | 240;

export declare interface BottomSheetProps {
    open: boolean;
    onClose: () => void;
    /** Fires when the sheet has unmounted. */
    onExited?: () => void;
    title?: string;
    ariaLabel?: string;
    /** When a title is set, show the close control. Default true. */
    showClose?: boolean;
    /** Layout only. */
    sheetClassName?: string;
    /** Layout only. */
    headerClassName?: string;
    /** Layout only. */
    bodyClassName?: string;
    children: ReactNode;
}

export declare function Button({ variant, size, surface: surfaceProp, label, leadingIcon, trailingIcon, loading, disabled, notReady, onNotReadyClick, href, target, rel, onClick, type, className, }: ButtonProps): JSX.Element;

export declare interface ButtonProps {
    variant?: ButtonVariant;
    size?: ButtonSize;
    /** Only secondary uses this. Wash is frost. Panel is the control tint. */
    surface?: ButtonSurface;
    label: string;
    leadingIcon?: ReactNode;
    trailingIcon?: ReactNode;
    /** Keeps the variant colours, shows a spinner, and blocks the click. */
    loading?: boolean;
    /** Truly unavailable: native disabled and the grey look. */
    disabled?: boolean;
    /** Full colour. The click calls onNotReadyClick instead of onClick. */
    notReady?: boolean;
    onNotReadyClick?: () => void;
    /** When set, renders a link with the same classes. */
    href?: string;
    target?: string;
    rel?: string;
    onClick?: () => void;
    type?: 'button' | 'submit' | 'reset';
    /** Layout only. */
    className?: string;
}

export declare type ButtonSize = 'sm' | 'md' | 'lg';

export declare type ButtonSurface = 'wash' | 'panel';

export declare type ButtonVariant = 'hero' | 'primary' | 'secondary' | 'ghost' | 'link' | 'danger';

export declare function ClearButton({ surface, label, hidden, onClear, onMouseDown, onClick, className, disabled, ...props }: ClearButtonProps): JSX.Element;

export declare interface ClearButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'type'> {
    /** Wash hovers with frost. Panel hovers with the surface hover fill. */
    surface?: ClearButtonSurface;
    /** Accessible name. */
    label?: string;
    /** Empty field: hidden and removed from the tab order. */
    hidden?: boolean;
    onClear?: () => void;
}

export declare type ClearButtonSurface = 'wash' | 'panel';

export declare function CopyButton({ value, label, copiedLabel, className }: CopyButtonProps): JSX.Element;

export declare interface CopyButtonProps {
    value: string;
    label?: string;
    copiedLabel?: string;
    className?: string;
}

export declare function Dialog({ open, onClose, title, intro, detail, dismissible, children, footer, }: DialogProps): ReactPortal | null;

/** Close duration when motion is allowed. Matches the dialog exit token. */
export declare const DIALOG_EXIT_MS: 150;

declare interface DialogBaseProps {
    open: boolean;
    onClose: () => void;
    title: string;
    dismissible?: boolean;
    /** The next group: a field, a list, a choice. Absent when the dialog is only the intro group. */
    children?: ReactNode;
    footer?: ReactNode;
}

/** 0 when the user prefers reduced motion, so the dialog unmounts without waiting. */
export declare function dialogExitMs(): 0 | 150;

export declare type DialogProps = DialogBaseProps & ({
    /** The one primary sentence. Role-body, between the title and the body. */
    intro?: undefined;
    /** Explains the intro. Not allowed without an intro. */
    detail?: undefined;
} | {
    /** The one primary sentence. Role-body, between the title and the body. */
    intro: ReactNode;
    /** The secondary line that explains the intro. Role-supporting, 8 below it. */
    detail?: ReactNode;
});

export declare interface FlowAction {
    label: string;
    onClick?: () => void;
    disabled?: boolean;
    /** Spinner, full colour, and the click is blocked. */
    loading?: boolean;
    /** Full colour. The click calls onNotReadyClick instead of onClick. */
    notReady?: boolean;
    onNotReadyClick?: () => void;
    /** Secondary, or another role. Ghost is not the pair of a primary. */
    variant?: ButtonVariant;
    /** Optional icon after the label. None unless the screen passes one. */
    trailingIcon?: ReactNode;
    type?: 'button' | 'submit' | 'reset';
}

export declare function FlowFooter({ primary, secondary, className, layout }: FlowFooterProps): JSX.Element;

export declare interface FlowFooterProps {
    primary: FlowAction;
    secondary?: FlowSecondaryAction;
    /** Layout only. */
    className?: string;
    /** Row: two equal buttons, secondary left, primary right. Stack: primary on top, secondary below. */
    layout?: 'row' | 'stack';
}

export declare function FlowModalOverlay({ label, exiting, onClose, initialFocusRef, skipEnter, children, }: FlowModalOverlayProps): ReactPortal;

export declare interface FlowModalOverlayProps {
    /** Accessible name for the dialog. */
    label: string;
    exiting?: boolean;
    onClose: () => void;
    initialFocusRef?: RefObject<HTMLElement | null>;
    /** Skip the backdrop fade-in when one flow hands off to another. */
    skipEnter?: boolean;
    children: ReactNode;
}

export declare type FlowSecondaryAction = Omit<FlowAction, 'variant'> & {
    /** Not ghost, and not danger. Ghost is never the pair of a primary. Danger replaces the primary. */
    variant?: Exclude<ButtonVariant, 'ghost' | 'danger'>;
};

export declare function FlowShell({ open, onClose, title, steps, currentStep, status, hideSteps, exiting, stepKey, chrome, headerCenter, onBack, fill, children, }: FlowShellProps): JSX.Element | null;

export declare interface FlowShellProps {
    open: boolean;
    onClose: () => void;
    /** Names the flow. The dialog name, the step label, and the simple-chrome title. */
    title: string;
    steps: string[];
    /** 1-based active step. */
    currentStep: number;
    status?: 'default' | 'confirmed' | 'error';
    /** Hide the step bar. */
    hideSteps?: boolean;
    /** Play the close. The caller keeps the shell open until the exit finishes. */
    exiting?: boolean;
    /**
     * Current step id. A change plays the content exit, then mounts the next step.
     * Omit when the shell does not change steps.
     */
    stepKey?: string;
    /** `simple` is back, the title or headerCenter, and close. */
    chrome?: ModalShellChrome;
    /** Replaces the simple-chrome title. */
    headerCenter?: ReactNode;
    /** Back control for simple chrome. */
    onBack?: () => void;
    /** Let the step column fill the shell so a keypad can sit at the bottom. */
    fill?: boolean;
    children: ReactNode;
}

/**
 * Format a sanitized amount for display with en-US thousand grouping (1,000 / 1,000,000). The
 * decimal suffix is preserved verbatim (so mid-entry "1,000." keeps its trailing dot), and a bare
 * fraction gains a leading zero for display (".5" → "0.5"). The stored value stays ungrouped —
 * `sanitizeAmountInput` strips the commas back out on the next keystroke.
 */
export declare function formatAmountInputDisplay(sanitized: string): string;

export declare function formatHash(hash: string): string;

export declare function groupAddress(address: string, size?: number): string[];

/** True when the user has a non-zero amount or is mid-decimal entry (e.g. "0."). */
export declare function hasActiveAmount(value: string): boolean;

export declare const IconButton: ForwardRefExoticComponent<IconButtonProps & RefAttributes<HTMLButtonElement>>;

declare type IconButtonIconOnly = IconButtonShared & {
    label?: undefined;
    'aria-label': string;
};

export declare type IconButtonProps = IconButtonWithLabel | IconButtonIconOnly;

declare type IconButtonShared = {
    variant?: IconButtonVariant;
    size?: IconButtonSize;
    /** Only secondary uses this. Wash is frost. Panel is the control tint. */
    surface?: IconButtonSurface;
    icon: ReactNode;
    /** Keeps the variant colours, replaces the icon with a spinner, and blocks the click. */
    loading?: boolean;
    /** Truly unavailable: native disabled and the grey look. */
    disabled?: boolean;
    /** Full colour. The click calls onNotReadyClick instead of onClick. */
    notReady?: boolean;
    onNotReadyClick?: () => void;
    onClick?: () => void;
    type?: 'button' | 'submit' | 'reset';
    /** Layout only. */
    className?: string;
};

export declare type IconButtonSize = 'sm' | 'md' | 'lg';

export declare type IconButtonSurface = 'wash' | 'panel';

export declare type IconButtonVariant = 'hero' | 'primary' | 'secondary' | 'ghost';

declare type IconButtonWithLabel = IconButtonShared & {
    /** Visible name under the circle. The button's accessible name when aria-label is omitted. */
    label: string;
    'aria-label'?: string;
};

/** One-shot nudge shake class. Pair with useNudgeShake. */
export declare const incompleteCtaShakeClass: string | undefined;

export declare function ListRow({ leading, title, subtitle, trailing, chevron, surface: surfaceProp, onClick, href, id, nestedPad, style, 'aria-label': ariaLabel, className, }: ListRowProps): JSX.Element;

export declare interface ListRowProps {
    leading?: ReactNode;
    title: ReactNode;
    subtitle?: ReactNode;
    trailing?: ReactNode;
    /** Shown after the trailing value when the row is a control. A plain row never shows one. */
    chevron?: boolean;
    surface?: 'wash' | 'panel';
    onClick?: (event: MouseEvent_2<HTMLElement>) => void;
    href?: string;
    id?: string;
    /** Spacing token name or CSS length. Sets the nested radius pad. */
    nestedPad?: NestedPad;
    style?: CSSProperties;
    'aria-label'?: string;
    className?: string;
}

export declare const MOBILE_LAYOUT_MAX_WIDTH_PX = 479;

export declare const MOBILE_LAYOUT_QUERY = "(max-width: 479px)";

export declare const modalActionRowEnter: string | undefined;

export declare function ModalShell({ steps, currentStep, status, title, hideStepCount, hideSteps, chrome, surface, headerCenter, onBack, exiting, onClose, closeButtonRef, children, }: ModalShellProps): JSX.Element;

export declare type ModalShellChrome = 'default' | 'simple';

export declare interface ModalShellProps {
    steps: string[];
    currentStep: number;
    status?: 'default' | 'confirmed' | 'error';
    /** Names the flow. Shown as the step label, and as the simple-chrome title when there is no center slot. */
    title: string;
    hideStepCount?: boolean;
    hideSteps?: boolean;
    /** `simple` is back, centered title, and close. No logo or steps. */
    chrome?: ModalShellChrome;
    /** `immersive` is the full-screen Sunrise in light, and solid surface-bg in dark. */
    surface?: ModalShellSurface;
    /** Replaces the visible title in `chrome="simple"` (for example Shield and Unshield tabs). */
    headerCenter?: ReactNode;
    /** Back control for `chrome="simple"`. Shown when provided. */
    onBack?: () => void;
    exiting?: boolean;
    onClose: () => void;
    closeButtonRef?: Ref<HTMLButtonElement>;
    children: ReactNode;
}

export declare type ModalShellSurface = 'default' | 'immersive';

export declare const modalStepBodyEnter: string | undefined;

/**
 * Plays a short content exit, then mounts the next step so enter animations run.
 * Header/steps stay put. First step still waits `--modal-step-enter-delay` (header).
 */
export declare function ModalStepSwitch({ stepKey, children, skipExit }: ModalStepSwitchProps): JSX.Element;

export declare interface ModalStepSwitchProps {
    /** Stable id for the current step; a change plays the exit, then remounts the children. */
    stepKey: string;
    children: ReactNode;
    /** When the whole modal is closing, skip step exit — overlay/content exit owns motion. */
    skipExit?: boolean;
}

/** A spacing token name (`spacing-3`) or a CSS length (`var(--primitives-spacing-3)`, `12px`). */
export declare type NestedPad = string;

export declare function Notice({ tone, title, body, action, className }: NoticeProps): JSX.Element;

export declare interface NoticeProps {
    tone: NoticeTone;
    title?: string;
    body: ReactNode;
    action?: ReactNode;
    className?: string;
}

export declare function NoticeStack({ children, className }: NoticeStackProps): JSX.Element;

export declare interface NoticeStackProps {
    children?: ReactNode;
    className?: string;
}

export declare type NoticeTone = 'info' | 'warning' | 'error';

export declare function NumericKeypad({ onKey, className, fullWidth }: NumericKeypadProps): JSX.Element;

export declare type NumericKeypadKey = '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '.' | 'backspace';

export declare interface NumericKeypadProps {
    onKey: (key: NumericKeypadKey) => void;
    className?: string;
    fullWidth?: boolean;
}

/** Register a nested dialog (one opened over a flow modal) so parent modals pause focus trap. */
export declare function registerNestedDialog(): () => void;

export declare function RollingBalanceValue({ value, className, enableRoll, mode, fromValue, rollTrigger, rollStartMs, rollDurationMs, digitStaggerMs, onRollEnd, }: RollingBalanceValueProps): JSX.Element;

export declare interface RollingBalanceValueProps {
    value: string;
    className?: string;
    enableRoll?: boolean;
    mode?: BalanceRollMode;
    fromValue?: string;
    rollTrigger?: number;
    rollStartMs?: number;
    rollDurationMs?: number;
    digitStaggerMs?: number;
    /**
     * Called once the roll has settled — after the last (staggered) column has landed — or straight
     * away when nothing rolls (reduced motion / `enableRoll` off). Lets a caller that swaps the
     * odometer for a static value do so without re-deriving this component's timing.
     */
    onRollEnd?: () => void;
}

/**
 * How long a roll to `value` takes to settle once it starts (excluding any `rollStartMs` delay). It
 * counts every column the odometer rolls — a fromValue roll's alignment padding included — so it can
 * run longer than `value`'s own digits suggest. For callers that end a roll on their own timer
 * (e.g. one timer covering several odometers); a single odometer can use `onRollEnd` instead.
 */
export declare function rollSettleMs(value: string, { mode, fromValue, rollDurationMs, digitStaggerMs, }?: {
    mode?: BalanceRollMode;
    fromValue?: string;
    rollDurationMs?: number;
    digitStaggerMs?: number;
}): number;

/**
 * Sanitise an amount-field edit: `raw` is the field's new text, `previousDisplay` the text it showed
 * before the edit (what `formatAmountInputDisplay` rendered). Reads a typed / pasted comma as the
 * decimal point where that's the user's intent, then applies `sanitizeAmountInput`.
 */
export declare function sanitizeAmountEdit(raw: string, previousDisplay: string): string;

/** Sanitize free-form decimal entry (digits + single dot), capped at USDC's 6 decimal places. */
export declare function sanitizeAmountInput(raw: string): string;

export declare function SegmentedControl<T extends string>({ options, value, onChange, size, width, layout, surface: surfaceProp, panelIdPrefix, 'aria-label': ariaLabel, className, }: SegmentedControlProps<T>): JSX.Element;

export declare type SegmentedControlLayout = 'equal' | 'scroll';

export declare interface SegmentedControlOption<T extends string = string> {
    id: T;
    label: string;
}

export declare interface SegmentedControlProps<T extends string = string> {
    options: ReadonlyArray<SegmentedControlOption<T>>;
    value: T;
    onChange: (id: T) => void;
    size?: SegmentedControlSize;
    /** `fit` hugs the labels. `fill` takes the container. */
    width?: SegmentedControlWidth;
    /** `equal` fills the track in equal columns. `scroll` overflows and fades at the edges. */
    layout?: SegmentedControlLayout;
    /** Wash is frost. Panel is the raised fill on an opaque surface. */
    surface?: SegmentedControlSurface;
    /**
     * When this control switches a panel, each tab points at `${panelIdPrefix}-${id}`.
     * The screen renders that id on the panel.
     */
    panelIdPrefix?: string;
    'aria-label': string;
    className?: string;
}

export declare type SegmentedControlSize = 'sm' | 'md';

export declare type SegmentedControlSurface = 'wash' | 'panel';

export declare type SegmentedControlWidth = 'fit' | 'fill';

export declare function shortAddress(address: string): string;

/** Slide-out duration when motion is allowed. Matches the panel exit token. */
export declare const SIDE_PANEL_EXIT_MS: 240;

export declare function SidePanel({ open, onClose, title, ariaLabel, panelClassName, headerClassName, bodyClassName, children, }: SidePanelProps): ReactPortal | null;

/** 0 when the user prefers reduced motion, so the panel unmounts without waiting. */
export declare function sidePanelExitMs(): 0 | 240;

export declare interface SidePanelProps {
    open: boolean;
    onClose: () => void;
    title?: string;
    ariaLabel?: string;
    /** Layout only. */
    panelClassName?: string;
    /** Layout only. */
    headerClassName?: string;
    /** Layout only. */
    bodyClassName?: string;
    children: ReactNode;
}

export declare function Spinner({ size, tone, variant }: SpinnerProps): JSX.Element;

export declare interface SpinnerProps {
    size?: SpinnerSize;
    tone?: SpinnerTone;
    variant?: SpinnerVariant;
}

export declare type SpinnerSize = keyof typeof TICKS;

export declare type SpinnerTone = "lavender" | "current";

export declare type SpinnerVariant = "sweep" | "static";

export declare function splitAddressForDisplay(address: string): AddressDisplayParts | null;

export declare function Steps({ steps, currentStep, status, label, hideStepCount, }: StepsProps): JSX.Element;

export declare interface StepsProps {
    steps: string[];
    currentStep: number;
    status?: 'default' | 'error' | 'confirmed';
    /** Shown in place of the current step name. The screen passes the final name when the flow is confirmed. */
    label?: string;
    hideStepCount?: boolean;
}

export declare function Surface({ level, surface: surfaceProp, as: Component, className, nestedPad, style, children, ...props }: SurfaceProps): JSX.Element;

export declare const SurfaceContext: Context<SurfaceContextValue>;

export declare type SurfaceContextValue = 'wash' | 'panel';

declare type SurfaceDom = {
    as?: ElementType;
    className?: string;
    href?: string;
    target?: string;
    rel?: string;
    type?: 'button' | 'submit' | 'reset';
    nestedPad?: NestedPad;
} & Omit<HTMLAttributes<HTMLElement>, 'className'>;

export declare type SurfaceLevel = 'hero' | 'featured' | 'subtle' | 'item';

export declare type SurfaceProps = (SurfaceDom & {
    level: 'hero' | 'featured';
    surface?: 'wash';
}) | (SurfaceDom & {
    level: 'subtle' | 'item';
    surface?: 'wash' | 'panel';
});

export declare function SurfaceProvider({ value, children, }: {
    value: SurfaceContextValue;
    children: ReactNode;
}): JSX.Element;

export declare function Tag({ label, dot, className }: TagProps): JSX.Element;

export declare type TagDot = 'active' | 'warning' | 'error' | 'neutral' | 'lavender';

export declare interface TagProps {
    label: string;
    dot?: TagDot;
    className?: string;
}

declare function Text_2({ variant, as: Component, tone, className, ...props }: TextProps): JSX.Element;
export { Text_2 as Text }

export declare function TextArea({ surface: surfaceProp, showCount, hint, className, id, maxLength, value, 'aria-describedby': describedBy, ...textareaProps }: TextAreaProps): JSX.Element;

export declare interface TextAreaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'className'> {
    /** Wash is frost-raised. Panel is the raised surface. */
    surface?: TextAreaSurface;
    showCount?: boolean;
    /** Under the field, 8 apart. Linked with aria-describedby, after any error the screen already set. */
    hint?: ReactNode;
    className?: string;
}

export declare type TextAreaSurface = 'wash' | 'panel';

export declare const TextField: ForwardRefExoticComponent<TextFieldProps & RefAttributes<HTMLInputElement>>;

export declare type TextFieldProps = (TextFieldShared & {
    size?: TextFieldSize;
    label?: undefined;
}) | (TextFieldShared & {
    size: 'lg';
    /** Names the field. Floats while focused or filled. */
    label: string;
});

declare type TextFieldShared = Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'className'> & {
    /** Wash is frost-raised. Panel is the raised surface. */
    surface?: TextFieldSurface;
    valueFont?: TextFieldValueFont;
    /** Decorative. Hidden from assistive technology. */
    leading?: ReactNode;
    /** Decorative. Hidden from assistive technology. */
    trailing?: ReactNode;
    clearable?: boolean;
    clearAriaLabel?: string;
    onClear?: () => void;
    /** Under the field, 8 apart. Linked with aria-describedby, after any error the screen already set. */
    hint?: ReactNode;
    className?: string;
};

export declare type TextFieldSize = 'md' | 'lg';

export declare type TextFieldSurface = 'wash' | 'panel';

export declare type TextFieldValueFont = 'ui' | 'mono';

export declare interface TextProps extends HTMLAttributes<HTMLElement> {
    variant: TypographyVariant;
    as?: ElementType;
    tone?: TextTone;
}

export declare type TextTone = 'primary' | 'secondary' | 'muted';

export declare function ThemeToggle({ theme, onToggle }: ThemeToggleProps): JSX.Element;

export declare interface ThemeToggleProps {
    theme: 'light' | 'dark';
    onToggle: () => void;
}

declare const TICKS: {
    readonly sm: 12;
    readonly md: 24;
};

export declare function TokenBadge({ size, className }: TokenBadgeProps): JSX.Element;

export declare interface TokenBadgeProps {
    size?: TokenBadgeSize;
    className?: string;
}

export declare type TokenBadgeSize = 'sm' | 'md';

export declare function Tooltip(props: TooltipProps): JSX.Element;

declare interface TooltipActionProps {
    variant: 'action';
    content: string;
    children: ReactNode;
    /** When set, the tip is shown exactly while this is true. */
    open?: boolean;
}

declare type TooltipProps = (TooltipSimpleProps | TooltipRichProps | TooltipActionProps) & {
    /** Layout only. Position this wrapper, not the trigger. */
    className?: string;
};

declare interface TooltipRichProps {
    variant: 'rich';
    title: string;
    description?: string;
    bullets?: string[];
    children: ReactNode;
    /** When set, the tip is shown exactly while this is true. */
    open?: boolean;
}

declare interface TooltipSimpleProps {
    variant: 'centered';
    content: string;
    children: ReactNode;
    /** Announce content changes. Used when the tip is also the action confirmation. */
    announce?: boolean;
    /** When set, the tip is shown exactly while this is true. */
    open?: boolean;
}

export declare type TypographyVariant = 'display-hero-lg' | 'display-hero-md' | 'display-hero-sm' | 'display-xl' | 'display-lg' | 'display-md' | 'ui-heading-lg' | 'ui-heading-xl' | 'ui-heading-sm' | 'ui-body-lg' | 'ui-body-sm' | 'ui-label-md' | 'ui-label-sm' | 'ui-label-xs' | 'ui-label-tag' | 'ui-button' | 'mono-lg' | 'mono-md' | 'mono-sm' | 'mono-xs' | 'title' | 'body' | 'detail' | 'role-display-amount' | 'role-step-label' | 'role-balance-label' | 'role-title' | 'role-body' | 'role-supporting' | 'role-row-title' | 'role-meta' | 'role-label' | 'role-inline-amount';

export declare function useAmountEntryMode(search?: string): AmountEntryMode;

/** Prevent background scroll while overlays, sheets, or panels are open. */
export declare function useBodyScrollLock(locked: boolean): void;

/** Escape closes the topmost registered handler (supports nested dialogs). */
export declare function useEscapeKey(onClose: () => void, enabled?: boolean): void;

/** Keep keyboard focus inside `containerRef` while `active`. */
export declare function useFocusTrap(containerRef: RefObject<HTMLElement | null>, active?: boolean): void;

/** True when viewport width is ≤479px (touch-first mobile layout). */
export declare function useMobileLayout(): boolean;

export declare function useNestedDialogCount(): number;

/** One-shot CSS shake class; skipped when the user prefers reduced motion. */
export declare function useNudgeShake(): {
    shaking: boolean;
    nudge: () => void;
    onShakeAnimationEnd: (event: AnimationEvent_2<HTMLElement>) => void;
};

/** Registers while active. True when this dialog is the topmost one. */
export declare function useRegisterNestedDialog(active: boolean): boolean;

/** Return focus to the element that was active when `active` became true. */
export declare function useRestoreFocus(active: boolean): void;

export declare function useSurfaceContext(): SurfaceContextValue;

export { }
