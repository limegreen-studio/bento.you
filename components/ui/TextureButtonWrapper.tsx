"use client";

import { TextureButton } from '@/components/ui/texture-button';
import React from 'react';

interface TextureButtonWrapperProps {
    children: React.ReactNode;
    onClick?: (e?: any) => void;
    variant?: 'primary' | 'danger' | 'secondary';
    size?: 'default' | 'icon';
    className?: string;
    disabled?: boolean;
}

export const TextureButtonWrapper: React.FC<TextureButtonWrapperProps> = ({
    children,
    onClick,
    variant = 'primary',
    size = 'default',
    className,
    disabled
}) => {
    // Map our variant names to TextureButton's variant names
    const variantMap: Record<string, "primary" | "destructive" | "secondary" | "accent"> = {
        primary: 'accent',      // Purple accent for primary actions
        danger: 'destructive',  // Red destructive for danger actions
        secondary: 'secondary'  // Neutral secondary
    };

    return (
        <TextureButton
            onClick={onClick}
            disabled={disabled}
            variant={variantMap[variant]}
            size={size}
            className={className}
        >
            {children}
        </TextureButton>
    );
};
