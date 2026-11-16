/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // Stara adresa sa pogrešnim nazivom brenda → trajno preusmerenje (301/308)
      { source: '/trotek-oprema', destination: '/trotec-oprema', permanent: true },
    ]
  },
}

module.exports = nextConfig
