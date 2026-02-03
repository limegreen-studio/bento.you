"use client";

import React, { useState, useRef } from 'react';
import { cn } from '@/lib/utils';

interface MouseTrackingContainerProps {
    children: React.ReactNode;
    enabled: boolean; // Only enabled for Dither theme
    className?: string;
    blockClassName?: string; // Background classes for the block
}

export const MouseTrackingContainer: React.FC<MouseTrackingContainerProps> = ({
    children,
    enabled,
    className,
    blockClassName = ''
}) => {
    const [mousePosition, setMousePosition] = useState<{ x: number; y: number } | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!enabled || !containerRef.current) return;

        const rect = containerRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        setMousePosition({ x, y });
    };

    const handleMouseLeave = () => {
        if (!enabled) return;
        setMousePosition(null);
    };

    if (!enabled) {
        return <>{children}</>;
    }

    return (
        <div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className={cn("relative group block p-[2px] transition-all duration-300", className)}
        >
            {/* Gray border always visible */}
            <div
                className="absolute inset-0 rounded-xl pointer-events-none bg-zinc-800"
                style={{
                    WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                    WebkitMaskComposite: 'xor',
                    mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                    maskComposite: 'exclude',
                    padding: '2px',
                }}
            />
            
            {/* Instagram gradient border - only visible near cursor position, masked to border only */}
            <div
                className="absolute inset-0 rounded-xl pointer-events-none"
                style={{
                    background: mousePosition
                        ? `radial-gradient(150px circle at ${mousePosition.x}px ${mousePosition.y}px, #f09433, #e6683c 20%, #dc2743 40%, #cc2366 60%, #bc1888 80%, transparent 100%)`
                        : 'transparent',
                    WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                    WebkitMaskComposite: 'xor',
                    mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                    maskComposite: 'exclude',
                    padding: '2px',
                }}
            />

            {/* Content wrapper - children will have their own opaque backgrounds */}
            <div className={cn("relative h-full w-full rounded-[10px] overflow-hidden", blockClassName)}>
                {children}
            </div>
        </div>
    );
};
