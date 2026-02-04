import React, { useMemo, useCallback, useState } from 'react';
import { Block } from '@/core/types/block';
import BlockRenderer from '@/components/blocks/BlockRenderer';
import { X, LayoutTemplate, Square, LayoutGrid } from 'lucide-react';
import RGL, { Layout as RGLLayout } from 'react-grid-layout';
import WidthProvider from './WidthProvider';
import { motion } from 'framer-motion';
import { MouseTrackingContainer } from './MouseTrackingContainer';
import { TextureButtonWrapper } from '@/components/ui/TextureButtonWrapper';
import { ThemeId } from '@/components/ui/SettingsMenu';

// Force import of Responsive from the library, handling various module formats
let Responsive: any;

try {
    if (RGL && (RGL as any).Responsive) {
        Responsive = (RGL as any).Responsive;
    }
    else if (RGL && (RGL as any).default && (RGL as any).default.Responsive) {
        Responsive = (RGL as any).default.Responsive;
    }
} catch (e) {
    console.error("Failed to load ReactGridLayout", e);
}

if (!Responsive) {
    try {
        const { Responsive: NamedResponsive } = require('react-grid-layout');
        Responsive = NamedResponsive;
    } catch (e) {
        console.warn("Could not require react-grid-layout named export", e);
    }
}

if (!Responsive) {
    Responsive = ({ children }: { children: React.ReactNode }) => <div>{children}</div>;
}

// Use our custom WidthProvider
const ResponsiveGridLayout: any = WidthProvider(Responsive);

interface RGLLayoutItem {
    i: string;
    x: number;
    y: number;
    w: number;
    h: number;
    minW?: number;
    maxW?: number;
    minH?: number;
    maxH?: number;
    static?: boolean;
}

interface ContainerProps {
    blocks: Block[];
    isEditMode: boolean;
    onDeleteBlock: (id: string) => void;
    onLayoutChange: (blocks: Block[]) => void;
    isLandingPage?: boolean;
    currentTheme?: ThemeId;
}

