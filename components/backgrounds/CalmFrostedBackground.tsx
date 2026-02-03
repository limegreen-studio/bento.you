"use client";

import Image from 'next/image';

export default function CalmFrostedBackground() {
    return (
        <div className="fixed inset-0 -z-50">
            <Image
                src="/mountain.png"
                alt="Mountain background"
                fill
                className="object-cover"
                priority
                quality={90}
            />
            {/* Optional overlay for contrast adjustment */}
            <div className="absolute inset-0 bg-white/[0.03]" />
        </div>
    );
}
