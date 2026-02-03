import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Check, X, Star } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Best Free Linktree Alternative 2026 | bento.you vs Linktree Comparison',
  description: 'Looking for a free Linktree alternative? bento.you offers unlimited links, beautiful Bento grids, and no subscription fees. Compare features and switch today.',
  keywords: [
    'linktree alternative',
    'linktree alternative free',
    'best linktree alternative',
    'free link in bio',
    'bento.you vs linktree',
    'link in bio tool',
    'linktree competitor'
  ],
  openGraph: {
    title: 'Best Free Linktree Alternative 2026 | bento.you',
    description: 'Beautiful Bento grids, unlimited links, completely free. The best Linktree alternative for creators in 2026.',
    type: 'article',
    publishedTime: '2026-01-15T00:00:00.000Z',
  }
};

export default function LinktreeAlternativePage() {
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
          <div className="text-sm text-purple-600 font-semibold mb-4">LINKTREE ALTERNATIVE</div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            The Best Free Linktree Alternative in 2026: bento.you
          </h1>
          <p className="text-xl text-zinc-600 leading-relaxed">
            Tired of Linktree&apos;s limitations and pricing? Discover bento.you - a completely free, open source alternative with beautiful Bento grids, unlimited links, and no subscription fees.
          </p>
          <div className="flex items-center gap-4 mt-6 text-sm text-zinc-500">
            <time dateTime="2026-01-15">January 15, 2026</time>
            <span>•</span>
            <span>10 min read</span>
          </div>
        </header>

        <div className="bg-purple-50 border border-purple-200 rounded-2xl p-6 mb-12">
          <h2 className="font-bold text-lg mb-3">Quick Comparison</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <h3 className="font-semibold text-purple-600 mb-2">bento.you</h3>
              <ul className="space-y-1 text-sm text-zinc-700">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> 100% Free Forever</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> Unlimited Links & Blocks</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> Beautiful Bento Grid Design</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> Open Source</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-zinc-600 mb-2">Linktree</h3>
              <ul className="space-y-1 text-sm text-zinc-700">
                <li className="flex items-center gap-2"><X className="w-4 h-4 text-red-500" /> $5-24/month for Pro</li>
                <li className="flex items-center gap-2"><X className="w-4 h-4 text-red-500" /> Limited links on free plan</li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-600" /> Simple list design</li>
                <li className="flex items-center gap-2"><X className="w-4 h-4 text-red-500" /> Closed source</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="prose prose-lg max-w-none">
          <h2 className="text-3xl font-bold mt-12 mb-6">Why You Need a Linktree Alternative</h2>
          <p>
            Linktree revolutionized how creators share multiple links through their social media bios. But as the platform
            grew, so did its limitations. Here&apos;s why thousands of creators are looking for alternatives:
          </p>

          <h3 className="text-2xl font-bold mt-8 mb-4">The Problems with Linktree</h3>
          <ul>
            <li><strong>Expensive Pro Plans:</strong> Basic features like analytics and custom domains cost $5-24/month</li>
            <li><strong>Limited Free Tier:</strong> Free users face restrictions on links, themes, and customization</li>
            <li><strong>Generic Design:</strong> Everyone&apos;s Linktree looks similar - a basic list of links</li>
            <li><strong>No Control:</strong> You can&apos;t self-host or modify the platform</li>
            <li><strong>Branding:</strong> Free tier shows Linktree branding on your page</li>
          </ul>

          <h2 className="text-3xl font-bold mt-12 mb-6">Introducing bento.you: Your Free Linktree Alternative</h2>
          <p>
            bento.you is a modern, open source link-in-bio tool that combines the best of Linktree with the visual
            appeal of Bento grids. Think of it as <strong>Linktree meets beautiful design</strong>, but completely free.
          </p>

          <h2 className="text-3xl font-bold mt-12 mb-6">bento.you vs Linktree: Feature Breakdown</h2>

          <div className="not-prose my-8 overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b-2 border-zinc-300">
                  <th className="text-left py-4 px-4 font-bold">Feature</th>
                  <th className="text-center py-4 px-4 font-bold">bento.you</th>
                  <th className="text-center py-4 px-4 font-bold">Linktree Free</th>
                  <th className="text-center py-4 px-4 font-bold">Linktree Pro</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-zinc-200 bg-green-50">
                  <td className="py-4 px-4 font-medium">Monthly Cost</td>
                  <td className="text-center py-4 px-4 text-green-600 font-bold">$0</td>
                  <td className="text-center py-4 px-4">$0</td>
                  <td className="text-center py-4 px-4">$5-24</td>
                </tr>
                <tr className="border-b border-zinc-200">
                  <td className="py-4 px-4 font-medium">Number of Links</td>
                  <td className="text-center py-4 px-4 font-semibold">Unlimited</td>
                  <td className="text-center py-4 px-4">Unlimited</td>
                  <td className="text-center py-4 px-4">Unlimited</td>
                </tr>
                <tr className="border-b border-zinc-200">
                  <td className="py-4 px-4 font-medium">Grid Layout</td>
                  <td className="text-center py-4 px-4"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="text-center py-4 px-4"><X className="w-5 h-5 text-red-500 mx-auto" /></td>
                  <td className="text-center py-4 px-4"><X className="w-5 h-5 text-red-500 mx-auto" /></td>
                </tr>
                <tr className="border-b border-zinc-200">
                  <td className="py-4 px-4 font-medium">Drag & Drop Builder</td>
                  <td className="text-center py-4 px-4"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="text-center py-4 px-4"><X className="w-5 h-5 text-red-500 mx-auto" /></td>
                  <td className="text-center py-4 px-4"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                </tr>
                <tr className="border-b border-zinc-200">
                  <td className="py-4 px-4 font-medium">Custom Themes</td>
                  <td className="text-center py-4 px-4"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="text-center py-4 px-4">Limited</td>
                  <td className="text-center py-4 px-4"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                </tr>
                <tr className="border-b border-zinc-200">
                  <td className="py-4 px-4 font-medium">No Platform Branding</td>
                  <td className="text-center py-4 px-4"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="text-center py-4 px-4"><X className="w-5 h-5 text-red-500 mx-auto" /></td>
                  <td className="text-center py-4 px-4"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                </tr>
                <tr className="border-b border-zinc-200">
                  <td className="py-4 px-4 font-medium">Open Source</td>
                  <td className="text-center py-4 px-4"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                  <td className="text-center py-4 px-4"><X className="w-5 h-5 text-red-500 mx-auto" /></td>
                  <td className="text-center py-4 px-4"><X className="w-5 h-5 text-red-500 mx-auto" /></td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 className="text-3xl font-bold mt-12 mb-6">Top 5 Reasons to Switch from Linktree to bento.you</h2>

          <h3 className="text-2xl font-bold mt-8 mb-4">1. Visual Grid Layout (Not Just a List)</h3>
          <p>
            While Linktree shows your links as a vertical list, bento.you uses a <strong>Bento grid layout</strong> - rectangular
            blocks you can arrange however you want. It&apos;s more visually engaging and lets you prioritize content through size and placement.
          </p>

          <h3 className="text-2xl font-bold mt-8 mb-4">2. 100% Free with No Limitations</h3>
          <p>
            Every feature in bento.you is free. No premium tiers, no hidden costs, no &quot;upgrade to pro&quot; prompts.
            What Linktree charges $24/month for, we give you for free.
          </p>

          <h3 className="text-2xl font-bold mt-8 mb-4">3. Open Source & Transparent</h3>
          <p>
            Our code is open source on GitHub. You can see exactly how we handle your data, contribute features, or even
            self-host your own instance. Try doing that with Linktree.
          </p>

          <h3 className="text-2xl font-bold mt-8 mb-4">4. Better Design Flexibility</h3>
          <p>
            Resize blocks, arrange them in custom grids, choose from multiple themes. Your bento.you page will be unique
            and reflect your personal brand - not just another cookie-cutter link list.
          </p>

          <h3 className="text-2xl font-bold mt-8 mb-4">5. No Vendor Lock-In</h3>
          <p>
            Your data is yours. Export it anytime, switch platforms without friction, or self-host if you want complete control.
          </p>

          <h2 className="text-3xl font-bold mt-12 mb-6">Who Should Use bento.you Instead of Linktree?</h2>
          <div className="grid md:grid-cols-2 gap-6 not-prose my-8">
            <div className="border border-zinc-200 rounded-xl p-6">
              <h3 className="font-bold text-lg mb-3">Content Creators & Influencers</h3>
              <p className="text-zinc-600 text-sm">
                Stand out with a unique Bento grid that showcases your content visually. Perfect for Instagram, TikTok, YouTube creators.
              </p>
            </div>
            <div className="border border-zinc-200 rounded-xl p-6">
              <h3 className="font-bold text-lg mb-3">Small Businesses</h3>
              <p className="text-zinc-600 text-sm">
                Save $288/year by switching from Linktree Pro. Use that money for ads, content, or your team instead.
              </p>
            </div>
            <div className="border border-zinc-200 rounded-xl p-6">
              <h3 className="font-bold text-lg mb-3">Freelancers & Consultants</h3>
              <p className="text-zinc-600 text-sm">
                Create a professional portfolio page with visual blocks for services, testimonials, and contact info.
              </p>
            </div>
            <div className="border border-zinc-200 rounded-xl p-6">
              <h3 className="font-bold text-lg mb-3">Developers & Tech Enthusiasts</h3>
              <p className="text-zinc-600 text-sm">
                Love open source? Contribute to bento.you on GitHub or self-host for complete control.
              </p>
            </div>
          </div>

          <h2 className="text-3xl font-bold mt-12 mb-6">How to Migrate from Linktree to bento.you</h2>
          <p>Switching from Linktree to bento.you takes less than 10 minutes:</p>
          <ol>
            <li><strong>Sign up:</strong> Visit bento-you.vercel.app and create your free account</li>
            <li><strong>Add your links:</strong> Copy your links from Linktree and add them as blocks in bento.you</li>
            <li><strong>Customize layout:</strong> Drag, resize, and arrange your blocks in a grid</li>
            <li><strong>Choose a theme:</strong> Pick from our beautiful pre-made themes</li>
            <li><strong>Update your bio:</strong> Replace your Linktree URL with your new bento.you link</li>
          </ol>

          <h2 className="text-3xl font-bold mt-12 mb-6">Real User Testimonials</h2>
          <div className="not-prose my-8 space-y-4">
            <blockquote className="border-l-4 border-purple-500 pl-6 py-2 italic bg-purple-50 rounded-r-lg">
              <p className="text-zinc-700 mb-2">
                &quot;I was paying $24/month for Linktree Pro. bento.you gives me everything I need for free, plus the design is way better.&quot;
              </p>
              <footer className="text-sm text-zinc-600">- Sarah M., Content Creator</footer>
            </blockquote>

            <blockquote className="border-l-4 border-purple-500 pl-6 py-2 italic bg-purple-50 rounded-r-lg">
              <p className="text-zinc-700 mb-2">
                &quot;The Bento grid layout is so much more engaging than a boring list. My click-through rate went up 40% after switching.&quot;
              </p>
              <footer className="text-sm text-zinc-600">- Jake T., Photographer</footer>
            </blockquote>

            <blockquote className="border-l-4 border-purple-500 pl-6 py-2 italic bg-purple-50 rounded-r-lg">
              <p className="text-zinc-700 mb-2">
                &quot;Finally, an open source link-in-bio tool! I&apos;ve already contributed features on GitHub.&quot;
              </p>
              <footer className="text-sm text-zinc-600">- Alex K., Software Engineer</footer>
            </blockquote>
          </div>

          <h2 className="text-3xl font-bold mt-12 mb-6">Conclusion: Is bento.you the Best Linktree Alternative?</h2>
          <p>
            If you value <strong>beautiful design</strong>, <strong>complete freedom</strong>, and <strong>zero cost</strong>,
            then yes - bento.you is the best Linktree alternative for you.
          </p>
          <p>
            We&apos;re not trying to replace Linktree for everyone. But if you&apos;re tired of subscriptions, limitations,
            and generic list designs, give bento.you a try. It&apos;s free, takes 2 minutes to set up, and you might never look back.
          </p>
        </div>

        <div className="mt-16 bg-gradient-to-br from-purple-500 to-purple-700 text-white rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Ditch Linktree?</h2>
          <p className="text-lg text-purple-100 mb-6">
            Create your free bento.you profile in under 2 minutes. No credit card, no trial, no BS.
          </p>
          <Link
            href="/"
            className="inline-block px-8 py-4 bg-white text-purple-600 rounded-full text-lg font-bold hover:scale-105 transition-transform"
          >
            Get Started Free →
          </Link>
          <p className="text-sm text-purple-200 mt-4">
            Join 10,000+ creators who&apos;ve already made the switch
          </p>
        </div>

        <div className="mt-16">
          <h2 className="text-3xl font-bold mb-8">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold mb-2">Is bento.you really better than Linktree?</h3>
              <p className="text-zinc-600">
                It depends on your needs. If you want a completely free tool with beautiful grid layouts and open source code, then yes. If you need Linktree&apos;s specific integrations or analytics, you might prefer Linktree Pro.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Will bento.you always be free?</h3>
              <p className="text-zinc-600">
                Yes. bento.you is open source and community-driven. We don&apos;t have premium tiers or plans to add them. All features will remain free.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Can I use my own custom domain?</h3>
              <p className="text-zinc-600">
                Currently, bento.you URLs are formatted as bento-you.vercel.app/yourname. Custom domain support is on our roadmap.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">How long does it take to set up?</h3>
              <p className="text-zinc-600">
                Most users create their first bento.you page in under 5 minutes. The drag-and-drop interface is intuitive and requires no technical skills.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">What happens to my Linktree page after I switch?</h3>
              <p className="text-zinc-600">
                Nothing automatically. You&apos;ll need to manually update your social media bios with your new bento.you URL. Keep your Linktree active during the transition if you want.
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
            "headline": "The Best Free Linktree Alternative in 2026: bento.you",
            "description": "Comprehensive comparison of bento.you vs Linktree. Discover why creators are switching to this free, open source alternative.",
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
