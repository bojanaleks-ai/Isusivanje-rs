import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import JsonLd from '@/components/JsonLd'
import { SITE_URL, TELEFON, breadcrumbSchema, faqSchema as napraviFaqSchema, ogOsnova } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Iznajmljivanje isušivača vlage Trotec',
  alternates: { canonical: '/trotec-oprema' },
  description:
    'Iznajmljujemo industrijske Trotec odvlaživače TTK 400 (80 L/dan), TTK 500 (90 L/dan) i TTK 570 ECO (127 L/dan). Beograd i cela Srbija, pozovite za cenu.',
  openGraph: {
    ...ogOsnova('/trotec-oprema'),
    type: 'website',
    title: 'Iznajmljivanje isušivača vlage Trotec | Isusivanje.rs',
    description:
      'Industrijski Trotec odvlaživači TTK 400, TTK 500 i TTK 570 ECO za stanove, podrume, novogradnju i hale.',
  },
}

type Stavka = {
  naziv: string
  svojstvo: string
  podatak: string
  opis: string
  img: string
}

const grupe: { naslov: string; opis: string; stavke: Stavka[] }[] = [
  {
    naslov: 'Industrijski odvlaživači',
    opis: 'Srce svakog isušivanja — izvlače vlagu iz vazduha, a time i iz zidova, podova i konstrukcije.',
    stavke: [
      {
        naziv: 'TTK 400',
        svojstvo: 'Kapacitet odvlaživanja',
        podatak: '80 L/dan',
        opis: 'Pouzdan kondenzacioni odvlaživač za stanove, kuće i manje poslovne prostore.',
        img: '/images/ttk400.jpg',
      },
      {
        naziv: 'TTK 500',
        svojstvo: 'Kapacitet odvlaživanja',
        podatak: '90 L/dan',
        opis: 'Snažan odvlaživač za veće površine i ozbiljnija oštećenja od vode.',
        img: '/images/ttk500.jpg',
      },
      {
        naziv: 'TTK 570 ECO',
        svojstvo: 'Kapacitet odvlaživanja',
        podatak: '127 L/dan',
        opis: 'Naš najjači odvlaživač — za poplave, novogradnju, hale i magacine.',
        img: '/images/ttk570-ostra.jpg',
      },
    ],
  },
  {
    naslov: 'Prateća oprema',
    opis: 'Ubrzava sušenje i omogućava da mašine rade bezbedno i bez prekida.',
    stavke: [
      {
        naziv: 'Turbo fan TFV 30 S',
        svojstvo: 'Protok vazduha',
        podatak: '2.250 m³/h',
        opis: 'Turbo ventilator koji usmerava jak protok vazduha na zidove i podove i ubrzava isparavanje vlage.',
        img: '/images/tfv30s.jpg',
      },
      {
        naziv: 'Električni kalorifer TDS 20',
        svojstvo: 'Snaga',
        podatak: '3,3 kW',
        opis: 'Zagreva prostor tokom isušivanja, pa vlaga brže isparava — posebno važno zimi.',
        img: '/images/tds20.jpg',
      },
      {
        naziv: 'Produžni kabl',
        svojstvo: 'Dužina i napon',
        podatak: '20 m · 230 V',
        opis: 'Profesionalni gradilišni kabl za bezbedno napajanje mašina i tamo gde je utičnica daleko.',
        img: '/images/produzni-kabl.jpg',
      },
    ],
  },
]

const pitanja = [
  {
    q: 'Koji isušivač vlage da iznajmim za stan?',
    a: 'Za stanove, kuće i manje poslovne prostore dovoljan je Trotec TTK 400 (80 L/dan). Za veće površine i ozbiljnija oštećenja od vode biramo TTK 500 (90 L/dan), a za poplave, novogradnju, hale i magacine najjači TTK 570 ECO (127 L/dan). Ako niste sigurni, opišite prostor telefonom i preporučićemo mašinu.',
  },
  {
    q: 'Koliko košta iznajmljivanje isušivača vlage?',
    a: 'Cena zavisi od modela, broja mašina i trajanja najma. Pozovite 062 355 345 za tačnu ponudu.',
  },
  {
    q: 'Koliki je kapacitet Trotec isušivača TTK 400, TTK 500 i TTK 570 ECO?',
    a: 'TTK 400 odvlažuje do 80 litara dnevno, TTK 500 do 90 litara dnevno, a TTK 570 ECO do 127 litara dnevno.',
  },
  {
    q: 'Da li iznajmljujete isušivače u celoj Srbiji?',
    a: 'Da, radimo u Beogradu i u celoj Srbiji. Pozovite nas za dostupnost mašina i dogovor o preuzimanju ili isporuci.',
  },
  {
    q: 'Šta još treba uz isušivač?',
    a: 'Turbo ventilator TFV 30 S usmerava jak protok vazduha na zidove i podove i ubrzava isparavanje, električni kalorifer TDS 20 zagreva prostor zimi da vlaga brže isparava, a produžni kabl od 20 m omogućava napajanje i kad je utičnica daleko.',
  },
]

const faqSchema = napraviFaqSchema(pitanja)

const proizvodiSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Trotec oprema za iznajmljivanje',
  itemListElement: grupe.flatMap((g) => g.stavke).map((s, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'Product',
      name: `Trotec ${s.naziv}`,
      description: s.opis,
      image: `${SITE_URL}${s.img}`,
      brand: { '@type': 'Brand', name: 'Trotec' },
      additionalProperty: { '@type': 'PropertyValue', name: s.svojstvo, value: s.podatak },
      // Cene namerno nema: Offer bez stvarne cene bi bila izmišljena tvrdnja.
      // Kad vlasnik odredi cene, ovde ide Offer sa businessFunction LeaseOut.
    },
  })),
}

