import { JSX } from 'react';
import { ReactNode } from 'react';

export declare function Button({ variant, size, label, showIcon, icon, disabled, loading, onClick, onDisabledClick, className, type, style, leadingIcon, }: ButtonProps): JSX.Element;

export declare type ButtonIcon = 'arrow-right' | 'arrow-right-micro';

export declare interface ButtonProps {
    variant?: ButtonVariant;
    size?: ButtonSize;
    label?: string;
    showIcon?: boolean;
    /** Default `arrow-right`, or `arrow-right-micro` for Participate CTAs (Heroicons 16/solid). */
    icon?: ButtonIcon;
    disabled?: boolean;
    /** Keeps the default variant colors and shows a spinner (does not apply muted disabled styles). */
    loading?: boolean;
    onClick?: () => void;
    /**
     * Fired when the control is disabled/incomplete; keeps the button clickable so a nudge (shake +
     * focus the missing field) can run instead of the button being an inert dead-zone. When set and
     * `disabled`, the click routes here instead of `onClick`.
     */
    onDisabledClick?: () => void;
    style?: React.CSSProperties;
    className?: string;
    type?: 'button' | 'submit' | 'reset';
    /**
     * Optional icon rendered before the label. Mockup buttons are label-only or
     * label + trailing arrow; armada-interface's "Wrong network" pill carries a leading warning
     * glyph. Same design-system-deviation precedent as `WalletButton.disabled`.
     */
    leadingIcon?: ReactNode;
}

export declare type ButtonSize = 'sm' | 'md' | 'lg';

export declare type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'gradient';

export { }
