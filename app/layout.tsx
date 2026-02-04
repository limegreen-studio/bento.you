import type { Metadata } from "next";
import { ClerkProvider } from '@clerk/nextjs';
import AuthSync from "@/components/auth/AuthSync";
import { ThemeProvider } from "@/components/theme-provider";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Toaster } from "@/components/ui/sonner";
import Script from "next/script";

import { Geist, Geist_Mono, Caveat } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://bento-you.vercel.app'),
  title: {
    default: "bento.you - Open Source Link in Bio | Free Bento Grid Profile",
    template: "%s | bento.you"
  },
  description: "Create your free link-in-bio with bento.you - the open source alternative to Linktree & Bento.me. Build beautiful Bento grids with drag-and-drop blocks. 100% free, no limits.",
  keywords: [
    "link in bio",
    "bento grid",
    "bento.me alternative",
    "linktree alternative",
    "open source link in bio",
    "free link in bio",
    "social media bio link",
    "personal landing page",
    "bio link tool",
    "link in bio free",
    "bento you",
    "bento.you",
    "link aggregator",
    "profile page builder",
    "one link for everything"
  ],
  authors: [{ name: "bento.you", url: "https://bento-you.vercel.app" }],
  creator: "bento.you",
  publisher: "bento.you",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://bento-you.vercel.app",
    siteName: "bento.you",
    title: "bento.you - Open Source Link in Bio | Free Bento Grid Profile",
    description: "Create your free link-in-bio with bento.you - the open source alternative to Linktree & Bento.me. Build beautiful Bento grids with drag-and-drop blocks. 100% free, no limits.",
    images: [
      {
        url: "/bento-you.png",
        width: 1200,
        height: 630,
        alt: "bento.you - Open Source Link in Bio"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "bento.you - Open Source Link in Bio",
    description: "Create your free link-in-bio with bento.you. Open source alternative to Linktree & Bento.me. Build beautiful Bento grids. 100% free.",
    images: ["/bento-you.png"],
    creator: "@justinbenito"
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/bento-you.ico' },
      { url: '/bento-you.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/bento-you.ico',
    apple: '/bento-you.png',
  },
  manifest: '/site.webmanifest',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <head>
          <Script
            strategy="afterInteractive"
            src="https://www.googletagmanager.com/gtag/js?id=G-T7KF6D8N3W"
          />
          <Script
            id="google-analytics"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', 'G-T7KF6D8N3W');
              `,
            }}
          />
        </head>
        <body
          className={`${geistSans.variable} ${geistMono.variable} ${caveat.variable} antialiased`}
        >
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem={false}
            disableTransitionOnChange
            forcedTheme="light"
          >
            <SmoothScroll>
              <AuthSync />
              {children}
              <Toaster position="top-center" richColors />
            </SmoothScroll>
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
