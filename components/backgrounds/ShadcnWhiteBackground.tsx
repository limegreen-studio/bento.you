"use client";

export default function ShadcnWhiteBackground() {
    return (
        <div className="fixed inset-0 -z-50 bg-white dark:bg-zinc-50">
            {/* Optional: Subtle gradient for depth */}
            <div className="absolute inset-0 bg-gradient-to-br from-white to-zinc-50/50" />
        </div>
    );
}
