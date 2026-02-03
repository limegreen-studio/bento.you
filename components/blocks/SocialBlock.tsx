"use client";

import React from 'react';
import { Block } from '@/core/types/block';
import { Github, Twitter, Linkedin, Youtube, Link as LinkIcon, Instagram } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import dynamic from 'next/dynamic';

interface GitHubCalendarProps {
    username: string;
    transformData?: (data: any[]) => any[];
    blockSize?: number;
    blockMargin?: number;
    colorScheme?: string;
    fontSize?: number;
    hideColorLegend?: boolean;
    hideMonthLabels?: boolean;
    hideTotalCount?: boolean;
    theme?: {
        light: string[];
        dark: string[];
    };
}

const GitHubCalendar = dynamic<GitHubCalendarProps>(async () => {
    try {
        const mod = await import('react-github-calendar');
        // Handle Default Export or Named Export
        const Component = (mod as any).default || (mod as any).GitHubCalendar;
        if (Component) return Component;
        throw new Error("Component not found in module");
    } catch (e) {
        console.error("Failed to load GitHubCalendar", e);
        return () => <div className="w-full h-full flex items-center justify-center text-xs text-zinc-400">Calendar Unavailable</div>;
    }
}, {
    ssr: false,
    loading: () => <div className="w-full h-full bg-zinc-100 dark:bg-zinc-800 animate-pulse rounded-lg" />
});


interface SocialBlockProps {
    block: Block;
    currentTheme?: 'dither' | 'calm-frosted' | 'shadcn-white';
}

