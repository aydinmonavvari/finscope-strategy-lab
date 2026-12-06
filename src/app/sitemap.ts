import type { MetadataRoute } from 'next'

/** Static sitemap — strategy.finscope.ir. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://strategy.finscope.ir',
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
  ]
}
