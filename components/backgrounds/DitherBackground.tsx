"use client";

import Dither from './Dither';
import './Dither.css';

export default function DitherBackground() {
    return (
        <div className="fixed inset-0 -z-50">
            <Dither
                waveColor={[0.2, 0.2, 0.2]}
                disableAnimation={false}
                enableMouseInteraction
                mouseRadius={0.1}
                colorNum={16}
                waveAmplitude={0.6}
                waveFrequency={11}
                waveSpeed={0.03}
            />
        </div>
    );
}
