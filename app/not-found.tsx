'use client';

import Link from 'next/link';
import { TextureButtonWrapper } from '@/components/ui/TextureButtonWrapper';

export default function NotFound() {
    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex flex-col items-center justify-center p-4 text-center">
            <div className="space-y-6 max-w-md">
                {/* Animated 404 Mascot/Icon */}
                <div className="relative w-32 h-32 mx-auto">
                    <div className="absolute inset-0 bg-blue-500/20 rounded-full animate-pulse" />
                    <div className="absolute inset-0 flex items-center justify-center text-6xl animate-bounce">
                        🍱
                    </div>
                </div>

                <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-5xl">
                    Bento not found
                </h1>

                <p className="text-lg leading-[20px] tracking-tighter text-zinc-600 dark:text-zinc-400">
                   <span className='font-bold'>Oops!</span> It seems like this Bento box is empty. <br /> The user you are looking for doesn't exist
                </p>

                <div className="pt-6 mx-20 md:mx-32 my-1 items-center flex justify-center">
                    <TextureButtonWrapper
                        variant="primary"
                        className=""
                        onClick={() => window.location.href = '/profiler'}
                    >
                        Claim your own Bento
                    </TextureButtonWrapper>
                </div>

                <div className="pt-12">
                    <p className="text-sm text-zinc-400">
                        Lost? <Link href="/" className="underline hover:text-zinc-900 dark:hover:text-white">Go home</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