export default function TrotecOpremaPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ naziv: 'Iznajmljivanje isušivača', putanja: '/trotec-oprema' }])} />
      <JsonLd data={proizvodiSchema} />
      <JsonLd data={faqSchema} />
      {/* Uvod */}
      <section className="bg-brand-900 border-b border-brand-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 rounded-lg px-5 py-3 mb-6">
            <span className="text-white font-black uppercase tracking-widest text-sm">Trotec</span>
            <span className="w-px h-4 bg-white/30" />
            <span className="text-brand-300 text-xs uppercase tracking-wider">Made in Germany</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-white leading-tight max-w-3xl">
            Iznajmljivanje isušivača vlage Trotec
          </h1>
          <p className="mt-5 text-brand-200 text-lg max-w-2xl leading-relaxed">
            Iznajmljujemo industrijske Trotec odvlaživače vazduha: TTK 400 (80 L/dan), TTK 500 (90 L/dan)
            i TTK 570 ECO (127 L/dan), uz turbo ventilator, kalorifer i produžne kablove. Radimo u Beogradu
            i celoj Srbiji; za dostupnost i cenu najma pozovite {TELEFON.prikaz}.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3" data-track="oprema-uvod">
            <a
              href={TELEFON.href}
              className="inline-flex items-center justify-center gap-2 bg-accent-500 hover:bg-accent-400 text-black font-black text-lg px-6 py-3 rounded-lg transition-colors"
            >
              📞 {TELEFON.prikaz}
            </a>
          </div>

          {/* Tabela modela: kratak, citljiv pregled (i za pretraživače i za ljude) */}
          <div className="mt-10 overflow-x-auto max-w-3xl">
            <table className="w-full text-left text-sm text-brand-200">
              <caption className="sr-only">Trotec odvlaživači za iznajmljivanje: kapacitet i namena</caption>
              <thead>
                <tr className="border-b border-brand-700 text-white">
                  <th scope="col" className="py-2 pr-4 font-bold">Model</th>
                  <th scope="col" className="py-2 pr-4 font-bold">Kapacitet</th>
                  <th scope="col" className="py-2 font-bold">Za šta se koristi</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-brand-800"><th scope="row" className="py-2 pr-4 font-semibold text-white">TTK 400</th><td className="py-2 pr-4">80 L/dan</td><td className="py-2">stanovi, kuće, manji poslovni prostori</td></tr>
                <tr className="border-b border-brand-800"><th scope="row" className="py-2 pr-4 font-semibold text-white">TTK 500</th><td className="py-2 pr-4">90 L/dan</td><td className="py-2">veće površine, ozbiljnija oštećenja od vode</td></tr>
                <tr><th scope="row" className="py-2 pr-4 font-semibold text-white">TTK 570 ECO</th><td className="py-2 pr-4">127 L/dan</td><td className="py-2">poplave, novogradnja, hale, magacini</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {grupe.map((g, gi) => (
        <section
          key={g.naslov}
          className={`${gi % 2 === 0 ? 'bg-brand-900' : 'bg-brand-800 border-y border-brand-700'} py-16`}
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-black text-white mb-2">{g.naslov}</h2>
            <p className="text-brand-300 mb-10 max-w-2xl">{g.opis}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {g.stavke.map((s) => (
                <div
                  key={s.naziv}
                  className="rounded-xl overflow-hidden border border-brand-700 bg-brand-800 hover:border-cyan-500 transition-colors flex flex-col"
                >
                  <div className="relative aspect-square bg-white">
                    <Image
                      src={s.img}
                      alt={s.naziv}
                      fill
                      sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                      className="object-contain p-6"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-baseline justify-between gap-3 mb-2">
                      <h3 className="text-white font-bold text-lg">{s.naziv}</h3>
                      <span className="text-cyan-400 text-sm font-semibold whitespace-nowrap">{s.podatak}</span>
                    </div>
                    <p className="text-brand-300 text-sm leading-relaxed">{s.opis}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Česta pitanja (tekst je u HTML-u od početka, ne tek na klik) */}
      <section className="bg-brand-900 py-16 border-t border-brand-800">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-brand-300 leading-relaxed">
          <h2 className="text-2xl sm:text-3xl font-black text-white mb-8">Česta pitanja o iznajmljivanju</h2>
          <div className="space-y-6">
            {pitanja.map((p) => (
              <div key={p.q}>
                <h3 className="text-white font-bold mb-1">{p.q}</h3>
                <p>{p.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Poziv */}
      <section className="bg-yellow-400">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-black">Treba vam mašina ili isušivanje?</h2>
            <p className="text-black/70 mt-1">Pozovite nas za dostupnost, cenu najma ili besplatnu procenu.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={TELEFON.href}
              className="inline-flex items-center justify-center gap-2 bg-black text-white font-bold text-lg px-6 py-3 rounded-lg hover:bg-brand-800 transition-colors"
            >
              📞 {TELEFON.prikaz}
            </a>
            <Link
              href="/kontakt"
              className="inline-flex items-center justify-center border-2 border-black text-black font-bold px-6 py-3 rounded-lg hover:bg-black hover:text-white transition-colors"
            >
              Kontakt
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
