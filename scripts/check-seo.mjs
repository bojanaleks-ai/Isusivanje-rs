// Automatska SEO provera. Pokreće se nad pokrenutim serverom:
//   npm run build && npm start        (u jednom terminalu)
//   npm run check:seo                 (u drugom; BASE_URL menja adresu)
// Pada (exit 1) ako bilo koja stranica iz sitemapa ima problem.

const BASE = process.env.BASE_URL || 'http://localhost:3000'
const PROD = 'https://isusivanje.rs'
const greske = []
const err = (putanja, poruka) => greske.push(`${putanja}: ${poruka}`)

const get = async (p) => {
  const r = await fetch(BASE + p, { redirect: 'manual' })
  return { status: r.status, tekst: await r.text() }
}
const meta = (html, re) => (html.match(re) || [])[1]

const sitemap = await get('/sitemap.xml')
if (sitemap.status !== 200) {
  console.error('sitemap.xml nije dostupan'); process.exit(1)
}
const putanje = [...sitemap.tekst.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname)
console.log(`Proveravam ${putanje.length} stranica iz sitemapa na ${BASE}\n`)

const naslovi = new Map()
const opisi = new Map()
const interni = new Set()

for (const p of putanje) {
  const { status, tekst: html } = await get(p)
  if (status !== 200) { err(p, `status ${status}`); continue }

  const title = meta(html, /<title>([^<]*)<\/title>/)
  if (!title) err(p, 'nema <title>')
  else {
    if (title.length > 70) err(p, `title ima ${title.length} znakova (max 70): "${title}"`)
    if ((title.match(/Isusivanje\.rs/gi) || []).length > 1) err(p, `brend dvaput u title: "${title}"`)
    naslovi.set(title, [...(naslovi.get(title) || []), p])
  }

  const desc = meta(html, /<meta name="description" content="([^"]*)"/)
  if (!desc) err(p, 'nema meta description')
  else {
    if (desc.length < 70 || desc.length > 170) err(p, `description ima ${desc.length} znakova (70–170)`)
    opisi.set(desc, [...(opisi.get(desc) || []), p])
  }

  const ocekivan = PROD + (p === '/' ? '' : p)
  const canonical = meta(html, /<link rel="canonical" href="([^"]*)"/)
  if (canonical !== ocekivan && canonical !== ocekivan + '/') err(p, `canonical je "${canonical}", očekivano "${ocekivan}"`)

  if (!/<meta property="og:image" content="[^"]+"/.test(html)) err(p, 'nema og:image')
  const ogUrl = meta(html, /<meta property="og:url" content="([^"]*)"/)
  if (ogUrl && ogUrl !== ocekivan && ogUrl !== ocekivan + '/') err(p, `og:url "${ogUrl}" ne odgovara canonical-u`)
  if (!/<meta property="og:title"/.test(html)) err(p, 'nema og:title')

  const h1 = (html.match(/<h1[\s>]/g) || []).length
  if (h1 !== 1) err(p, `ima ${h1} <h1> (treba tačno 1)`)

  for (const blok of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const j = JSON.parse(blok[1])
      if (JSON.stringify(j).includes('priceRange')) err(p, 'JSON-LD sadrži priceRange (izmišljena cena?)')
    } catch { err(p, 'JSON-LD nije validan JSON') }
  }
  if (!/application\/ld\+json/.test(html)) err(p, 'nema JSON-LD')
  if (/Trotek/.test(html)) err(p, 'sadrži „Trotek" (brend je Trotec)')
  if (/<img(?![^>]*\balt=)/.test(html)) err(p, 'slika bez alt atributa')

  for (const m of html.matchAll(/href="(\/[^"#?]*)"/g)) interni.add(m[1])
}

for (const [t, lista] of naslovi) if (lista.length > 1) err(lista.join(', '), `isti title: "${t}"`)
for (const [d, lista] of opisi) if (lista.length > 1) err(lista.join(', '), 'isti meta description')

for (const link of interni) {
  if (link.startsWith('/_next') || /\.(jpg|png|svg|webp|ico|xml|txt)$/.test(link)) continue
  const { status } = await get(link)
  if (status >= 400) err(link, `interni link vraća ${status}`)
}

for (const f of ['/robots.txt', '/llms.txt', '/og-default.jpg', '/icon.svg']) {
  const { status } = await get(f)
  if (status !== 200) err(f, `status ${status}`)
}
const robots = (await get('/robots.txt')).tekst
if (!robots.includes('Sitemap: ' + PROD + '/sitemap.xml')) err('/robots.txt', 'nema Sitemap linija')

if (greske.length) {
  console.error(`\n${greske.length} problema:\n` + greske.map((g) => '  ✗ ' + g).join('\n'))
  process.exit(1)
}
console.log(`✓ Sve u redu (${putanje.length} stranica, ${interni.size} internih linkova)`)
