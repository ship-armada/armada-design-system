import { JSX } from 'react';
import { ReactNode } from 'react';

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

export { }
