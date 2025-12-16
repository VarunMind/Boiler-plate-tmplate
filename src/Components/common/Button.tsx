import React from 'react';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

interface ButtonProps {
    type: 'button' | 'submit';
    children: React.ReactElement | string;
    className: string;
    disabled?: boolean;
    onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
    dataTooltipId?: string;
    dataTooltipContent?: string;
}

function Button({
    type = 'button',
    children,
    className,
    disabled = false,
    onClick,
    dataTooltipId,
    dataTooltipContent,
}: ButtonProps) {
    return (
        <button
            type={type}
            className={twMerge(
                clsx(
                    'disabled:opacity-75 disabled:cursor-not-allowed  cursor-pointer',
                    className
                )
            )}
            disabled={disabled}
            onClick={onClick}
            data-tooltip-id={dataTooltipId}
            data-tooltip-content={dataTooltipContent}
        >
            {children}
        </button>
    );
}

export default Button;