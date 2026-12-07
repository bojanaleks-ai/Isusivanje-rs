import { MetadataRoute } from 'next'
import { getSortedPostsMeta } from '@/lib/blog'
import { SITE_URL } from '@/lib/site'

// `lastModified` se navodi SAMO kad je stvaran datum (blog). `new Date()` bi
// svaku stranicu proglasio izmenjenom pri svakom buildu i Google bi prestao
// da veruje tom polju.
export default function sitemap(): MetadataRoute.Sitemap {
  // Prazna mesta (članci bez naslova) ne idu u sitemap
  const blogUrls = getSortedPostsMeta()
    .filter((p) => p.title)
    .map((p) => ({
      url: `${SITE_URL}/blog/${p.slug}`,
      lastModified: p.date,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }))

  const stranice: { putanja: string; priority: number; changeFrequency: 'weekly' | 'monthly' }[] = [
    { putanja: '', priority: 1, changeFrequency: 'weekly' },
    { putanja: '/trotec-oprema', priority: 0.9, changeFrequency: 'monthly' },
    { putanja: '/blog', priority: 0.8, changeFrequency: 'weekly' },
    { putanja: '/termalne-kamere', priority: 0.7, changeFrequency: 'monthly' },
    { putanja: '/ozonizator', priority: 0.7, changeFrequency: 'monthly' },
    { putanja: '/usisivaci-za-vodu', priority: 0.7, changeFrequency: 'monthly' },
    { putanja: '/o-nama', priority: 0.6, changeFrequency: 'monthly' },
    { putanja: '/kontakt', priority: 0.6, changeFrequency: 'monthly' },
    { putanja: '/galerija', priority: 0.5, changeFrequency: 'monthly' },
  ]

  return [
    ...stranice.map((s) => ({
      url: `${SITE_URL}${s.putanja}`,
      changeFrequency: s.changeFrequency,
      priority: s.priority,
    })),
    ...blogUrls,
  ]
}
