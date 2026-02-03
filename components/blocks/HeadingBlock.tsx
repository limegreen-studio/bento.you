import React from 'react';
import { Block } from '@/core/types/block';

interface HeadingBlockProps {
    block: Block;
}

const HeadingBlock: React.FC<HeadingBlockProps> = ({ block }) => {
    const { data } = block;

    return (
        <div className="w-full h-full p-6 flex items-center justify-center text-center transition-all duration-200">
            <h2 className="text-[1.5rem] md:text-[1.875rem] font-semibold text-foreground leading-tight tracking-tight">
                {data.title}
            </h2>
        </div>
    );
}

export default HeadingBlock;
