"use client";

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { ThemeId } from '@/components/ui/SettingsMenu';

// Dynamic imports for performance (especially Three.js)
const DitherBackground = dynamic(() => import('@/components/backgrounds/DitherBackground'), { ssr: false });
const CalmFrostedBackground = dynamic(() => import('@/components/backgrounds/CalmFrostedBackground'));
const ShadcnWhiteBackground = dynamic(() => import('@/components/backgrounds/ShadcnWhiteBackground'));

interface DynamicBackgroundProps {
    theme: ThemeId;
}

const DynamicBackground: React.FC<DynamicBackgroundProps> = ({ theme }) => {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    // Render theme-specific background
    switch (theme) {
        case 'dither':
            return <DitherBackground />;
        case 'calm-frosted':
            return <CalmFrostedBackground />;
        case 'shadcn-white':
            return <ShadcnWhiteBackground />;
        default:
            return <ShadcnWhiteBackground />; // Fallback
    }
};

export default DynamicBackground;
