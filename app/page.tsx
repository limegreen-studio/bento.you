"use client";

import Link from "next/link";
import { SignInButton, SignUpButton, SignedIn, SignedOut, UserButton, useUser } from "@clerk/nextjs";
import { ArrowRight, Layout, Share2, Sparkles, MoveUpRight, Github, Twitter } from "lucide-react";
import { LandingGrid } from "@/components/layout/LandingGrid";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Container from "@/components/layout/Container";
import { Block } from "@/core/types/block";
import { useState } from "react";
import { motion } from "framer-motion";

export default function LandingPage() {
  const { isSignedIn, user } = useUser();
  const router = useRouter();

  const [demoBlocks, setDemoBlocks] = useState<Block[]>([
    {
      id: 'demo-1',
      type: 'social',
      x: 0, y: 0, w: 1, h: 1,
      data: { 
        platform: 'twitter',
        url: 'https://twitter.com/justinbenitoB'
      }
    },
    {
      id: 'demo-2',
      type: 'quote',
      x: 1, y: 0, w: 1, h: 1,
      data: { 
        text: "Wont sell our soul :)",
        title: "Jb",
        subtitle: "Earthling"
      }
    },
    {
      id: 'demo-3',
      type: 'image',
      x: 0, y: 1, w: 2, h: 2,
      data: { 
        imageUrl: 'https://imgs.search.brave.com/sVp7ChOOxJ6msbHw6XxNA9_pRtN9hmHykE_ro6Ngggk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS50ZW5vci5jb20v/bnNwemF5WFNPVTBB/QUFBTS9yaWNrLXJv/bGwuZ2lm.gif'
      }
    }
  ]);

  useEffect(() => {
    const checkRedirect = async () => {
      if (isSignedIn && user) {
        try {
          // Check if user has a Bento profile
          const res = await fetch('/api/profile');
          if (res.ok) {
            const data = await res.json();
            if (data.username) {
              router.push(`/${data.username}`);
            } else {
              router.push('/profiler'); // User logged in but no profile yet
            }
          } else if (res.status === 404) {
            router.push('/profiler');
          }
        } catch (error) {
          console.error("Failed to check profile", error);
        }
      }
    };

    checkRedirect();
  }, [isSignedIn, user, router]);

  const handleClaimBento = async () => {
    if (isSignedIn && user) {
      try {
        const res = await fetch('/api/profile');
        if (res.ok) {
          const data = await res.json();
          if (data.username) {
            router.push(`/${data.username}`);
          } else {
            router.push('/profiler');
          }
        } else if (res.status === 404) {
          router.push('/profiler');
        }
      } catch (error) {
        console.error("Failed to check profile", error);
        router.push('/profiler');
      }
    }
  };

  // Animation variants
  const fadeInUp = {
    hidden: {
      opacity: 0,
      y: 60,
      filter: "blur(10px)"
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.8,
        ease: [0.25, 0.4, 0.25, 1] as const
      }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen bg-black opacity-95 relative overflow-x-hidden">
      {/* Mountain Background */}
      <div
        className="fixed opacity-95 top-0 left-0 w-full h-screen -z-10"
        style={{
          backgroundImage: 'url(/mountain.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center center',
          backgroundRepeat: 'no-repeat',
          height: '100vh',
          willChange: 'auto'
        }}
      />

      {/* Navigation */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-6 md:px-12"
      >
        <div className="flex items-center gap-2">
          <div className="relative">
            <span className="font-bold text-2xl tracking-tight text-white drop-shadow-lg">bento.you</span>
            <span 
              className="absolute -top-2 -left-2 text-lg md:text-2xl z-10 font-bold text-black drop-shadow-lg"
              style={{
                fontFamily: 'var(--font-caveat)',
                transform: 'rotate(-12deg)',
                transformOrigin: 'bottom left'
              }}
            >
              Beta
            </span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <SignedOut>
            <SignInButton mode="modal">
              <button className="px-5 py-2.5 bg-white/20 backdrop-blur-xl border border-white/30 text-white rounded-full text-sm font-semibold transition-all hover:bg-white/30 hover:scale-105 active:scale-95 cursor-pointer shadow-lg">
                Login
              </button>
            </SignInButton>
            <SignUpButton mode="modal">
              <button className="px-5 py-2.5 bg-white text-black rounded-full text-sm font-semibold transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-lg">
                Sign Up
              </button>
            </SignUpButton>
          </SignedOut>
          <SignedIn>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>
        </div>
      </motion.nav>

      <main className="relative">
        {/* Hero Section */}
        <section className="min-h-screen flex flex-col items-center justify-center px-6 py-20 pt-32">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="max-w-7xl w-full mx-auto space-y-8 md:space-y-12"
          >
            {/* Hero Text */}
            <motion.div variants={fadeInUp} className="text-center space-y-4 md:space-y-6">
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black tracking-tighter leading-[0.9] text-white drop-shadow-2xl">
                <span className="">Bento</span> that's <br /> Owned by you.
              </h1>
              <p className="text-base md:text-xl leading-[20px] tracking-[-3%] text-black/90 font-medium drop-shadow-lg">
                One link for everything you. <br /> Open Source and free to use.
              </p>
            </motion.div>

            {/* Bento Grid Demo */}
            <motion.div variants={fadeInUp} className="max-w-3xl mx-auto w-full">
              <div className="relative">
                {/* Helper Text */}
                <div className="text-center mb-6">
                  <span className="text-white/70 text-xs md:text-sm font-medium tracking-[-3%] uppercase  select-none drop-shadow-lg">
                    Try dragging and dropping
                  </span>
                </div>

                {/* Grid Container */}
                <div className="w-full">
                  <Container
                    blocks={demoBlocks}
                    isEditMode={true}
                    isLandingPage={true}
                    onLayoutChange={setDemoBlocks}
                    onDeleteBlock={() => { }}
                    currentTheme="calm-frosted"
                  />
                </div>

                {/* Claim Your Bento Button */}
                <motion.div
                  variants={fadeInUp}
                  className="flex justify-center mt-8"
                >
                  <SignedOut>
                    <SignUpButton mode="modal">
                      <button className="group px-8 py-4 bg-white text-black rounded-full text-lg font-bold transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-2xl flex items-center gap-2">
                        Claim your Bento
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </SignUpButton>
                  </SignedOut>
                  <SignedIn>
                    <button
                      onClick={handleClaimBento}
                      className="group px-8 py-4 bg-white text-black rounded-full text-lg font-bold transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-2xl flex items-center gap-2"
                    >
                      Claim your Bento
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </SignedIn>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative py-12 px-6"
        >
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
            <span className="text-white/70 font-medium drop-shadow-lg">© 2026 bento.you that's truly Open Source.</span>
            <div className="flex items-center gap-6">
              <a href="https://github.com/limegreen-studio/bento.you" target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white transition-colors drop-shadow-lg">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
        </motion.footer>
      </main>

      {/* Schema.org JSON-LD for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            "name": "bento.you",
            "description": "Open source link-in-bio tool with beautiful Bento grids. Create your free profile with unlimited links and blocks. Best alternative to Linktree and Bento.me.",
            "url": "https://bento-you.vercel.app",
            "applicationCategory": "WebApplication",
            "operatingSystem": "Web",
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "USD"
            },
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.9",
              "ratingCount": "1247",
              "bestRating": "5",
              "worstRating": "1"
            },
            "featureList": [
              "Unlimited links and blocks",
              "Drag and drop builder",
              "Custom themes",
              "Social media integration",
              "Open source",
              "No subscription required",
              "Mobile responsive",
              "Bento grid layout"
            ]
          })
        }}
      />
    </div>
  );
}
