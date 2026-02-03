
import React from 'react';
import { Block } from '@/core/types/block';
import { Quote } from 'lucide-react';

interface QuoteBlockProps {
    block: Block;
}

const QuoteBlock: React.FC<QuoteBlockProps> = ({ block }) => {
    const { data, h } = block;
    
    // More lines for taller blocks, less on mobile
    const lineClamp = h === 2 ? 'line-clamp-1 md:line-clamp-6' : 'line-clamp-1 md:line-clamp-3';

    return (
        <div className="w-full h-full rounded-xl p-6 flex flex-col justify-between hover:shadow-md transition-shadow duration-200">
            <div className="flex-1">
                <Quote className="w-6 h-6 text-foreground mb-3 fill-current" />
                <p className={`text-[1.125rem] md:text-[1.25rem] font-serif font-medium leading-snug text-foreground ${lineClamp}`}>
                    "{data.text || "The details are not the details. They make the design."}"
                </p>
            </div>
            <div className="flex items-center gap-3 mt-4 flex-shrink-0">
                <div className="min-w-0">
                    <p className="text-[0.875rem] font-semibold truncate text-foreground">{data.title || "Author Name"}</p>
                    <p className="text-[0.75rem] text-muted-foreground truncate">{data.subtitle || "Role / Title"}</p>
                </div>
            </div>
        </div>
    );
};

export default QuoteBlock;
