import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Check, Zap, Heart, Lock } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Free Link in Bio Tool 2026 | No Limits, No Subscriptions - bento.you',
  description: 'Get your completely free link-in-bio with bento.you. Unlimited links, beautiful Bento grids, custom themes. No trial, no credit card, no premium tiers. Free forever.',
  keywords: [
    'free link in bio',
    'link in bio free',
    'free bio link tool',
    'link in bio no cost',
    'free linktree alternative',
    'free bento grid',
    'link in bio tool free forever'
  ],
  openGraph: {
    title: 'Free Link in Bio Tool 2026 | bento.you',
    description: 'Completely free link-in-bio with unlimited links and blocks. No subscriptions, no limits.',
    type: 'article',
  }
};

export default function FreeLinkInBioPage() {
  return (
    <div className="min-h-screen bg-white">
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-zinc-200">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <Link href="/" className="inline-flex items-center gap-2 text-zinc-600 hover:text-black transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span className="font-semibold">Back to bento.you</span>
          </Link>
        </div>
      </nav>

      <article className="max-w-4xl mx-auto px-6 py-12">
        <header className="mb-12">
          <div className="text-sm text-purple-600 font-semibold mb-4">FREE TOOL</div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            The Best Free Link in Bio Tool in 2026 (Actually Free)
          </h1>
          <p className="text-xl text-zinc-600 leading-relaxed">
            Most &quot;free&quot; link-in-bio tools hit you with limits and paywalls. bento.you is different - 100% free forever with unlimited links, blocks, and features. No credit card, no trial, no premium tier.
          </p>
        </header>

        <div className="bg-green-50 border-2 border-green-200 rounded-2xl p-6 mb-12">
          <div className="flex items-start gap-3">
            <Check className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
            <div>
              <h2 className="font-bold text-lg mb-2">Yes, It&apos;s Actually Free</h2>
              <p className="text-zinc-700">
                No hidden costs. No &quot;free trial&quot; that converts to paid. No &quot;freemium&quot; model with locked features.
                Every single feature in bento.you is free, and will stay free forever.
              </p>
            </div>
          </div>
        </div>

        <div className="prose prose-lg max-w-none">
          <h2 className="text-3xl font-bold mt-12 mb-6">Why Most &quot;Free&quot; Link in Bio Tools Aren&apos;t Really Free</h2>
          <p>
            You&apos;ve probably seen this before: A tool advertises itself as &quot;free,&quot; you sign up, and then...
          </p>
          <ul>
            <li><strong>Limited links:</strong> &quot;Free plan includes up to 5 links&quot;</li>
            <li><strong>Locked features:</strong> &quot;Custom themes available on Pro plan only&quot;</li>
            <li><strong>Platform branding:</strong> &quot;Remove our logo for $9/month&quot;</li>
            <li><strong>Trial periods:</strong> &quot;Free for 14 days, then $19.99/month&quot;</li>
            <li><strong>Credit card required:</strong> &quot;Enter your card to start your free trial&quot;</li>
          </ul>
          <p>
            This is the &quot;freemium&quot; model, and it&apos;s designed to get you hooked before asking for money.
            <strong> bento.you doesn&apos;t do this</strong>.
          </p>

          <h2 className="text-3xl font-bold mt-12 mb-6">What Makes bento.you Different?</h2>

          <div className="not-prose grid md:grid-cols-3 gap-6 my-8">
            <div className="bg-purple-50 rounded-xl p-6 border border-purple-200">
              <Zap className="w-8 h-8 text-purple-600 mb-3" />
              <h3 className="font-bold text-lg mb-2">No Limits</h3>
              <p className="text-sm text-zinc-600">
                Unlimited links, unlimited blocks, unlimited customization. Use as much as you need.
              </p>
            </div>
            <div className="bg-purple-50 rounded-xl p-6 border border-purple-200">
              <Heart className="w-8 h-8 text-purple-600 mb-3" />
              <h3 className="font-bold text-lg mb-2">No Paywalls</h3>
              <p className="text-sm text-zinc-600">
                Every feature is free. No premium tiers, no locked themes, no &quot;upgrade to pro&quot; prompts.
              </p>
            </div>
            <div className="bg-purple-50 rounded-xl p-6 border border-purple-200">
              <Lock className="w-8 h-8 text-purple-600 mb-3" />
              <h3 className="font-bold text-lg mb-2">No Card Required</h3>
              <p className="text-sm text-zinc-600">
                Sign up with just your email. No credit card, no payment info, no auto-billing surprises.
              </p>
            </div>
          </div>

          <h2 className="text-3xl font-bold mt-12 mb-6">Complete Feature List (All Free)</h2>
          <div className="not-prose my-8">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-start gap-3 bg-zinc-50 p-4 rounded-lg">
                <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold mb-1">Unlimited Links & Blocks</h4>
                  <p className="text-sm text-zinc-600">Add as many links, images, quotes, maps, and videos as you want</p>
                </div>
              </div>
              <div className="flex items-start gap-3 bg-zinc-50 p-4 rounded-lg">
                <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold mb-1">Drag & Drop Builder</h4>
                  <p className="text-sm text-zinc-600">Intuitive interface to arrange your content exactly how you want</p>
                </div>
              </div>
              <div className="flex items-start gap-3 bg-zinc-50 p-4 rounded-lg">
                <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold mb-1">Custom Themes</h4>
                  <p className="text-sm text-zinc-600">Multiple beautiful themes including Dither, Calm Frosted, and Shadcn White</p>
                </div>
              </div>
              <div className="flex items-start gap-3 bg-zinc-50 p-4 rounded-lg">
                <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold mb-1">Social Media Integration</h4>
                  <p className="text-sm text-zinc-600">Add Twitter, Instagram, LinkedIn, GitHub, YouTube, and more</p>
                </div>
              </div>
              <div className="flex items-start gap-3 bg-zinc-50 p-4 rounded-lg">
                <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold mb-1">Image Blocks</h4>
                  <p className="text-sm text-zinc-600">Upload photos, GIFs, or embed images from URLs</p>
                </div>
              </div>
              <div className="flex items-start gap-3 bg-zinc-50 p-4 rounded-lg">
                <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold mb-1">Video Embeds</h4>
                  <p className="text-sm text-zinc-600">Embed YouTube videos directly in your grid</p>
                </div>
              </div>
              <div className="flex items-start gap-3 bg-zinc-50 p-4 rounded-lg">
                <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold mb-1">Map Integration</h4>
                  <p className="text-sm text-zinc-600">Add location blocks with Google Maps</p>
                </div>
              </div>
              <div className="flex items-start gap-3 bg-zinc-50 p-4 rounded-lg">
                <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold mb-1">Calendar Booking</h4>
                  <p className="text-sm text-zinc-600">Integrate Cal.com for appointment scheduling</p>
                </div>
              </div>
              <div className="flex items-start gap-3 bg-zinc-50 p-4 rounded-lg">
                <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold mb-1">Quote Blocks</h4>
                  <p className="text-sm text-zinc-600">Add testimonials, reviews, or inspiring quotes</p>
                </div>
              </div>
              <div className="flex items-start gap-3 bg-zinc-50 p-4 rounded-lg">
                <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold mb-1">No Platform Branding</h4>
                  <p className="text-sm text-zinc-600">Your page, your brand. No &quot;Powered by bento.you&quot; footer</p>
                </div>
              </div>
              <div className="flex items-start gap-3 bg-zinc-50 p-4 rounded-lg">
                <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold mb-1">Open Source</h4>
                  <p className="text-sm text-zinc-600">Full transparency - view and contribute to our code on GitHub</p>
                </div>
              </div>
              <div className="flex items-start gap-3 bg-zinc-50 p-4 rounded-lg">
                <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold mb-1">Mobile Responsive</h4>
                  <p className="text-sm text-zinc-600">Looks beautiful on all devices automatically</p>
                </div>
              </div>
            </div>
          </div>

          <h2 className="text-3xl font-bold mt-12 mb-6">Who Uses Free Link in Bio Tools?</h2>
          <p>
            Link-in-bio tools have become essential for anyone building an online presence:
          </p>

          <div className="not-prose grid sm:grid-cols-2 gap-4 my-6">
            <div className="border-l-4 border-purple-500 pl-4">
              <h3 className="font-bold mb-1">Instagram Creators</h3>
              <p className="text-sm text-zinc-600">Share multiple links beyond the single bio link</p>
            </div>
            <div className="border-l-4 border-purple-500 pl-4">
              <h3 className="font-bold mb-1">TikTok Influencers</h3>
              <p className="text-sm text-zinc-600">Direct traffic to merch, sponsorships, and content</p>
            </div>
            <div className="border-l-4 border-purple-500 pl-4">
              <h3 className="font-bold mb-1">YouTube Creators</h3>
              <p className="text-sm text-zinc-600">Centralize channel, merch, and social links</p>
            </div>
            <div className="border-l-4 border-purple-500 pl-4">
              <h3 className="font-bold mb-1">Small Businesses</h3>
              <p className="text-sm text-zinc-600">Link to products, booking, and contact info</p>
            </div>
            <div className="border-l-4 border-purple-500 pl-4">
              <h3 className="font-bold mb-1">Freelancers</h3>
              <p className="text-sm text-zinc-600">Portfolio, services, testimonials in one place</p>
            </div>
            <div className="border-l-4 border-purple-500 pl-4">
              <h3 className="font-bold mb-1">Musicians & Artists</h3>
              <p className="text-sm text-zinc-600">Share music, shows, merch, and social profiles</p>
            </div>
          </div>

          <h2 className="text-3xl font-bold mt-12 mb-6">How to Create Your Free Link in Bio (2 Minutes)</h2>
          <ol>
            <li className="mb-3">
              <strong>Sign up at bento-you.vercel.app</strong> - No credit card required
            </li>
            <li className="mb-3">
              <strong>Create your username</strong> - This will be your URL: bento-you.vercel.app/yourname
            </li>
            <li className="mb-3">
              <strong>Add blocks</strong> - Social links, images, text, videos, maps, calendars
            </li>
            <li className="mb-3">
              <strong>Arrange your grid</strong> - Drag and drop blocks to create your layout
            </li>
            <li className="mb-3">
              <strong>Choose a theme</strong> - Dither (dark), Calm Frosted (light), or Shadcn White
            </li>
            <li className="mb-3">
              <strong>Share your link</strong> - Add it to your Instagram, TikTok, Twitter bio
            </li>
          </ol>

          <h2 className="text-3xl font-bold mt-12 mb-6">Why Is bento.you Free?</h2>
          <p>
            Great question. Here&apos;s our philosophy:
          </p>
          <ul>
            <li><strong>We believe in accessibility:</strong> Tools for creators shouldn&apos;t be locked behind paywalls</li>
            <li><strong>We&apos;re open source:</strong> Community contributions keep us sustainable</li>
            <li><strong>We&apos;re creator-first:</strong> We built this for ourselves and people like us</li>
            <li><strong>No ads, no data selling:</strong> We don&apos;t monetize your privacy</li>
          </ul>

          <h2 className="text-3xl font-bold mt-12 mb-6">Comparing Free Link in Bio Tools</h2>

          <div className="not-prose my-8">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b-2 border-zinc-300">
                  <th className="text-left py-3 px-2 font-bold">Tool</th>
                  <th className="text-center py-3 px-2 font-bold">Price</th>
                  <th className="text-center py-3 px-2 font-bold">Link Limit</th>
                  <th className="text-center py-3 px-2 font-bold">Customization</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-zinc-200 bg-green-50">
                  <td className="py-3 px-2 font-semibold">bento.you</td>
                  <td className="text-center py-3 px-2 text-green-600 font-bold">Free</td>
                  <td className="text-center py-3 px-2">Unlimited</td>
                  <td className="text-center py-3 px-2">High</td>
                </tr>
                <tr className="border-b border-zinc-200">
                  <td className="py-3 px-2">Linktree Free</td>
                  <td className="text-center py-3 px-2">Free</td>
                  <td className="text-center py-3 px-2">Unlimited</td>
                  <td className="text-center py-3 px-2">Limited</td>
                </tr>
                <tr className="border-b border-zinc-200">
                  <td className="py-3 px-2">Beacons Free</td>
                  <td className="text-center py-3 px-2">Free</td>
                  <td className="text-center py-3 px-2">Unlimited</td>
                  <td className="text-center py-3 px-2">Medium</td>
                </tr>
                <tr className="border-b border-zinc-200">
                  <td className="py-3 px-2">Bio.link Free</td>
                  <td className="text-center py-3 px-2">Free</td>
                  <td className="text-center py-3 px-2">Unlimited</td>
                  <td className="text-center py-3 px-2">Limited</td>
                </tr>
                <tr className="border-b border-zinc-200">
                  <td className="py-3 px-2">Carrd</td>
                  <td className="text-center py-3 px-2">$9/yr</td>
                  <td className="text-center py-3 px-2">Unlimited</td>
                  <td className="text-center py-3 px-2">High</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 className="text-3xl font-bold mt-12 mb-6">Final Thoughts: The Best Things in Life Are Free</h2>
          <p>
            In a world of subscriptions and premium tiers, bento.you stands apart. We&apos;re not asking for your credit card,
            we&apos;re not limiting your features, and we&apos;re not showing you ads.
          </p>
          <p>
            We&apos;re just giving you a beautiful, powerful, completely free link-in-bio tool because we believe that&apos;s
            how it should be.
          </p>
        </div>

        <div className="mt-16 bg-gradient-to-br from-purple-500 to-purple-700 text-white rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Create Your Free Link in Bio Now</h2>
          <p className="text-lg text-purple-100 mb-6">
            No credit card. No trial. No limits. Just sign up and start building.
          </p>
          <Link
            href="/"
            className="inline-block px-8 py-4 bg-white text-purple-600 rounded-full text-lg font-bold hover:scale-105 transition-transform"
          >
            Get Started Free →
          </Link>
          <p className="text-sm text-purple-200 mt-4">
            Takes less than 2 minutes to set up
          </p>
        </div>

        <div className="mt-16">
          <h2 className="text-3xl font-bold mb-8">FAQ: Free Link in Bio</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold mb-2">Is there a catch? Why is it free?</h3>
              <p className="text-zinc-600">
                No catch. bento.you is open source and community-driven. We don&apos;t sell your data, show ads, or have hidden costs.
                We built it to be free, and it will stay free.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Do I need to enter my credit card?</h3>
              <p className="text-zinc-600">
                Nope! Just sign up with your email and start building. We never ask for payment information.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Are there really no limits?</h3>
              <p className="text-zinc-600">
                Really. Unlimited links, unlimited blocks, unlimited customization. Use as many features as you want.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">What&apos;s the difference between bento.you and paid tools?</h3>
              <p className="text-zinc-600">
                Paid tools might offer more advanced analytics, custom domains, or integrations. bento.you focuses on giving
                you all the core features (design, links, blocks) for free. If you need simple analytics or custom domains,
                those are on our roadmap.
              </p>
            </div>
          </div>
        </div>
      </article>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": "The Best Free Link in Bio Tool in 2026 (Actually Free)",
            "description": "Completely free link-in-bio tool with unlimited links and blocks. No subscriptions, no credit card required.",
            "author": {
              "@type": "Organization",
              "name": "bento.you"
            },
            "publisher": {
              "@type": "Organization",
              "name": "bento.you",
              "logo": {
                "@type": "ImageObject",
                "url": "https://bento-you.vercel.app/bento-you.png"
              }
            },
            "datePublished": "2026-01-15"
          })
        }}
      />
    </div>
  );
}
