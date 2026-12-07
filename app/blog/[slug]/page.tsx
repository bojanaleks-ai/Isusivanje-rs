import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getPostBySlug, getAllSlugs, getSortedPostsMeta } from '@/lib/blog'
import JsonLd from '@/components/JsonLd'
import { NAZIV, ORG_ID, SITE_URL, breadcrumbSchema, ogOsnova } from '@/lib/site'

interface Props {
  params: { slug: string }
}

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    const post = await getPostBySlug(params.slug)
    const putanja = `/blog/${params.slug}`
    const osnova = ogOsnova(putanja)
    const naslov = post.seoTitle || post.title
    const opis = post.seoDescription || post.excerpt
    return {
      title: naslov,
      description: opis,
      alternates: { canonical: putanja },
      openGraph: {
        ...osnova,
        // naslovna slika članka ima prednost nad podrazumevanom
        images: post.coverImage
          ? [{ url: `${SITE_URL}${post.coverImage}`, alt: post.title }]
          : osnova.images,
        title: naslov,
        description: opis,
        type: 'article',
        publishedTime: post.date,
        modifiedTime: post.date,
      },
    }
  } catch {
    return { title: 'Post nije pronađen' }
  }
}

export default async function BlogPostPage({ params }: Props) {
  let post
  try {
    post = await getPostBySlug(params.slug)
  } catch {
    notFound()
  }
  if (!post.title) notFound()

  const putanja = `/blog/${params.slug}`
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${SITE_URL}${putanja}#article`,
    mainEntityOfPage: `${SITE_URL}${putanja}`,
    headline: post.title,
    description: post.seoDescription || post.excerpt,
    inLanguage: 'sr-Latn',
    datePublished: post.date,
    dateModified: post.date,
    ...(post.coverImage ? { image: `${SITE_URL}${post.coverImage}` } : {}),
    ...(post.tags?.length ? { keywords: post.tags.join(', ') } : {}),
    author: { '@type': 'Organization', name: NAZIV, url: SITE_URL },
    publisher: { '@id': ORG_ID },
  }

  // Dva druga članka za interno povezivanje (najnoviji, bez ovog i bez praznih mesta)
  const slicni = getSortedPostsMeta()
    .filter((p) => p.title && p.slug !== params.slug)
    .slice(0, 2)

  return (
    <>
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbSchema([{ naziv: 'Blog', putanja: '/blog' }, { naziv: post.title, putanja }])} />

      {/* Hero */}
      <div className="bg-gradient-to-br from-brand-900 to-brand-700 text-white py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {post.tags.map((tag) => (
                <span key={tag} className="text-xs font-medium bg-brand-700/60 text-brand-200 rounded-full px-3 py-1 border border-brand-600/50">
                  {tag}
                </span>
              ))}
            </div>
          )}
          <h1 className="text-3xl sm:text-4xl font-bold mb-4 leading-tight">{post.title}</h1>
          <p className="text-brand-200 text-lg">{post.excerpt}</p>
        </div>
      </div>

      {/* Content */}
      <article className="py-14 bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div
            className="prose-content"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Pročitajte još: interno povezivanje */}
          {slicni.length > 0 && (
            <div className="mt-12 pt-8 border-t border-brand-100">
              <h2 className="text-xl font-bold text-brand-900 mb-4">Pročitajte još</h2>
              <ul className="space-y-3">
                {slicni.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/blog/${p.slug}`} className="text-brand-600 font-semibold hover:text-brand-800 transition-colors">
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-brand-600">
                Treba vam mašina?{' '}
                <Link href="/trotec-oprema" className="font-semibold underline hover:text-brand-800">
                  Pogledajte isušivače vlage koje iznajmljujemo
                </Link>
                .
              </p>
            </div>
          )}

          {/* Back link */}
          <div className="mt-12 pt-8 border-t border-brand-100">
            <Link href="/blog" className="text-brand-600 font-semibold hover:text-brand-800 transition-colors">
              ← Svi blog postovi
            </Link>
          </div>
        </div>
      </article>

      {/* CTA */}
      <section className="py-12 bg-brand-50 border-t border-brand-100">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-brand-900 mb-3">Prepoznajete problem koji smo opisali?</h2>
          <p className="text-brand-600 mb-6">Kontaktirajte nas — naš tim je dostupan 24/7.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+38162355345" className="btn-primary">📞 Pozovite odmah</a>
            <a href="mailto:isusivanje.rs@gmail.com" className="btn-blue">Pošaljite upit</a>
          </div>
        </div>
      </section>
    </>
  )
}
