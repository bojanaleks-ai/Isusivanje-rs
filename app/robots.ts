import { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'

// Botovi kojima se obraćamo imenom. Po robots.txt specifikaciji crawler poštuje
// SAMO najspecifičniju grupu koja ga imenuje, pa bi pravila iz `*` bila ignorisana.
// Danas je sve javno, ali ako se ikad doda privatna ruta, ide u DISALLOW i
// važi za sve grupe odjednom (na bebisiterka.rs su imenovane grupe zaboravile
// DISALLOW i botovi su imali izričitu dozvolu za /admin i /api).
const DISALLOW: string[] = []

// Pretraživači i AI asistenti: želimo da nas citiraju kad neko pita
// „gde mogu da iznajmim isušivač vlage".
const NAMED_AGENTS = [
  'Googlebot',
  'Bingbot',
  'DuckDuckBot',
  'Applebot',
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'anthropic-ai',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'cohere-ai',
  'YouBot',
]

export default function robots(): MetadataRoute.Robots {
  const disallow = DISALLOW.length ? { disallow: DISALLOW } : {}
  return {
    rules: [
      { userAgent: '*', allow: '/', ...disallow },
      ...NAMED_AGENTS.map((userAgent) => ({ userAgent, allow: '/', ...disallow })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}
