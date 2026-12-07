/**
 * Jedan izvor istine za podatke o firmi i SEO pomoćne funkcije.
 * Kad se kontakt ili domen promeni, menja se SAMO ovde (kopije se raziđu).
 */
export const SITE_URL = 'https://isusivanje.rs'
export const NAZIV = 'Isusivanje.rs'

export const TELEFON = {
  prikaz: '062 355 345',
  href: 'tel:+38162355345',
  e164: '+38162355345',
}
export const EMAIL = 'isusivanje.rs@gmail.com'

export const ORG_ID = `${SITE_URL}/#organization`
export const WEBSITE_ID = `${SITE_URL}/#website`

/**
 * Podrazumevana slika za deljenje (Viber, WhatsApp, Facebook, X, Google).
 * Next spaja `openGraph` PLITKO: stranica koja ima sopstveni `openGraph`
 * zamenjuje koreni u celosti, uključujući slike. Zato svaki `openGraph` blok
 * mora da koristi `ogOsnova()` ispod, inače se link deli bez slike.
 */
export const OG_SLIKA = [
  {
    url: `${SITE_URL}/og-default.jpg`,
    width: 1200,
    height: 630,
    alt: 'Isusivanje.rs: iznajmljivanje isušivača vlage Trotec u Srbiji',
  },
]

/** Osnova `openGraph` bloka: slika, siteName, locale i og:url kanonske putanje. */
export function ogOsnova(putanja: string) {
  return {
    siteName: NAZIV,
    locale: 'sr_RS',
    url: `${SITE_URL}${putanja === '/' ? '' : putanja}`,
    images: OG_SLIKA,
  }
}

/**
 * JSON za `<script type="application/ld+json">`. Goli `JSON.stringify` ne
 * escape-uje `<`, pa bi `</script>` u tekstu izašao iz skripte.
 */
export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029')
}

export function breadcrumbSchema(stavke: { naziv: string; putanja: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ naziv: 'Početna', putanja: '/' }, ...stavke].map((s, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: s.naziv,
      item: `${SITE_URL}${s.putanja === '/' ? '' : s.putanja}`,
    })),
  }
}

export function faqSchema(pitanja: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: pitanja.map((p) => ({
      '@type': 'Question',
      name: p.q,
      acceptedAnswer: { '@type': 'Answer', text: p.a },
    })),
  }
}
