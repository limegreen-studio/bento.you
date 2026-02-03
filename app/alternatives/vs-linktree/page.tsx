import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Check, X } from 'lucide-react';

export const metadata: Metadata = {
  title: 'bento.you vs Linktree: Side-by-Side Comparison 2026',
  description: 'Detailed comparison of bento.you vs Linktree. Compare pricing, features, design, and limitations. See why creators are switching to bento.you.',
  keywords: ['bento.you vs linktree', 'linktree comparison', 'linktree alternative comparison'],
};

export default function VsLinktreePage() {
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

      <article className="max-w-6xl mx-auto px-6 py-12">
        <header className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            bento.you vs Linktree: Complete Comparison
          </h1>
          <p className="text-xl text-zinc-600 max-w-3xl mx-auto">
            An honest, side-by-side comparison of two popular link-in-bio tools
          </p>
        </header>

        {/* Quick comparison cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          <div className="border-2 border-purple-200 rounded-2xl p-8 bg-purple-50">
            <h2 className="text-2xl font-bold mb-4">bento.you</h2>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-green-600" />
                <span className="font-semibold">$0/month forever</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-green-600" />
                <span>Beautiful Bento grid design</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-green-600" />
                <span>Unlimited everything</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-green-600" />
                <span>Open source & transparent</span>
              </div>
            </div>
            <Link href="/" className="mt-6 block w-full py-3 bg-purple-600 text-white rounded-xl text-center font-semibold hover:bg-purple-700 transition">
              Try bento.you Free
            </Link>
          </div>

          <div className="border-2 border-zinc-200 rounded-2xl p-8 bg-zinc-50">
            <h2 className="text-2xl font-bold mb-4">Linktree</h2>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-green-600" />
                <span>$0-24/month</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-green-600" />
                <span>Simple list design</span>
              </div>
              <div className="flex items-center gap-2">
                <X className="w-5 h-5 text-red-500" />
                <span>Free tier has limitations</span>
              </div>
              <div className="flex items-center gap-2">
                <X className="w-5 h-5 text-red-500" />
                <span>Closed source platform</span>
              </div>
            </div>
            <a href="https://linktr.ee" target="_blank" rel="noopener noreferrer" className="mt-6 block w-full py-3 bg-zinc-600 text-white rounded-xl text-center font-semibold hover:bg-zinc-700 transition">
              Visit Linktree
            </a>
          </div>
        </div>

        {/* Detailed comparison table */}
        <div className="overflow-x-auto mb-16">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b-2 border-zinc-300">
                <th className="text-left py-4 px-4 font-bold text-lg">Feature</th>
                <th className="text-center py-4 px-4 font-bold text-lg bg-purple-50">bento.you</th>
                <th className="text-center py-4 px-4 font-bold text-lg">Linktree Free</th>
                <th className="text-center py-4 px-4 font-bold text-lg">Linktree Pro</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-zinc-200">
                <td className="py-4 px-4 font-semibold text-lg" colSpan={4}>Pricing</td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-4 px-4">Monthly Cost</td>
                <td className="text-center py-4 px-4 bg-purple-50 font-bold text-green-600">$0</td>
                <td className="text-center py-4 px-4">$0</td>
                <td className="text-center py-4 px-4">$5-24/mo</td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-4 px-4">Annual Cost</td>
                <td className="text-center py-4 px-4 bg-purple-50 font-bold text-green-600">$0</td>
                <td className="text-center py-4 px-4">$0</td>
                <td className="text-center py-4 px-4">$60-288/yr</td>
              </tr>

              <tr className="border-b border-zinc-200">
                <td className="py-4 px-4 font-semibold text-lg" colSpan={4}>Core Features</td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-4 px-4">Number of Links</td>
                <td className="text-center py-4 px-4 bg-purple-50">Unlimited</td>
                <td className="text-center py-4 px-4">Unlimited</td>
                <td className="text-center py-4 px-4">Unlimited</td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-4 px-4">Layout Style</td>
                <td className="text-center py-4 px-4 bg-purple-50">Bento Grid</td>
                <td className="text-center py-4 px-4">Vertical List</td>
                <td className="text-center py-4 px-4">Vertical List</td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-4 px-4">Drag & Drop</td>
                <td className="text-center py-4 px-4 bg-purple-50"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                <td className="text-center py-4 px-4"><X className="w-5 h-5 text-red-500 mx-auto" /></td>
                <td className="text-center py-4 px-4"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-4 px-4">Custom Blocks</td>
                <td className="text-center py-4 px-4 bg-purple-50">Unlimited</td>
                <td className="text-center py-4 px-4">Limited</td>
                <td className="text-center py-4 px-4">More</td>
              </tr>

              <tr className="border-b border-zinc-200">
                <td className="py-4 px-4 font-semibold text-lg" colSpan={4}>Design & Customization</td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-4 px-4">Themes</td>
                <td className="text-center py-4 px-4 bg-purple-50">3 Premium</td>
                <td className="text-center py-4 px-4">Basic</td>
                <td className="text-center py-4 px-4">Advanced</td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-4 px-4">Visual Block Arrangement</td>
                <td className="text-center py-4 px-4 bg-purple-50"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                <td className="text-center py-4 px-4"><X className="w-5 h-5 text-red-500 mx-auto" /></td>
                <td className="text-center py-4 px-4"><X className="w-5 h-5 text-red-500 mx-auto" /></td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-4 px-4">Remove Platform Branding</td>
                <td className="text-center py-4 px-4 bg-purple-50"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                <td className="text-center py-4 px-4"><X className="w-5 h-5 text-red-500 mx-auto" /></td>
                <td className="text-center py-4 px-4"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
              </tr>

              <tr className="border-b border-zinc-200">
                <td className="py-4 px-4 font-semibold text-lg" colSpan={4}>Platform</td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-4 px-4">Open Source</td>
                <td className="text-center py-4 px-4 bg-purple-50"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                <td className="text-center py-4 px-4"><X className="w-5 h-5 text-red-500 mx-auto" /></td>
                <td className="text-center py-4 px-4"><X className="w-5 h-5 text-red-500 mx-auto" /></td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-4 px-4">Self-Hosting Option</td>
                <td className="text-center py-4 px-4 bg-purple-50"><Check className="w-5 h-5 text-green-600 mx-auto" /></td>
                <td className="text-center py-4 px-4"><X className="w-5 h-5 text-red-500 mx-auto" /></td>
                <td className="text-center py-4 px-4"><X className="w-5 h-5 text-red-500 mx-auto" /></td>
              </tr>
              <tr className="border-b border-zinc-200">
                <td className="py-4 px-4">Data Ownership</td>
                <td className="text-center py-4 px-4 bg-purple-50">Full</td>
                <td className="text-center py-4 px-4">Limited</td>
                <td className="text-center py-4 px-4">Limited</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Pros and Cons */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div>
            <h2 className="text-2xl font-bold mb-6">bento.you Pros & Cons</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-bold text-green-600 mb-2">Pros</h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Completely free forever, no premium tiers</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Beautiful Bento grid design stands out</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Open source and transparent</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Full customization with drag & drop</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-red-600 mb-2">Cons</h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <X className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                    <span>Newer platform, smaller user base</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <X className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                    <span>Custom domains on roadmap (not yet available)</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-6">Linktree Pros & Cons</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-bold text-green-600 mb-2">Pros</h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Established platform with large user base</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Advanced analytics on paid plans</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Many third-party integrations</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-red-600 mb-2">Cons</h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <X className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                    <span>Pro features cost $5-24/month</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <X className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                    <span>Basic list design, less visual appeal</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <X className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                    <span>Closed source, no self-hosting</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <X className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                    <span>Free tier shows Linktree branding</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Final verdict */}
        <div className="bg-gradient-to-br from-purple-500 to-purple-700 text-white rounded-2xl p-8 md:p-12">
          <h2 className="text-3xl font-bold mb-4">The Verdict</h2>
          <p className="text-lg text-purple-100 mb-6">
            <strong>Choose bento.you if:</strong> You want a free, visually stunning link-in-bio with complete customization and no limitations.
          </p>
          <p className="text-lg text-purple-100 mb-6">
            <strong>Choose Linktree if:</strong> You need advanced analytics, specific integrations, or are already heavily invested in their ecosystem.
          </p>
          <Link
            href="/"
            className="inline-block px-8 py-4 bg-white text-purple-600 rounded-full text-lg font-bold hover:scale-105 transition-transform"
          >
            Try bento.you Free →
          </Link>
        </div>
      </article>
    </div>
  );
}
