/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // Stara adresa sa pogrešnim nazivom brenda → trajno preusmerenje (301/308)
      { source: '/trotek-oprema', destination: '/trotec-oprema', permanent: true },

      // Stari WordPress permalinkovi (?p=ID, ?page_id=ID) → nove adrese.
      // Stari sajt je bio šablon, pa su postovi 370/372 ("Post 1/2") samo placeholder.
      { source: '/', has: [{ type: 'query', key: 'p', value: '362' }], destination: '/blog/masinsko-isusivanje-kosuljice-pre-parketa', permanent: true },
      { source: '/', has: [{ type: 'query', key: 'p', value: '365' }], destination: '/blog/vlaga-u-zidovima-uzroci', permanent: true },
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