const Container: React.FC<ContainerProps> = ({ blocks, isEditMode, onDeleteBlock, onLayoutChange, isLandingPage = false, currentTheme }) => {
    const [currentBreakpoint, setCurrentBreakpoint] = useState<string>('lg');
    const currentBreakpointRef = React.useRef<string>('lg');
    const [touchedBlockId, setTouchedBlockId] = useState<string | null>(null);
    const touchTimeoutRef = React.useRef<NodeJS.Timeout | null>(null);
    const [longPressedBlockId, setLongPressedBlockId] = useState<string | null>(null);
    const longPressTimeoutRef = React.useRef<NodeJS.Timeout | null>(null);
    const [isDraggingEnabled, setIsDraggingEnabled] = useState<boolean>(false);

    // Theme-based block styling
    const getBlockClassName = () => {
        switch(currentTheme) {
            case 'dither':
                return 'bg-zinc-900/80 dark:bg-zinc-900/80';
            case 'calm-frosted':
                return 'bg-white/25 backdrop-blur-[40px] saturate-[180%] border border-white/30 shadow-[0_8px_32px_rgba(0,0,0,0.1),inset_0_1px_0_rgba(255,255,255,0.8),inset_0_-1px_0_rgba(255,255,255,0.2)]';
            case 'shadcn-white':
                return 'bg-white border border-zinc-200 shadow-sm';
            default:
                return 'bg-white dark:bg-zinc-900';
        }
    };

    const handleBreakpointChange = useCallback((newBreakpoint: string) => {
        currentBreakpointRef.current = newBreakpoint;
        setCurrentBreakpoint(newBreakpoint);
    }, []);

    // Helper to get initial layout or fallback
    const getLayout = (block: Block, type: 'desktop' | 'mobile') => {
        if (block.layouts?.[type]) {
            return { ...block.layouts[type], i: block.id };
        }
        // Fallback: If no specific layout, use global x,y but clamp width for mobile
        return {
            i: block.id,
            x: block.x || 0,
            y: block.y || 0,
            w: type === 'mobile' ? Math.min(block.w, 2) : block.w, // Ensure mobile width doesn't exceed 2
            h: block.h
        };
    };

    // Prepare separate layouts for RGL
    const layouts = useMemo(() => {
        return {
            lg: blocks.map(b => ({ ...getLayout(b, 'desktop'), static: !isEditMode })),
            md: blocks.map(b => ({ ...getLayout(b, 'desktop'), static: !isEditMode })),
            sm: blocks.map(b => ({ ...getLayout(b, 'mobile'), static: !isEditMode })),
            xs: blocks.map(b => ({ ...getLayout(b, 'mobile'), static: !isEditMode })),
            xxs: blocks.map(b => ({ ...getLayout(b, 'mobile'), static: !isEditMode })),
        };
    }, [blocks, isEditMode]);

    const handleLayoutChange = useCallback((currentLayout: RGLLayoutItem[], allLayouts: any) => {
        // We only want to update the blocks if there's a meaningful change
        // to avoid infinite loops.

        const breakpoint = currentBreakpointRef.current; // Use Ref to access latest breakpoint immediately

        const newBlocks = blocks.map(block => {
            const blockId = block.id;

            // Find this block in the CURRENT layout to get the latest position
            const activeItem = currentLayout.find(l => l.i === blockId);

            // Existing layouts serve as base
            const defaultDesktop = block.layouts?.desktop || { x: block.x, y: block.y, w: block.w, h: block.h };
            const defaultMobile = block.layouts?.mobile || { x: 0, y: 0, w: Math.min(block.w, 2), h: block.h };

            let newDesktopLayout = defaultDesktop;
            let newMobileLayout = defaultMobile;

            if (activeItem) {
                // If the current breakpoint is a mobile one, update the mobile layout
                if (['xs', 'xxs', 'sm'].includes(breakpoint)) {
                    newMobileLayout = {
                        x: activeItem.x,
                        y: activeItem.y,
                        w: activeItem.w,
                        h: activeItem.h
                    };
                }
                // Otherwise (lg, md), update the desktop layout
                else {
                    newDesktopLayout = {
                        x: activeItem.x,
                        y: activeItem.y,
                        w: activeItem.w,
                        h: activeItem.h
                    };
                }
            }

            return {
                ...block,
                // Update top-level props to match DESKTOP for consistency (or whichever is active, but desktop is safer default)
                x: newDesktopLayout.x,
                y: newDesktopLayout.y,
                w: newDesktopLayout.w,
                h: newDesktopLayout.h,
                layouts: {
                    desktop: newDesktopLayout,
                    mobile: newMobileLayout
                }
            };
        });

        // Simple deep equality check or JSON stringify to prevent loops if nothing changed
        if (JSON.stringify(newBlocks) !== JSON.stringify(blocks)) {
            onLayoutChange(newBlocks);
        }
    }, [blocks, onLayoutChange]); // Removed currentBreakpoint dependency entirely as we use ref

    const handleResize = (id: string, w: number, h: number) => {
        // Only update the layout for the CURRENT breakpoint
        const isMobile = ['xs', 'xxs', 'sm'].includes(currentBreakpoint);

        const newBlocks = blocks.map(block => {
            if (block.id === id) {
                const currentDesktop = block.layouts?.desktop || { x: block.x, y: block.y, w: block.w, h: block.h };
                const currentMobile = block.layouts?.mobile || { x: 0, y: 0, w: Math.min(block.w, 2), h: block.h };

                if (isMobile) {
                    // Only update mobile layout
                    return {
                        ...block,
                        layouts: {
                            desktop: currentDesktop, // Keep desktop unchanged
                            mobile: { ...currentMobile, w: Math.min(w, 2), h } // Update mobile only
                        }
                    };
                } else {
                    // Only update desktop layout
                    return {
                        ...block,
                        w, h, // Update top-level for desktop consistency
                        layouts: {
                            desktop: { ...currentDesktop, w, h }, // Update desktop only
                            mobile: currentMobile // Keep mobile unchanged
                        }
                    };
                }
            }
            return block;
        });
        onLayoutChange(newBlocks);
    };

    // Track which blocks have been rendered to prevent re-animation on prop updates (like isEditMode toggle)
    const renderedBlocksRef = React.useRef<Set<string>>(new Set());

    // Update the set of rendered blocks whenever the blocks array changes
    React.useEffect(() => {
        blocks.forEach(b => renderedBlocksRef.current.add(b.id));
    }, [blocks]);

    // Auto-scroll refs
    const scrollIntervalRef = React.useRef<NodeJS.Timeout | null>(null);
    const scrollVelocityRef = React.useRef<number>(0);
    const scrollContainerRef = React.useRef<Element | Window | null>(null);

    // Haptic feedback helper
    const vibrate = () => {
        if (typeof window !== 'undefined' && window.navigator && window.navigator.vibrate) {
            window.navigator.vibrate(10);
        }
    };

    const stopAutoScroll = () => {
        if (scrollIntervalRef.current) {
            clearInterval(scrollIntervalRef.current);
            scrollIntervalRef.current = null;
        }
        scrollVelocityRef.current = 0;
        scrollContainerRef.current = null;
    };

    const startAutoScroll = () => {
        if (scrollIntervalRef.current) return;

        scrollIntervalRef.current = setInterval(() => {
            const velocity = scrollVelocityRef.current;
            const container = scrollContainerRef.current;

            if (velocity === 0 || !container) return;

            if (container instanceof Window) {
                container.scrollBy(0, velocity);
            } else {
                (container as Element).scrollTop += velocity;
            }
        }, 16); // ~60fps
    };

    // Cleanup touch timeouts on unmount
    React.useEffect(() => {
        return () => {
            if (touchTimeoutRef.current) {
                clearTimeout(touchTimeoutRef.current);
            }
            if (longPressTimeoutRef.current) {
                clearTimeout(longPressTimeoutRef.current);
            }
        };
    }, []);

    // Determine if dragging should be enabled based on device type
    const isMobileBreakpoint = ['xs', 'xxs', 'sm'].includes(currentBreakpoint);
    const shouldEnableDragging = isEditMode && (!isMobileBreakpoint || isDraggingEnabled);

    return (
        <div className={`w-full mx-auto p-4 md:p-8 mb-32 ${currentTheme === 'calm-frosted' ? 'calm-frosted-theme' : currentTheme === 'dither' ? 'dither-theme' : 'shadcn-white-theme'}`}>
            <ResponsiveGridLayout
                className="layout"
                layouts={layouts}
                breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
                cols={{ lg: 4, md: 4, sm: 2, xs: 2, xxs: 2 }}
                rowHeight={160}
                margin={[16, 16]}
                containerPadding={[0, 0]}
                isDraggable={shouldEnableDragging}
                isResizable={false}
                onLayoutChange={handleLayoutChange}
                onBreakpointChange={handleBreakpointChange}
                onDragStart={vibrate}
                onDragStop={() => {
                    vibrate();
                    stopAutoScroll();
                    // Reset dragging enabled state on mobile
                    if (isMobileBreakpoint) {
                        setIsDraggingEnabled(false);
                    }
                }}
                onDrag={(_layout: RGLLayoutItem[], _oldItem: RGLLayoutItem, _newItem: RGLLayoutItem, _placeholder: RGLLayoutItem, e: MouseEvent, _element: HTMLElement) => {
                    if (!e) return;

                    const EDGE_THRESHOLD = 200;
                    const MAX_SPEED = 20; // Max pixels per frame
                    const clientY = e.clientY;

                    let velocity = 0;
                    let container: Element | Window | null = null;

                    const target = e.target as HTMLElement;
                    // Find the scrollable container wrapper
                    const scrollWrapper = target.closest('[data-lenis-prevent]');

                    let useWindowScroll = true;

                    if (scrollWrapper) {
                        const style = window.getComputedStyle(scrollWrapper);
                        // interactive preview mode uses overflow-y: auto/scroll
                        if (style.overflowY === 'auto' || style.overflowY === 'scroll') {
                            useWindowScroll = false;
                            container = scrollWrapper;

                            const rect = scrollWrapper.getBoundingClientRect();
                            const relativeY = clientY - rect.top;

                            // Scroll down if near bottom
                            if (rect.bottom - clientY < EDGE_THRESHOLD) {
                                velocity = MAX_SPEED * ((EDGE_THRESHOLD - (rect.bottom - clientY)) / EDGE_THRESHOLD); // Smooth acceleration
                                velocity = Math.max(velocity, 2); // Min speed
                            }
                            // Scroll up if near top
                            else if (relativeY < EDGE_THRESHOLD) {
                                velocity = -(MAX_SPEED * ((EDGE_THRESHOLD - relativeY) / EDGE_THRESHOLD));
                                velocity = Math.min(velocity, -2);
                            }
                        }
                    }

                    if (useWindowScroll) {
                        container = window;
                        // Scroll down if near bottom of window
                        if (window.innerHeight - clientY < EDGE_THRESHOLD) {
                            velocity = MAX_SPEED * ((EDGE_THRESHOLD - (window.innerHeight - clientY)) / EDGE_THRESHOLD);
                            velocity = Math.max(velocity, 2);
                        }
                        // Scroll up if near top of window
                        else if (clientY < EDGE_THRESHOLD) {
                            velocity = -(MAX_SPEED * ((EDGE_THRESHOLD - clientY) / EDGE_THRESHOLD));
                            velocity = Math.min(velocity, -2);
                        }
                    }

                    // Update refs
                    if (velocity !== 0) {
                        scrollVelocityRef.current = velocity;
                        scrollContainerRef.current = container;
                        startAutoScroll();
                    } else {
                        stopAutoScroll();
                    }
                }}
                useCSSTransforms={true}
                compactType="vertical"
                preventCollision={false}
                // Explicitly use the drag handle class to avoid conflicts with child elements
                draggableHandle=".grid-drag-handle"
            >
                {blocks.map((block, index) => {
                    // Check if we've seen this block before
                    const hasAnimated = renderedBlocksRef.current.has(block.id);
                    
                    // Get current layout for this block from the layouts object
                    const isMobile = ['xs', 'xxs', 'sm'].includes(currentBreakpoint);
                    const currentLayout = isMobile 
                        ? (block.layouts?.mobile || { w: Math.min(block.w, 2), h: block.h })
                        : (block.layouts?.desktop || { w: block.w, h: block.h });

                    return (
                        <div
                            key={block.id}
                            className={`relative group/container bg-transparent !overflow-visible transition-none ${
                                touchedBlockId === block.id ? 'z-[200]' : 'hover:z-50'
                            }`}
                            onTouchStart={(e) => {
                                if (isEditMode) {
                                    // Check if touch started on resize button or delete button
                                    const target = e.target as HTMLElement;
                                    if (target.closest('.resize-controls') || target.closest('button')) {
                                        return; // Don't trigger long press for button touches
                                    }

                                    // Show resize buttons
                                    if (touchTimeoutRef.current) {
                                        clearTimeout(touchTimeoutRef.current);
                                    }
                                    setTouchedBlockId(block.id);
                                    touchTimeoutRef.current = setTimeout(() => {
                                        setTouchedBlockId(null);
                                    }, 2000); // 2 seconds timeout

                                    // Start long press timer for drag enable on mobile (only if NOT landing page)
                                    if (isMobileBreakpoint && !isLandingPage) {
                                        if (longPressTimeoutRef.current) {
                                            clearTimeout(longPressTimeoutRef.current);
                                        }
                                        longPressTimeoutRef.current = setTimeout(() => {
                                            setIsDraggingEnabled(true);
                                            vibrate(); // Haptic feedback when drag is enabled
                                        }, 500); // 500ms long press
                                    }
                                }
                            }}
                            onTouchEnd={() => {
                                if (isEditMode && !isLandingPage && isMobileBreakpoint) {
                                    // Clear long press timer if touch ends before 500ms
                                    if (longPressTimeoutRef.current) {
                                        clearTimeout(longPressTimeoutRef.current);
                                    }
                                }
                            }}
                            onTouchMove={() => {
                                if (isEditMode && !isLandingPage && isMobileBreakpoint) {
                                    // Clear long press if finger moves (not a long press, it's a scroll)
                                    if (!isDraggingEnabled && longPressTimeoutRef.current) {
                                        clearTimeout(longPressTimeoutRef.current);
                                    }
                                }
                            }}
                        >

                            {/* Collision/Placement Indicator (Active only when dragging ideally, but simple dash border acts as one too) */}
                            {isEditMode && !isLandingPage && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="absolute inset-0 border-2 border-indigo-500/50 rounded-xl pointer-events-none z-0"
                                />
                            )}

                            {/* DRAG HANDLE OVERLAY: Only visible in edit mode and active when dragging is enabled on mobile. */}
                            {isEditMode && (
                                <div className={`grid-drag-handle absolute inset-0 z-20 rounded-xl transition-colors ${
                                    shouldEnableDragging
                                        ? 'cursor-move group-hover/container:bg-white/5'
                                        : isMobileBreakpoint
                                            ? 'cursor-default'
                                            : 'cursor-move group-hover/container:bg-white/5'
                                }`}>
                                    {/* Visual indicator for long press on mobile */}
                                    {isMobileBreakpoint && isDraggingEnabled && (
                                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-medium text-white pointer-events-none">
                                            Drag Mode
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Block Content with Animation */}
                            <motion.div
                                initial={hasAnimated ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: hasAnimated ? 0 : index * 0.05 }}
                                className="w-full h-full"
                            >
                                <div className="absolute -inset-[2px] rounded-[2rem] blur opacity-25 group-hover/container:opacity-60 transition duration-500 pointer-events-none -z-10"></div>

                                {currentTheme === 'dither' ? (
                                    <MouseTrackingContainer enabled={true} className="w-full h-full" blockClassName={getBlockClassName()}>
                                        <div className={`w-full h-full transition-all duration-300 ${isEditMode && !isLandingPage ? 'opacity-90 scale-[0.98]' : ''} rounded-xl overflow-hidden select-none`}>
                                            <BlockRenderer block={block} currentTheme={currentTheme} />
                                        </div>
                                    </MouseTrackingContainer>
                                ) : (
                                    <div className={`w-full h-full transition-all duration-300 ${isEditMode && !isLandingPage ? 'opacity-90 scale-[0.98]' : ''} ${getBlockClassName()} rounded-xl overflow-hidden select-none`}>
                                        <BlockRenderer block={block} currentTheme={currentTheme} />
                                    </div>
                                )}
                            </motion.div>

                            {/* Delete Button - Outside the drag handle for separate clicking */}
                            {isEditMode && !isLandingPage && (
                                <div className="absolute -top-3 -right-3 z-[100]">
                                    <TextureButtonWrapper
                                        onClick={(e) => {
                                            e?.preventDefault();
                                            e?.stopPropagation();
                                            onDeleteBlock(block.id);
                                        }}
                                        variant="danger"
                                        size="icon"
                                        className="opacity-100 transition-all hover:scale-110 cursor-pointer"
                                    >
                                        <X className="w-4 h-4" />
                                    </TextureButtonWrapper>
                                </div>
                            )}

                            {/* Resize Controls - Outside the drag handle */}
                            {isEditMode && (
                                <div
                                    className={`resize-controls absolute -bottom-12 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-1 backdrop-blur-md text-white px-2 py-1.5 rounded-full 2xl transition-opacity duration-200 border ${
                                        touchedBlockId === block.id
                                            ? 'opacity-100'
                                            : 'opacity-0 group-hover/container:opacity-100 delay-300 group-hover/container:delay-0'
                                    } ${
                                        currentTheme === 'calm-frosted'
                                            ? 'bg-black/70 border-black/20'
                                            : 'bg-black/90 dark:bg-zinc-800/90 border-white/10'
                                    }`}
                                    onMouseDown={(e) => e.stopPropagation()}
                                    onTouchStart={(e) => {
                                        e.stopPropagation();
                                        if (touchTimeoutRef.current) {
                                            clearTimeout(touchTimeoutRef.current);
                                        }
                                        setTouchedBlockId(block.id);
                                        touchTimeoutRef.current = setTimeout(() => {
                                            setTouchedBlockId(null);
                                        }, 2000); // Keep visible for 2 seconds after touch
                                    }}
                                    onTouchEnd={(e) => e.stopPropagation()}
                                >
                                    {/* 1x1 Small */}
                                    <button
                                        onClick={() => handleResize(block.id, 1, 1)}
                                        onTouchEnd={(e) => {
                                            e.preventDefault();
                                            e.stopPropagation();
                                            handleResize(block.id, 1, 1);
                                            vibrate();
                                        }}
                                        className={`p-2 rounded-full hover:bg-white/20 active:bg-white/40 transition-colors ${
                                            currentLayout.w === 1 && currentLayout.h === 1
                                                ? 'bg-white/30 text-white'
                                                : currentTheme === 'calm-frosted' ? 'text-white' : 'text-white/70'
                                        }`}
                                        title="Small"
                                    >
                                        <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                            <rect x="2" y="2" width="10" height="10" rx="2" stroke="white" strokeWidth="1.5" fill="none" />
                                        </svg>
                                    </button>

                                    {/* 2x1 Horizontal (Wide) */}
                                    {!(block.type === 'social' && block.data.platform === 'github') && (
                                        <button
                                            onClick={() => handleResize(block.id, 2, 1)}
                                            onTouchEnd={(e) => {
                                                e.preventDefault();
                                                e.stopPropagation();
                                                handleResize(block.id, 2, 1);
                                                vibrate();
                                            }}
                                            className={`p-2 rounded-full hover:bg-white/20 active:bg-white/40 transition-colors ${
                                                currentLayout.w === 2 && currentLayout.h === 1
                                                    ? 'bg-white/30 text-white'
                                                    : currentTheme === 'calm-frosted' ? 'text-white' : 'text-white/70'
                                            }`}
                                            title="Wide"
                                        >
                                            <svg width="20" height="14" viewBox="0 0 20 14" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                                <rect x="2" y="2" width="16" height="10" rx="2" stroke="white" strokeWidth="1.5" fill="none" />
                                            </svg>
                                        </button>
                                    )}

                                    {/* 1x2 Vertical (Tall) */}
                                    <button
                                        onClick={() => handleResize(block.id, 1, 2)}
                                        onTouchEnd={(e) => {
                                            e.preventDefault();
                                            e.stopPropagation();
                                            handleResize(block.id, 1, 2);
                                            vibrate();
                                        }}
                                        className={`p-2 rounded-full hover:bg-white/20 active:bg-white/40 transition-colors ${
                                            currentLayout.w === 1 && currentLayout.h === 2
                                                ? 'bg-white/30 text-white'
                                                : currentTheme === 'calm-frosted' ? 'text-white' : 'text-white/70'
                                        }`}
                                        title="Tall"
                                    >
                                        <svg width="14" height="20" viewBox="0 0 14 20" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                            <rect x="2" y="2" width="10" height="16" rx="2" stroke="white" strokeWidth="1.5" fill="none" />
                                        </svg>
                                    </button>

                                    {/* 2x2 Large */}
                                    <button
                                        onClick={() => handleResize(block.id, 2, 2)}
                                        onTouchEnd={(e) => {
                                            e.preventDefault();
                                            e.stopPropagation();
                                            handleResize(block.id, 2, 2);
                                            vibrate();
                                        }}
                                        className={`p-2 rounded-full hover:bg-white/20 active:bg-white/40 transition-colors ${
                                            currentLayout.w === 2 && currentLayout.h === 2
                                                ? 'bg-white/30 text-white'
                                                : currentTheme === 'calm-frosted' ? 'text-white' : 'text-white/70'
                                        }`}
                                        title="Large"
                                    >
                                        <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                            <rect x="2" y="2" width="16" height="16" rx="2" stroke="white" strokeWidth="1.5" fill="none" />
                                        </svg>
                                    </button>
                                </div>
                            )}
                        </div>
                    )
                })}
            </ResponsiveGridLayout>
        </div>
    );
};

export default Container;
