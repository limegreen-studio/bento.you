import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://bento-you.vercel.app'

  // Static pages
  const staticPages = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 1,
    },
  ]

  // SEO blog pages
  const blogPages = [
    'bento-me-alternative',
    'linktree-alternative',
    'free-link-in-bio',
    'open-source-link-in-bio',
    'best-link-in-bio-tools',
    'bento-grid-profile',
    'link-in-bio-for-instagram',
    'link-in-bio-for-tiktok',
    'link-in-bio-for-twitter',
  ].map((slug) => ({
    url: `${baseUrl}/blog/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }))

  // Alternative comparison pages
  const alternativePages = [
    'vs-bento-me',
    'vs-linktree',
    'vs-beacons',
    'vs-bio-link',
    'vs-carrd',
  ].map((slug) => ({
    url: `${baseUrl}/alternatives/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }))

  return [...staticPages, ...blogPages, ...alternativePages]
}
