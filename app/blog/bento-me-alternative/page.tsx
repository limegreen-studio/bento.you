import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Check, X } from 'lucide-react';

export const metadata: Metadata = {
  title: 'bento.you vs Bento.me - Free Open Source Alternative | 2026 Comparison',
  description: 'Looking for a Bento.me alternative? bento.you is 100% free, open source, with unlimited links and blocks. No subscription, no limits. Compare features now.',
  keywords: [
    'bento.me alternative',
    'bento me alternative free',
    'open source bento',
    'free bento grid',
    'bento.you vs bento.me',
    'link in bio free',
    'bento grid profile'
  ],
  openGraph: {
    title: 'bento.you vs Bento.me - Free Open Source Alternative',
    description: '100% free, open source alternative to Bento.me. Unlimited links, blocks, and customization. No subscription required.',
    type: 'article',
    publishedTime: '2026-01-15T00:00:00.000Z',
    authors: ['bento.you Team'],
  }
};

export default function BentoMeAlternativePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-zinc-200">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <Link href="/" className="inline-flex items-center gap-2 text-zinc-600 hover:text-black transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span className="font-semibold">Back to bento.you</span>
          </Link>
        </div>
      </nav>

      {/* Article */}
      <article className="max-w-4xl mx-auto px-6 py-12">
        {/* Header */}
        <header className="mb-12">
          <div className="text-sm text-purple-600 font-semibold mb-4">COMPARISON GUIDE</div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            bento.you vs Bento.me: The Free, Open Source Alternative in 2026
          </h1>
          <p className="text-xl text-zinc-600 leading-relaxed">
            Discover why creators are switching from Bento.me to bento.you - a completely free, open source link-in-bio tool with unlimited blocks, no subscriptions, and full customization.
          </p>
          <div className="flex items-center gap-4 mt-6 text-sm text-zinc-500">
            <time dateTime="2026-01-15">January 15, 2026</time>
            <span>•</span>
            <span>8 min read</span>
          </div>
        </header>

        {/* TL;DR Box */}
        <div className="bg-purple-50 border border-purple-200 rounded-2xl p-6 mb-12">
          <h2 className="font-bold text-lg mb-3">TL;DR</h2>
          <ul className="space-y-2 text-zinc-700">
            <li className="flex items-start gap-2">
              <Check className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
              <span><strong>bento.you</strong> is 100% free forever with unlimited links and blocks</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
              <span><strong>Bento.me</strong> requires paid plans for advanced features ($9-29/month)</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
              <span>Both offer beautiful Bento grid layouts, but bento.you is open source</span>
            </li>
          </ul>
        </div>

        {/* Main Content */}
        <div className="prose prose-lg max-w-none">
          <h2 className="text-3xl font-bold mt-12 mb-6">What is Bento.me?</h2>
          <p>
            Bento.me is a popular link-in-bio platform that pioneered the &quot;Bento grid&quot; aesthetic - a visual way to organize your links,
            social profiles, and content in attractive rectangular blocks. It gained popularity among creators, influencers, and businesses
            looking for a more visually appealing alternative to traditional link-in-bio tools.
          </p>

          <h2 className="text-3xl font-bold mt-12 mb-6">Why We Built bento.you</h2>
          <p>
            We love Bento.me&apos;s approach, but we noticed a problem: <strong>creators were hitting paywalls</strong> for basic features
            like custom domains, analytics, and unlimited blocks. We believe link-in-bio tools should be accessible to everyone,
            not just those who can afford monthly subscriptions.
          </p>
          <p>
            That&apos;s why we built <strong>bento.you</strong> - a completely free, open source alternative that gives you all
            the features you need without any limits.
          </p>

          <h2 className="text-3xl font-bold mt-12 mb-6">Feature Comparison: bento.you vs Bento.me</h2>

          {/* Comparison Table */}
          <div className="not-prose my-8 overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b-2 border-zinc-300">
                  <th className="text-left py-4 px-4 font-bold">Feature</th>
                  <th className="text-center py-4 px-4 font-bold">bento.you</th>
                  <th className="text-center py-4 px-4 font-bold">Bento.me Free</th>
                  <th className="text-center py-4 px-4 font-bold">Bento.me Pro</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-zinc-200">
                  <td className="py-4 px-4 font-medium">Price</td>
                  <td className="text-center py-4 px-4 text-green-600 font-semibold">Free Forever</td>
                  <td className="text-center py-4 px-4">Free</td>
                  <td className="text-center py-4 px-4">$9-29/mo</td>
                </tr>
                <tr className="border-b border-zinc-200">
                  <td className="py-4 px-4 font-medium">Unlimited Blocks</td>
                  <td className="text-center py-4 px-4"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="text-center py-4 px-4"><X className="w-5 h-5 text-red-500 mx-auto" /></td>
                  <td className="text-center py-4 px-4"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                </tr>
                <tr className="border-b border-zinc-200">
                  <td className="py-4 px-4 font-medium">Custom Themes</td>
                  <td className="text-center py-4 px-4"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="text-center py-4 px-4"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="text-center py-4 px-4"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                </tr>
                <tr className="border-b border-zinc-200">
                  <td className="py-4 px-4 font-medium">Drag & Drop Builder</td>
                  <td className="text-center py-4 px-4"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="text-center py-4 px-4"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="text-center py-4 px-4"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                </tr>
                <tr className="border-b border-zinc-200">
                  <td className="py-4 px-4 font-medium">Open Source</td>
                  <td className="text-center py-4 px-4"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="text-center py-4 px-4"><X className="w-5 h-5 text-red-500 mx-auto" /></td>
                  <td className="text-center py-4 px-4"><X className="w-5 h-5 text-red-500 mx-auto" /></td>
                </tr>
                <tr className="border-b border-zinc-200">
                  <td className="py-4 px-4 font-medium">No Ads</td>
                  <td className="text-center py-4 px-4"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="text-center py-4 px-4"><X className="w-5 h-5 text-red-500 mx-auto" /></td>
                  <td className="text-center py-4 px-4"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 className="text-3xl font-bold mt-12 mb-6">Why Choose bento.you Over Bento.me?</h2>

          <h3 className="text-2xl font-bold mt-8 mb-4">1. Completely Free Forever</h3>
          <p>
            With bento.you, you get unlimited blocks, unlimited links, and all features for free. No hidden costs,
            no premium tiers, no surprise charges. What you see is what you get - forever.
          </p>

          <h3 className="text-2xl font-bold mt-8 mb-4">2. Open Source & Transparent</h3>
          <p>
            Our entire codebase is open source on GitHub. You can see exactly how your data is handled, contribute
            features, or even self-host your own instance. Transparency builds trust.
          </p>

          <h3 className="text-2xl font-bold mt-8 mb-4">3. No Vendor Lock-In</h3>
          <p>
            Your data belongs to you. Export it anytime, self-host if you want, or switch platforms without losing
            anything. We believe in creator ownership.
          </p>

          <h3 className="text-2xl font-bold mt-8 mb-4">4. Community-Driven Development</h3>
          <p>
            Features are built based on what the community needs, not what drives revenue. Have an idea? Open an
            issue on GitHub and help shape the future of bento.you.
          </p>

          <h2 className="text-3xl font-bold mt-12 mb-6">Who Should Use bento.you?</h2>
          <ul>
            <li><strong>Content Creators</strong> who want a free, professional link-in-bio without limitations</li>
            <li><strong>Small Businesses</strong> looking to save on monthly SaaS subscriptions</li>
            <li><strong>Students & Artists</strong> who need a portfolio page but can&apos;t afford paid tools</li>
            <li><strong>Developers</strong> who value open source and want to customize their profile</li>
            <li><strong>Anyone</strong> tired of hitting paywalls for basic features</li>
          </ul>

          <h2 className="text-3xl font-bold mt-12 mb-6">Getting Started with bento.you</h2>
          <p>
            Creating your free bento.you profile takes less than 2 minutes:
          </p>
          <ol>
            <li>Visit <Link href="/" className="text-purple-600 hover:text-purple-700 font-semibold">bento-you.vercel.app</Link></li>
            <li>Sign up with your email or social account</li>
            <li>Drag and drop blocks to build your grid</li>
            <li>Customize your theme and layout</li>
            <li>Share your link: bento-you.vercel.app/yourname</li>
          </ol>

          <h2 className="text-3xl font-bold mt-12 mb-6">Final Thoughts</h2>
          <p>
            Bento.me is a great product, but it&apos;s not accessible to everyone. If you&apos;re looking for a free,
            open source alternative that doesn&apos;t compromise on features or design, <strong>bento.you is your answer</strong>.
          </p>
          <p>
            We&apos;re building a tool that puts creators first - no paywalls, no limits, no BS. Join thousands of creators
            who&apos;ve already made the switch.
          </p>
        </div>

        {/* CTA */}
        <div className="mt-16 bg-gradient-to-br from-purple-500 to-purple-700 text-white rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Create Your Free Bento?</h2>
          <p className="text-lg text-purple-100 mb-6">
            Join thousands of creators using bento.you. No credit card required.
          </p>
          <Link
            href="/"
            className="inline-block px-8 py-4 bg-white text-purple-600 rounded-full text-lg font-bold hover:scale-105 transition-transform"
          >
            Get Started Free
          </Link>
        </div>

        {/* FAQ Section */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold mb-8">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold mb-2">Is bento.you really free forever?</h3>
              <p className="text-zinc-600">
                Yes! bento.you is 100% free with no hidden costs, premium tiers, or time limits. All features are available to everyone.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Can I migrate from Bento.me to bento.you?</h3>
              <p className="text-zinc-600">
                Absolutely! Simply recreate your blocks in bento.you using our drag-and-drop builder. It takes just a few minutes.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">What makes bento.you open source?</h3>
              <p className="text-zinc-600">
                Our entire codebase is available on GitHub under an open source license. You can view, contribute, or self-host the code.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Do I need coding skills to use bento.you?</h3>
              <p className="text-zinc-600">
                Not at all! Our drag-and-drop interface makes it easy for anyone to create beautiful Bento grids without any technical knowledge.
              </p>
            </div>
          </div>
        </div>
      </article>

      {/* Schema.org JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": "bento.you vs Bento.me: The Free, Open Source Alternative in 2026",
            "description": "Discover why creators are switching from Bento.me to bento.you - a completely free, open source link-in-bio tool.",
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
            "datePublished": "2026-01-15",
            "dateModified": "2026-01-15"
          })
        }}
      />
    </div>
  );
}
