/** @type {import('next').NextConfig} */
// Bezbednosni headeri. Content-Security-Policy je namerno izostavljen: GTM i
// Next inline skripte traže 'unsafe-inline', a bez izveštaja o blokadama
// (na bebisiterka.rs je to bio /api/csp-report) loša politika tiho ruši
// funkcije. Uvodi se tek kad se doda izveštavanje, prvo u Report-Only režimu.
const securityHeaders = [
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
]

const nextConfig = {
  poweredByHeader: false,
  images: {
    // AVIF/WebP varijante se prave jednom i čuvaju 31 dan (podrazumevano samo 60 s,
    // pa se slike ponovo optimizuju i troše kvotu i vreme).
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60 * 60 * 24 * 31,
  },
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      // Statične slike iz /public nemaju hash u imenu: dan keša + tiha provera
      // do nedelju dana, da zamena fajla ne ostane godinu dana nevidljiva.
      {
        source: '/images/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }],
      },
      {
        source: '/og-default.jpg',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }],
      },
    ]
  },
  async redirects() {
    return [
      // Stara adresa sa pogrešnim nazivom brenda → trajno preusmerenje (301/308)
      { source: '/trotek-oprema', destination: '/trotec-oprema', permanent: true },

      // Stari WordPress permalinkovi (?p=ID, ?page_id=ID) → nove adrese.
      // Stari sajt je bio šablon, pa su postovi 370/372 ("Post 1/2") samo placeholder.
      { source: '/', has: [{ type: 'query', key: 'p', value: '362' }], destination: '/blog/masinsko-isusivanje-kosuljice-pre-parketa', permanent: true },
      { source: '/', has: [{ type: 'query', key: 'p', value: '365' }], destination: '/blog/izvlacenje-vlage-iz-zidova', permanent: true },
      { source: '/', has: [{ type: 'query', key: 'p', value: '367' }], destination: '/blog/vlaga-u-podrumu-magacinu-i-garazi', permanent: true },
      { source: '/', has: [{ type: 'query', key: 'p', value: '374' }], destination: '/blog/vlaga-u-podrumu-magacinu-i-garazi', permanent: true },
      { source: '/', has: [{ type: 'query', key: 'p', value: '(370|372)' }], destination: '/blog', permanent: true },
      { source: '/', has: [{ type: 'query', key: 'page_id', value: '454' }], destination: '/blog', permanent: true },
      { source: '/', has: [{ type: 'query', key: 'page_id', value: '464' }], destination: '/o-nama', permanent: true },
      { source: '/', has: [{ type: 'query', key: 'page_id', value: '478' }], destination: '/kontakt', permanent: true },
    ]
  },
}

module.exports = nextConfig
