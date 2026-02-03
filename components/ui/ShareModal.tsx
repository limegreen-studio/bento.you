import React, { useState, useEffect } from 'react';
import { X, Check, Copy, Twitter, Linkedin, MessageCircle } from 'lucide-react';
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

    const shareData = {
        title: `Check out ${username}'s Bento`,
        text: bio || `Check out ${username}'s Bento page!`,
        url: url
    };

    const handleShare = (platform: 'twitter' | 'linkedin' | 'whatsapp') => {
        let shareUrl = '';
        const text = encodeURIComponent(shareData.text);
        const link = encodeURIComponent(shareData.url);

        switch (platform) {
            case 'twitter':
                shareUrl = `https://twitter.com/intent/tweet?text=${text}&url=${link}`;
                break;
            case 'linkedin':
                shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${link}`;
                break;
            case 'whatsapp':
                shareUrl = `https://wa.me/?text=${text}%20${link}`;
                break;
        }

        window.open(shareUrl, '_blank', 'width=600,height=400');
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

                {/* Header */}
                <div className="flex items-center justify-center relative">
                    <h3 className="text-[1rem] font-semibold text-foreground">Share Profile</h3>
                    <TextureButtonWrapper
                        onClick={onClose}
                        variant="secondary"
                        size="icon"
                        className="absolute right-0"
                    >
                        <X className="w-5 h-5" />
                    </TextureButtonWrapper>
                </div>

                {/* Preview Card */}
                <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-zinc-100 dark:bg-zinc-800 p-6 flex flex-col items-center justify-center text-center text-foreground shadow-lg group">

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

                {/* Main Copy Link Action */}
                <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2 p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 border border-border">
                        <div className="flex-1 min-w-0 px-2">
                            <p className="text-[0.75rem] text-muted-foreground truncate font-mono">
                                {url.replace(/^https?:\/\//, '')}
                            </p>
                        </div>
                        <TextureButtonWrapper
                            onClick={handleCopy}
                            variant={copied ? 'secondary' : 'primary'}
                            className="text-[0.75rem] font-semibold"
                        >
                            {copied ? 'Copied!' : 'Copy'}
                        </TextureButtonWrapper>
                    </div>
                </div>

                {/* Social Share Grid */}
                <div className="grid grid-cols-3 gap-3">
                    <div className="flex flex-col items-center gap-2">
                        <TextureButtonWrapper
                            onClick={() => handleShare('twitter')}
                            variant="secondary"
                            size="icon"
                            className="bg-black text-white hover:scale-110"
                        >
                            <Twitter className="w-4 h-4" />
                        </TextureButtonWrapper>
                        <span className="text-[0.625rem] font-medium text-muted-foreground">Twitter</span>
                    </div>

                    <div className="flex flex-col items-center gap-2">
                        <TextureButtonWrapper
                            onClick={() => handleShare('whatsapp')}
                            variant="secondary"
                            size="icon"
                            className="bg-[#25D366] text-white hover:scale-110"
                        >
                            <MessageCircle className="w-4 h-4" />
                        </TextureButtonWrapper>
                        <span className="text-[0.625rem] font-medium text-muted-foreground">WhatsApp</span>
                    </div>

                    <div className="flex flex-col items-center gap-2">
                        <TextureButtonWrapper
                            onClick={() => handleShare('linkedin')}
                            variant="secondary"
                            size="icon"
                            className="bg-[#0077b5] text-white hover:scale-110"
                        >
                            <Linkedin className="w-4 h-4" />
                        </TextureButtonWrapper>
                        <span className="text-[0.625rem] font-medium text-muted-foreground">LinkedIn</span>
                    </div>
                </div>

            </div>
        </div>
    );
};
