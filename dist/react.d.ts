import { ElementType } from 'react';
import { ForwardRefExoticComponent } from 'react';
import { HTMLAttributes } from 'react';
import { JSX } from 'react';
import { ReactNode } from 'react';
import { RefAttributes } from 'react';

export declare function ArmadaLogo({ variant, markTone, className }?: ArmadaLogoProps): JSX.Element;

export declare interface ArmadaLogoProps {
    /**
     * `mark` — diamond symbol only (mobile header). `full` — symbol + wordmark.
     * `mono` — full layout with every flotilla path in `currentColor`, so the parent's
     * CSS color drives the glyph (armada-interface's all-white dashboard logo).
     */
    variant?: 'full' | 'mark' | 'mono';
    /** Mark fill. `brand` — gem gradient (default). `white` — currentColor (dark chrome). `deep` — brand deep. */
    markTone?: 'brand' | 'white' | 'deep';
    className?: string;
}

export declare function ArmadaSymbol({ className, size }: ArmadaSymbolProps): JSX.Element;

export declare interface ArmadaSymbolProps {
    className?: string;
    /** Render size in CSS pixels. Default 32. */
    size?: number;
}

export declare function Button({ variant, size, surface, label, leadingIcon, trailingIcon, loading, disabled, notReady, onNotReadyClick, href, target, rel, onClick, type, className, }: ButtonProps): JSX.Element;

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

export declare type ButtonVariant = 'hero' | 'primary' | 'secondary' | 'ghost';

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

export declare function Spinner({ size, tone, variant }: SpinnerProps): JSX.Element;

export declare interface SpinnerProps {
    size?: SpinnerSize;
    tone?: SpinnerTone;
    variant?: SpinnerVariant;
}

export declare type SpinnerSize = keyof typeof TICKS;

export declare type SpinnerTone = "lavender" | "current";

export declare type SpinnerVariant = "sweep" | "static";

declare function Text_2({ variant, as: Component, tone, className, ...props }: TextProps): JSX.Element;
export { Text_2 as Text }

export declare interface TextProps extends HTMLAttributes<HTMLElement> {
    variant: TypographyVariant;
    as?: ElementType;
    tone?: TextTone;
}

export declare type TextTone = 'primary' | 'secondary' | 'muted';

declare const TICKS: {
    readonly sm: 12;
    readonly md: 24;
};

export declare type TypographyVariant = 'display-hero-lg' | 'display-hero-md' | 'display-hero-sm' | 'display-xl' | 'display-lg' | 'display-md' | 'ui-heading-lg' | 'ui-heading-xl' | 'ui-heading-sm' | 'ui-body-lg' | 'ui-body-sm' | 'ui-label-md' | 'ui-label-sm' | 'ui-label-xs' | 'ui-label-tag' | 'ui-button' | 'mono-lg' | 'mono-md' | 'mono-sm' | 'mono-xs' | 'title' | 'body' | 'detail';

export { }