const SocialBlock: React.FC<SocialBlockProps> = ({ block, currentTheme = 'shadcn-white' }) => {
    const { data, w, h } = block;

    const isRichCard = data.platform === 'linkedin' && !!data.iconUrl;
    const isGithub = data.platform === 'github';
    const isCalmFrosted = currentTheme === 'calm-frosted';

    // Size helpers
    const isSmall = w === 1 && h === 1;
    const isWide = w >= 2 && h === 1;
    const isLarge = w >= 2 && h >= 2;

    // Extract username from URL or use title
    const extractUsername = (url?: string, platform?: string, title?: string) => {
        // First try to use title if it looks like a username (starts with @)
        if (title && title.startsWith('@')) {
            return title;
        }

        // Try to extract from URL
        if (!url) return title || null;

        try {
            const urlObj = new URL(url);
            const pathParts = urlObj.pathname.split('/').filter(Boolean);
            const hostname = urlObj.hostname.toLowerCase();

            // Handle x.com (Twitter/X's new domain)
            if (hostname.includes('x.com') || hostname.includes('twitter.com')) {
                return pathParts[0] ? `@${pathParts[0]}` : title || null;
            }

            switch (platform) {
                case 'github':
                case 'twitter':
                case 'instagram':
                case 'linkedin':
                    // Usually platform.com/username or platform.com/in/username (LinkedIn)
                    return pathParts[platform === 'linkedin' && pathParts[0] === 'in' ? 1 : 0]
                        ? `@${pathParts[platform === 'linkedin' && pathParts[0] === 'in' ? 1 : 0]}`
                        : title || null;
                case 'youtube':
                    // youtube.com/@channel or youtube.com/c/channel
                    if (pathParts[0] && pathParts[0].startsWith('@')) {
                        return pathParts[0];
                    }
                    return pathParts[0] === 'c' || pathParts[0] === 'channel' ? pathParts[1] : title || null;
                case 'spotify':
                    // spotify.com/artist/name or /user/name
                    return pathParts[1] || title || null;
                default:
                    return title || pathParts[0] || null;
            }
        } catch {
            return title || null;
        }
    };

    const username = extractUsername(data.url, data.platform, data.title);
    const githubUsername = isGithub ? (username?.replace('@', '') || null) : null;

    // Fallback display name if no username extracted
    const displayName = username || (data.title ? data.title : null);

    const selectLastNDays = (contributions: any[], days: number) => {
        const today = new Date();
        const startDate = new Date(today);
        startDate.setDate(today.getDate() - days);

        return contributions.filter((activity: any) => {
            const date = new Date(activity.date);
            return date >= startDate;
        });
    };

    const renderContent = () => {
        // GITHUB CONTRIBUTIONS CARD
        if (isGithub && githubUsername) {
            // Calm Frosted theme - simple centered icon for all sizes
            if (isCalmFrosted) {
                return (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-1.5">
                        <Github className={`${isLarge ? "w-12 h-12" : isWide ? "w-10 h-10" : "w-8 h-8"} text-black`} />
                        {displayName && (
                            <span className={`${isSmall ? "text-[10px]" : "text-xs"} font-medium text-black/80 truncate max-w-[90%]`}>
                                {displayName.startsWith('@') ? displayName : `@${displayName}`}
                            </span>
                        )}
                    </div>
                );
            }

            // Shadcn-white and Dither themes
            if (isSmall) {
                return (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-1 bg-[#0d1117] p-2">
                        <Github className="w-8 h-8 text-white" />
                        {displayName && (
                            <span className="text-[10px] font-medium text-white/90 truncate max-w-full">
                                {displayName.startsWith('@') ? displayName : `@${displayName}`}
                            </span>
                        )}
                    </div>
                );
            }

            // Large (2x2+) - Only show calendar card here
            if (isLarge) {
                return (
                    <div className="w-full h-full flex flex-col p-5 justify-between overflow-hidden relative group bg-[#0d1117]">
                        {/* Background Glow */}
                        <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-zinc-800/20 rotate-45 pointer-events-none group-hover:bg-zinc-800/40 transition-colors" />

                        <div className="flex items-center gap-3 mb-2 relative z-10">
                            <div className="p-2 bg-white/5 rounded-full ">
                                <Github className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <span className="font-bold text-base text-white block">@{githubUsername}</span>
                                <span className="text-xs text-zinc-500">Recent Contributions</span>
                            </div>
                        </div>

                        <div className="flex-1 w-full flex items-center justify-center relative z-10 opacity-90 group-hover:opacity-100 transition-opacity">
                            <GitHubCalendar
                                username={githubUsername}
                                transformData={(data: any[]) => selectLastNDays(data, 180)} // Last 6 months
                                blockSize={14}
                                blockMargin={4}
                                colorScheme="dark"
                                fontSize={14}
                                hideColorLegend
                                hideMonthLabels
                                hideTotalCount
                                theme={{
                                    light: ['#1f2937', '#374151', '#4b5563', '#6b7280', '#9ca3af'],
                                    dark: ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'],
                                }}
                            />
                        </div>
                    </div>
                )
            }

            // Wide size - simple icon with username for shadcn-white and dither
            return (
                <div className="w-full h-full flex flex-col items-center justify-center gap-1.5 bg-[#0d1117]">
                    <Github className="w-10 h-10 text-white" />
                    {displayName && (
                        <span className={`${isSmall ? "text-[10px]" : "text-xs"} font-medium text-white/90 truncate max-w-[90%]`}>
                            {displayName.startsWith('@') ? displayName : `@${displayName}`}
                        </span>
                    )}
                </div>
            );
        }


        // RICH LINKEDIN CARD
        if (isRichCard && isLarge) {
            // Calm Frosted theme - simple centered LinkedIn icon
            if (isCalmFrosted) {
                return (
                    <div className="w-full h-full flex items-center justify-center">
                        <Linkedin className="w-12 h-12 text-black" />
                    </div>
                );
            }

            // Shadcn-white and Dither themes - Rich card
            return (
                <div className="w-full h-full flex flex-col relative group">
                    {/* Banner */}
                    <div className="h-1/3 w-full bg-[#0077b5] absolute top-0 left-0 transition-all group-hover:h-[40%]" />
                    <div className="absolute top-2 right-2 z-10">
                        <Linkedin className="w-5 h-5 text-white/90 drop-md" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 flex flex-col items-center pt-8 px-4 pb-4 mt-4 relative z-0">
                        <div className="relative w-16 h-16 rounded-full overflow-hidden border-[4px] border-white dark:border-zinc-900 sm bg-zinc-100 mb-3 group-hover:scale-110 transition-transform duration-300">
                            <Image
                                src={data.iconUrl!}
                                alt={data.title || "Profile"}
                                fill
                                className="object-cover"
                            />
                        </div>
                        <span className="font-semibold text-[0.875rem] text-foreground truncate max-w-full">
                            {data.title || "User"}
                        </span>
                        <span className="text-[0.75rem] text-muted-foreground font-medium truncate max-w-full mb-auto">
                            Connect on LinkedIn
                        </span>

                        <div className="w-full py-2 rounded-lg bg-[#0077b5]/10 text-[#0077b5] border border-[#0077b5]/20 text-[0.75rem] font-semibold uppercase tracking-wider group-hover:bg-[#0077b5] group-hover:text-white transition-all text-center mt-2">
                            Connect
                        </div>
                    </div>
                </div>
            );
        }

        // INSTAGRAM CARD
        if (data.platform === 'instagram') {
            // Calm Frosted theme - simple centered icon
            if (isCalmFrosted) {
                return (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-1.5">
                        <Instagram className={`${isLarge ? "w-12 h-12" : isWide ? "w-10 h-10" : "w-8 h-8"} text-black`} />
                        {displayName && (
                            <span className={`${isSmall ? "text-[10px]" : "text-xs"} font-medium text-black/80 truncate max-w-[90%]`}>
                                {displayName}
                            </span>
                        )}
                    </div>
                );
            }

            // Shadcn-white and Dither themes - Instagram gradient with white icon
            return (
                <div className="w-full h-full flex flex-col items-center justify-center gap-1.5 relative overflow-hidden bg-gradient-to-br from-[#f09433] via-[#dc2743] to-[#bc1888] p-2">
                    <Instagram className={`${isLarge ? "w-12 h-12" : isWide ? "w-10 h-10" : "w-8 h-8"} text-white`} />
                    {displayName && (
                        <span className={`${isSmall ? "text-[10px]" : "text-xs"} font-medium text-white/90 truncate max-w-full`}>
                            {displayName}
                        </span>
                    )}
                </div>
            );
        }

        // TWITTER / X CARD
        if (data.platform === 'twitter') {
            // Calm Frosted theme - simple centered icon
            if (isCalmFrosted) {
                return (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-1.5">
                        <svg viewBox="0 0 24 24" className={`${isLarge ? "w-12 h-12" : isWide ? "w-10 h-10" : "w-8 h-8"} fill-black`} aria-hidden="true">
                            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                        </svg>
                        {displayName && (
                            <span className={`${isSmall ? "text-[10px]" : "text-xs"} font-medium text-black/80 truncate max-w-[90%]`}>
                                {displayName}
                            </span>
                        )}
                    </div>
                );
            }

            // Shadcn-white and Dither themes - Black background with white X icon
            return (
                <div className="w-full h-full flex flex-col items-center justify-center gap-1.5 bg-black p-2">
                    <svg viewBox="0 0 24 24" className={`${isLarge ? "w-12 h-12" : isWide ? "w-10 h-10" : "w-8 h-8"} fill-white`} aria-hidden="true">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                    {displayName && (
                        <span className={`${isSmall ? "text-[10px]" : "text-xs"} font-medium text-white/90 truncate max-w-full`}>
                            {displayName}
                        </span>
                    )}
                </div>
            );
        }

        // LINKEDIN CARD (non-rich card)
        if (data.platform === 'linkedin' && !isRichCard) {
            // Calm Frosted theme - simple centered icon
            if (isCalmFrosted) {
                return (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-1.5">
                        <Linkedin className={`${isLarge ? "w-12 h-12" : isWide ? "w-10 h-10" : "w-8 h-8"} text-black`} />
                        {displayName && (
                            <span className={`${isSmall ? "text-[10px]" : "text-xs"} font-medium text-black/80 truncate max-w-[90%]`}>
                                {displayName}
                            </span>
                        )}
                    </div>
                );
            }

            // Shadcn-white and Dither themes - LinkedIn blue with white icon
            return (
                <div className="w-full h-full flex flex-col items-center justify-center gap-1.5 bg-[#0077b5] p-2">
                    <Linkedin className={`${isLarge ? "w-12 h-12" : isWide ? "w-10 h-10" : "w-8 h-8"} text-white`} />
                    {displayName && (
                        <span className={`${isSmall ? "text-[10px]" : "text-xs"} font-medium text-white/90 truncate max-w-full`}>
                            {displayName}
                        </span>
                    )}
                </div>
            );
        }

        // SPOTIFY CARD
        if (data.platform === 'spotify') {
            // Calm Frosted theme - simple centered icon
            if (isCalmFrosted) {
                return (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-1.5">
                        <svg viewBox="0 0 24 24" className={`${isLarge ? "w-12 h-12" : isWide ? "w-10 h-10" : "w-8 h-8"} fill-black`} aria-hidden="true">
                            <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S16.6 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                        </svg>
                        {displayName && (
                            <span className={`${isSmall ? "text-[10px]" : "text-xs"} font-medium text-black/80 truncate max-w-[90%]`}>
                                {displayName}
                            </span>
                        )}
                    </div>
                );
            }

            // Shadcn-white and Dither themes - Spotify green with white icon
            return (
                <div className="w-full h-full flex flex-col items-center justify-center gap-1.5 bg-[#1db954] p-2">
                    <svg viewBox="0 0 24 24" className={`${isLarge ? "w-12 h-12" : isWide ? "w-10 h-10" : "w-8 h-8"} fill-white`} aria-hidden="true">
                        <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S16.6 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                    </svg>
                    {displayName && (
                        <span className={`${isSmall ? "text-[10px]" : "text-xs"} font-medium text-white/90 truncate max-w-full`}>
                            {displayName}
                        </span>
                    )}
                </div>
            );
        }

        // YOUTUBE CARD
        if (data.platform === 'youtube') {
            // Calm Frosted theme - simple centered icon
            if (isCalmFrosted) {
                return (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-1.5">
                        <Youtube className={`${isLarge ? "w-12 h-12" : isWide ? "w-10 h-10" : "w-8 h-8"} text-black`} />
                        {displayName && (
                            <span className={`${isSmall ? "text-[10px]" : "text-xs"} font-medium text-black/80 truncate max-w-[90%]`}>
                                {displayName}
                            </span>
                        )}
                    </div>
                );
            }

            // Shadcn-white and Dither themes - YouTube red with white icon
            return (
                <div className="w-full h-full flex flex-col items-center justify-center gap-1.5 bg-[#ff0000] p-2">
                    <Youtube className={`${isLarge ? "w-12 h-12" : isWide ? "w-10 h-10" : "w-8 h-8"} text-white`} />
                    {displayName && (
                        <span className={`${isSmall ? "text-[10px]" : "text-xs"} font-medium text-white/90 truncate max-w-full`}>
                            {displayName}
                        </span>
                    )}
                </div>
            );
        }

        // STANDARD ICONS
        let icon;
        // ... (Keep existing icon logic but simpler)
        if (data.iconUrl) {
            icon = (
                <div className="relative w-8 h-8 rounded-full overflow-hidden bg-white/20 p-0.5">
                    <Image
                        src={data.iconUrl}
                        alt={data.title || "Icon"}
                        width={32}
                        height={32}
                        className="object-contain"
                    />
                </div>
            );
        } else {
            const iconProps = { className: isSmall ? "w-8 h-8" : "w-6 h-6" };
            // Cast to any to avoid distinct union type issues during build if types are stale
            switch (data.platform as any) {
                case 'github': icon = <Github {...iconProps} />; break;
                // Icons for twitter/spotify/instagram handled in custom blocks above, 
                // but kept here for fallbacks or small icons if logic changes
                case 'twitter': icon = (
                    <svg viewBox="0 0 24 24" className={`${iconProps.className} fill-current`} aria-hidden="true">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                ); break;
                case 'linkedin': icon = <Linkedin {...iconProps} />; break;
                case 'youtube': icon = <Youtube {...iconProps} />; break;
                case 'instagram': icon = <Instagram {...iconProps} />; break;
                // ...
                default: icon = <LinkIcon {...iconProps} />;
            }
        }

        // Layout for small blocks (1x1) - Using simpler render for grid consistency
        if (isSmall) {
            return (
                <div className="flex items-center justify-center w-full h-full">
                    {icon}
                </div>
            )
        }

        // Layout for Wide/Large blocks (Generic)
        return (
            <div className={`flex items-center gap-3 ${isLarge ? 'flex-col justify-center text-center p-4' : 'px-4'}`}>
                {icon}
                <span className="font-semibold text-sm truncate max-w-full">
                    {data.title || data.platform || "Link"}
                </span>
                {isLarge && (
                    <span className="text-xs opacity-70 mt-1">Visit Website</span>
                )}
            </div>
        );
    };

    const getBgColor = () => {
        // For calm-frosted theme, use transparent to show frosted glass from Container
        if (isCalmFrosted) {
            return 'bg-transparent border-0 p-0';
        }

        // Special case for GitHub to keep it dark/code-like
        if (isGithub) return 'bg-[#0d1117] text-white';

        if (isRichCard && isLarge) {
            return 'bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-0 overflow-hidden';
        }

        // For shadcn-white and dither themes, these platforms handle their own backgrounds
        if (data.platform === 'instagram' || data.platform === 'twitter' || data.platform === 'linkedin' || data.platform === 'spotify' || data.platform === 'youtube') {
            return 'bg-transparent border-0 p-0 overflow-visible';
        }

        // Generic/Fallback
        if (data.platform === 'generic' || !data.platform) {
            return 'bg-white text-black dark:bg-zinc-900 dark:text-white border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 p-4';
        }

        // Default fallback
        return 'bg-white text-black dark:bg-zinc-900 dark:text-white border border-zinc-200 dark:border-zinc-800';
    };

    return (
        <Link
            href={data.url || '#'}
            target="_blank"
            className={`w-full h-full flex flex-col items-center justify-center gap-2 rounded-xl transition-all duration-200 hover:scale-[1.02] hover:shadow-md ${getBgColor()}`}
        >
            {renderContent()}
        </Link>
    );
}

export default SocialBlock;
