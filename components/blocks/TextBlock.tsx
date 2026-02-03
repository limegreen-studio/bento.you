import React from 'react';
import { Block } from '@/core/types/block';


interface TextBlockProps {
    block: Block;
}

const TextBlock: React.FC<TextBlockProps> = ({ block }) => {
    const { data } = block;

    return (
        <div className="w-full h-full p-6 rounded-xl flex flex-col justify-between overflow-hidden relative group transition-all duration-200">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-zinc-50 to-zinc-100 dark:from-zinc-800/20 dark:to-zinc-900 rounded-bl-[4rem] -mr-8 -mt-8 opacity-30 pointer-events-none" />

            <h3 className="text-[1.25rem] font-semibold text-foreground tracking-tight relative z-10 mb-2">
                {data.title}
            </h3>
            <p className="text-muted-foreground text-[0.875rem] leading-relaxed relative z-10">
                {data.text}
            </p>
        </div>
    );
}

export default TextBlock;
