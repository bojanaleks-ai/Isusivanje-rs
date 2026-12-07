import { jsonLdScript } from '@/lib/site'

/** Strukturisani podaci (schema.org). Uvek kroz ovu komponentu, nikad goli JSON.stringify. */
export default function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(data) }} />
}
