import React, { useState, useEffect } from 'react';
import { X, Check, Copy } from 'lucide-react';
import { TextureButtonWrapper } from './TextureButtonWrapper';

interface ShareModalProps {
    isOpen: boolean;
    onClose: () => void;
    username: string;
    avatar?: string;
    bio?: string;
}

export const ShareModal: React.FC<ShareModalProps> = ({ isOpen, onClose, username, avatar, bio }) => {
    const [copied, setCopied] = useState(false);
    const [url, setUrl] = useState('');

    useEffect(() => {
        if (typeof window !== 'undefined') {
            setUrl(window.location.href);
        }
    }, []);

    if (!isOpen) return null;

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(url);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error("Failed to copy", err);
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />

            {/* Modal Card */}
            <div className="relative w-full max-w-sm bg-card rounded-xl shadow-2xl ring-1 ring-border overflow-hidden animate-in fade-in zoom-in-95 duration-200 p-6 flex flex-col gap-6">

                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-1 right-4 p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                >
                    <X className="w-5 h-5" />
                </button>

                {/* Preview Card */}
                <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-zinc-100 dark:bg-zinc-800 p-6 flex flex-col items-center justify-center text-center text-foreground shadow-lg group mt-4">

                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />

                    <div className="relative z-10 flex flex-col items-center gap-3">
                        <div className="w-20 h-20 rounded-full bg-white p-1 shadow-xl">
                            <img
                                src={avatar || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop"}
                                alt={username}
                                className="w-full h-full rounded-full object-cover"
                            />
                        </div>
                        <div>
                            <h4 className="font-semibold text-[1.25rem]">@{username}</h4>
                            <p className="text-[0.875rem] text-muted-foreground font-medium max-w-[200px] truncate">
                                {bio || "Designer & Developer"}
                            </p>
                        </div>
                    </div>

                    <div className="absolute bottom-4 left-0 right-0 flex justify-center">
                        <span className="text-[0.625rem] font-semibold uppercase tracking-widest opacity-70">
                            Bento
                        </span>
                    </div>
                </div>

                {/* URL Display */}
                <div className="flex items-center gap-2 p-3 rounded-lg bg-zinc-100 dark:bg-zinc-800 border border-border">
                    <div className="flex-1 min-w-0 px-2">
                        <p className="text-[0.75rem] text-muted-foreground truncate font-mono">
                            {url.replace(/^https?:\/\//, '')}
                        </p>
                    </div>
                </div>

                {/* Copy Button - Centered and Full Width */}
                <TextureButtonWrapper
                    onClick={handleCopy}
                    variant={copied ? 'secondary' : 'primary'}
                    className="w-full text-base font-semibold"
                >
                    {copied ? 'Copied!' : 'Copy'}
                </TextureButtonWrapper>

            </div>
        </div>
    );
};
