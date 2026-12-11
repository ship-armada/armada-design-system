import { ForwardRefExoticComponent } from 'react';
import { JSX } from 'react';
import { ReactNode } from 'react';
import { RefAttributes } from 'react';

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

export declare interface IconButtonProps {
    variant: IconButtonVariant;
    /** Hit-target size. Icon stays 24px on every size. Default `lg` (56px). */
    size?: IconButtonSize;
    icon: ReactNode;
    active?: boolean;
    onClick?: () => void;
    disabled?: boolean;
    className?: string;
    iconClassName?: string;
    'aria-label': string;
    /** Stable id for research click logging (data-testing-click). */
    testingClickId?: string;
}

export declare type IconButtonSize = 'sm' | 'md' | 'lg';

export declare type IconButtonVariant = 'solid' | 'gradient' | 'ghost' | 'secondary' | 'frosted' | 'tinted';

export { }
