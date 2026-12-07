import type { Metadata } from 'next'
import Image from 'next/image'
import UslugeKarusel from '@/components/UslugeKarusel'
import JsonLd from '@/components/JsonLd'
import { TELEFON, ogOsnova } from '@/lib/site'

export const metadata: Metadata = {
  title: { absolute: 'Iznajmljivanje isušivača vlage Beograd i Srbija | Trotec 24/7' },
  description:
    'Iznajmljivanje Trotec isušivača vlage u Beogradu i celoj Srbiji, plus isušivanje stanova i podruma posle poplave i curenja vode. Pozovite 062 355 345, dostupni 24/7.',
  openGraph: {
    ...ogOsnova('/'),
    type: 'website',
    title: 'Iznajmljivanje isušivača vlage Beograd i Srbija | Isusivanje.rs',
    description:
      'Industrijski Trotec odvlaživači za iznajmljivanje i isušivanje posle poplave, u Beogradu i celoj Srbiji. Dostupni 24/7.',
  },
}

const uslugeSeo = [
  { naslov: 'Isušivanje stana i kuće posle poplave', opis: 'brzo izvlačenje vode i vlage iz zidova, podova i nameštaja' },
  { naslov: 'Isušivanje zidova', opis: 'rešavamo vlagu u zidovima koja izaziva buđ i ljuštenje boje' },
  { naslov: 'Isušivanje posle curenja vode i pucanja cevi', opis: 'delujemo odmah, pre nego što voda napravi veću štetu' },
  { naslov: 'Isušivanje podruma i garaža', opis: 'trajno uklanjamo vlagu iz podzemnih prostorija' },
  { naslov: 'Izvlačenje vlage iz teško dostupnih mesta', opis: 'lift postrojenja i liftovska okna, elektro sobe i elektro ormani, šahtovi, otvori i jame za auto liftove, gde vlaga i voda mogu da oštete opremu' },
  { naslov: 'Isušivanje košuljice i estriha', opis: 'ubrzavamo sušenje kako biste ranije postavili parket ili pločice' },
  { naslov: 'Kondenzacija i buđ', opis: 'smanjujemo vlažnost vazduha i sprečavamo da se buđ vrati' },
  { naslov: 'Industrijsko i građevinsko isušivanje', opis: 'za gradilišta, magacine i poslovne prostore' },
]

const zastoMi = [
  'Dolazak 24/7, i vikendom i praznikom',
  'Besplatna procena vlage i saveti šta je potrebno',
  'Profesionalne Trotec mašine, ne kućni odvlaživači',
  'Više od 12 godina iskustva i 1900+ zadovoljnih klijenata',
  'Radimo u Beogradu i u celoj Srbiji',
]

const koraci = [
  'Pozovete nas i opišete problem',
  'Dolazimo, merimo vlagu i besplatno procenjujemo posao',
  'Postavljamo isušivače i pratimo napredak',
  'Odnosimo mašine kad je prostor potpuno suv',
]

const pitanja = [
  {
    q: 'Koje isušivače vlage iznajmljujete?',
    a: 'Iznajmljujemo industrijske Trotec odvlaživače TTK 400 (80 L/dan), TTK 500 (90 L/dan) i TTK 570 ECO (127 L/dan), uz turbo ventilator, električni kalorifer i produžne kablove.',
  },
  {
    q: 'Koliko traje isušivanje stana posle poplave?',
    a: 'Najčešće od 5 do 14 dana. Zavisi od količine vode, materijala zidova i toga koliko je brzo isušivanje počelo.',
  },
  {
    q: 'Koliko košta iznajmljivanje isušivača vlage?',
    a: 'Cena zavisi od broja mašina i trajanja. Pozovite nas za besplatnu procenu i tačnu ponudu.',
  },
  {
    q: 'Da li je bolji isušivač ili obično provetravanje?',
    a: 'Provetravanje pomaže samo sa površinskom vlagom. Profesionalni isušivač izvlači vlagu iz dubine zidova i poda, pa je sve suvo mnogo brže i nema buđi.',
  },
  {
    q: 'Da li dolazite vikendom i noću?',
    a: 'Da, radimo 24/7. Kod curenja vode i poplave svaki sat je važan.',
  },
]

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: pitanja.map((p) => ({
    '@type': 'Question',
    name: p.q,
    acceptedAnswer: { '@type': 'Answer', text: p.a },
  })),
}

const trotecMasine = [
  { model: 'TTK 400', kapacitet: '80 L/dan', img: '/images/ttk400.jpg' },
  { model: 'TTK 500', kapacitet: '90 L/dan', img: '/images/ttk500.jpg' },
  { model: 'TTK 570 ECO', kapacitet: '127 L/dan', img: '/images/ttk570-ostra.jpg' },
]

const prednosti = [
  {
    icon: (
      <svg className="w-8 h-8 text-cyan-400" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
      </svg>
    ),
    title: 'Iskustvo od preko 12 godina',
    desc: 'Dugogodišnje iskustvo u isušivanju vlage i sanaciji šteta od vode za stambene i poslovne objekte.',
  },
  {
    icon: (
      <svg className="w-8 h-8 text-cyan-400" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20 6h-2.18c.07-.44.18-.88.18-1.33C18 2.54 15.6 1 13.5 1c-1.5 0-2.63.59-3.43 1.56L9 4 7.93 2.56C7.13 1.59 6 1 4.5 1 2.4 1 0 2.54 0 4.67 0 5.12.11 5.56.18 6H2C.9 6 0 6.9 0 8v12c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-7.5-3c1.03 0 2.5.68 2.5 1.67 0 .73-.41 1.08-.69 1.33H12V4.33C12 3.68 12.11 3 12.5 3zM4.5 3C5.47 3 6 3.68 6 4.33V6H4.19c-.28-.25-.69-.6-.69-1.33C3.5 3.68 3.97 3 4.5 3zM11 18H2v-2h9v2zm0-4H2v-2h9v2zm0-4H2V8h9v2zm11 8h-9v-2h9v2zm0-4h-9v-2h9v2zm0-4h-9V8h9v2z"/>
      </svg>
    ),
    title: 'Preko 35 profesionalnih industrijskih mašina',
    desc: 'Raspolažemo velikim parkom Trotec industrijskih odvlaživača — uvek spreman za svaki obim posla.',
  },
  {
    icon: (
      <svg className="w-8 h-8 text-cyan-400" fill="currentColor" viewBox="0 0 24 24">
        <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z"/>
      </svg>
    ),
    title: 'Mašine rade 24h/7 bez gašenja',
    desc: 'Naše mašine kontinuirano rade bez prekida — maksimalna efikasnost i najbrže moguće isušivanje.',
  },
  {
    icon: (
      <svg className="w-8 h-8 text-cyan-400" fill="currentColor" viewBox="0 0 24 24">
        <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
      </svg>
    ),
    title: 'Preko 1900 zadovoljnih klijenata',
    desc: 'Više od 1900 stambenih i poslovnih objekata uspešno saniranih — pouzdanost potvrđena iskustvom.',
  },
]

const usluge = [
  {
    title: 'Isušivanje zidova',
    desc: 'Uklanjamo vlagu iz zidova, temelja i unutrašnjih konstrukcija. Sprečavamo dalji razvoj plesni i oštećenja.',
    img: '/images/usluga-zidovi-vlaga.jpg',
    icon: '🧱',
  },
  {
    title: 'Isušivanje podova',
    desc: 'Brzo i efikasno sušenje betonskih ploča, parketa i keramike. Vraćamo prostor u upotrebno stanje.',
    img: '/images/usluga-podovi-vlaga.jpg',
    icon: '🏠',
  },
  {
    title: 'Nakon poplave',
    desc: 'Hitna intervencija 0-24h. Izvlačimo vodu iz prostora.',
    img: '/images/usluga-poplava.jpg',
    icon: '🌊',
  },
  {
    title: 'Podrumi i garaže',
    desc: 'Isušujemo vlažne podrume i garaže, i kod prodora podzemnih voda. Prostor ponovo postaje suv i upotrebljiv.',
    img: '/images/usluga-podrum.jpg',
    icon: '🏚️',
  },
  {
    title: 'Curenje vode i pucanje cevi',
    desc: 'Sanacija štete posle pucanja vodovodnih instalacija i curenja od komšija. Brzo isušivanje sprečava dalja oštećenja.',
    img: '/images/usluga-cev.jpg',
    icon: '💧',
  },
  {
    title: 'Kondenzacija i buđ',
    desc: 'Uklanjamo vlagu nastalu kondenzacijom i sprečavamo nastanak buđi i plesni. Zdraviji vazduh u prostoru.',
    img: '/images/usluga-kondenzacija-prozor.jpg',
    icon: '🌫️',
  },
  {
    title: 'Industrijsko i građevinsko isušivanje',
    desc: 'Isušivanje hala, magacina, lokala i novogradnje. Ubrzavamo sušenje estriha i maltera pre završnih radova.',
    img: '/images/usluga-gradjevina.jpg',
    icon: '🏭',
  },
]

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden min-h-[85vh] flex items-center">
        {/* Background photo */}
        <Image
          src="/images/hero-bg.jpg"
          alt="Oštećenje od vlage"
          fill
          priority
          className="object-cover object-center"
        />
        {/* Dark overlay - jači s leve, providniji desno kao na referenci */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/75 to-black/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Text */}
            <div>
              <p className="text-cyan-400 text-sm font-bold uppercase tracking-widest mb-4">
                Iznajmljivanje isušivača vlage i servis za isušivanje
              </p>
              <h1 className="text-[clamp(1.75rem,10vw,3rem)] sm:text-6xl lg:text-7xl font-black leading-none mb-4">
                <span className="block text-white">PROFESIONALNO</span>
                <span className="block text-cyan-400">ISUŠIVANJE.rs</span>
                <span className="block text-white">VLAGE</span>
              </h1>
              <p className="text-xl sm:text-2xl font-semibold text-brand-200 mb-4">
                Brzo, Efikasno, Pouzdano
              </p>
              <div className="flex flex-col items-start sm:flex-row gap-4">
                <a
                  href={TELEFON.href}
                  data-track="hero"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-accent-500 hover:bg-accent-400 text-black text-lg font-black uppercase tracking-wider rounded-md transition-colors shadow-lg"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                  </svg>
                  062 355 345
                </a>
              </div>
            </div>

            {/* Right: Badge */}
            <div className="hidden lg:flex justify-end items-start">
              <div className="relative w-44 h-44 rounded-full border-4 border-cyan-400 flex flex-col items-center justify-center text-center bg-black/60 backdrop-blur-sm">
<span className="text-white font-black text-sm uppercase leading-tight">Uklanjamo<br/>Vlagu</span>
                <span className="text-cyan-400 text-xs mt-1 font-semibold">0–24h dostupni</span>
              </div>
            </div>
          </div>

          {/* Trotec machines */}
          <div id="trotec" className="mt-16">
            <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 rounded-lg px-5 py-3 mb-8">
              <span className="text-white font-black uppercase tracking-widest text-sm">Trotec</span>
              <span className="w-px h-4 bg-white/30" />
              <span className="text-brand-300 text-xs uppercase tracking-wider">Made in Germany</span>
            </div>

            <div className="grid grid-cols-3 gap-4 max-w-2xl">
              {trotecMasine.map((m) => (
                <div key={m.model} className="text-center">
                  <div className="bg-white/5 border border-white/10 rounded-xl p-2 mb-3 aspect-square flex items-center justify-center overflow-hidden">
                    <Image
                      src={m.img}
                      alt={m.model}
                      width={200}
                      height={200}
                      className="object-contain w-full h-full drop-shadow-2xl"
                    />
                  </div>
                  <p className="text-white font-bold text-sm">{m.model}</p>
                  <p className="text-brand-300 text-xs">{m.kapacitet}</p>
                </div>
              ))}
            </div>

            {/* Običan <a>: <Link> u serverskoj komponenti povlači ~9 kB gzip JS na početnu */}
            <a
              href="/trotec-oprema"
              className="mt-6 inline-block bg-white hover:bg-brand-100 text-black text-xs font-black uppercase tracking-widest px-6 py-2 rounded-sm transition-colors"
            >
              Mašine za iznajmljivanje: modeli i kapaciteti →
            </a>
          </div>
        </div>
      </section>

      <section className="bg-brand-900 py-16 border-b border-brand-800">
        <JsonLd data={faqSchema} />
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-brand-300 leading-relaxed">
          <h2 className="text-2xl sm:text-3xl font-black text-white mb-5">
            Isušivanje vlage i iznajmljivanje isušivača u Beogradu i celoj Srbiji
          </h2>
          <p className="mb-12">
            Poplava, pukla cev ili vlaga u zidovima? Brzo isušivanje sprečava buđ, neprijatan miris
            i skupe popravke. Imamo više od 12 godina iskustva i preko 35 profesionalnih isušivača
            Trotec, a izlazimo na teren 24 sata dnevno, 7 dana u nedelji. Do sada smo pomogli u više
            od 1900 intervencija u stanovima, kućama, lokalima i na gradilištima.
          </p>

          <h3 className="text-xl sm:text-2xl font-black text-white mb-4">Iznajmljivanje isušivača vlage</h3>
          <p className="mb-12">
            Iznajmljujemo profesionalne kondenzacione isušivače (odvlaživače vazduha) Trotec TTK 400,
            TTK 500 i TTK 570 ECO. Mašine dovozimo, postavljamo i pratimo dok prostor ne bude potpuno
            suv. Može na dan, nedelju ili duže, zavisno od toga koliko je vlage.
          </p>

          <h3 className="text-xl sm:text-2xl font-black text-white mb-4">Usluge isušivanja</h3>
          <ul className="space-y-3 mb-12">
            {uslugeSeo.map((u) => (
              <li key={u.naslov} className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-500 flex-shrink-0 mt-2.5" />
                <span>
                  <strong className="text-white">{u.naslov}:</strong> {u.opis}
                </span>
              </li>
            ))}
          </ul>

          <h3 className="text-xl sm:text-2xl font-black text-white mb-4">Zašto da izaberete nas</h3>
          <ul className="space-y-3 mb-12">
            {zastoMi.map((z) => (
              <li key={z} className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0 mt-2.5" />
                {z}
              </li>
            ))}
          </ul>

          <h3 className="text-xl sm:text-2xl font-black text-white mb-4">Kako izgleda isušivanje</h3>
          <ol className="space-y-3 mb-12">
            {koraci.map((k, i) => (
              <li key={k} className="flex items-start gap-3">
                <span className="text-cyan-400 font-black w-5 flex-shrink-0">{i + 1}.</span>
                {k}
              </li>
            ))}
          </ol>

          <h3 className="text-xl sm:text-2xl font-black text-white mb-6">Česta pitanja</h3>
          <div className="space-y-6">
            {pitanja.map((p) => (
              <div key={p.q}>
                <h4 className="text-white font-bold mb-1">{p.q}</h4>
                <p>{p.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Prednosti strip */}
      <section className="bg-brand-800 border-y border-brand-700 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 sm:gap-8">
            {prednosti.map((p) => (
              <div key={p.title} className="flex flex-col items-center text-center gap-3">
                <div>{p.icon}</div>
                <h3 className="text-white font-bold text-sm uppercase tracking-wider">{p.title}</h3>
                <p className="text-brand-300 text-xs leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Usluge */}
      <section id="usluge" className="py-20 bg-brand-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-14">
            <div>
              <p className="text-cyan-400 text-xs font-bold uppercase tracking-widest mb-3">Naše usluge</p>
              <h2 className="text-3xl sm:text-4xl font-black text-white">
                Rešavamo problem vlage
              </h2>
            </div>
          </div>

          <UslugeKarusel usluge={usluge} />
        </div>
      </section>

      {/* CTA baner */}
      <section className="bg-brand-950 py-16 border-t border-brand-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-brand-300 text-sm mb-2">Ne odlažite sanaciju</p>
              <h2 className="text-3xl sm:text-4xl font-black text-white mb-2">
                Vlaga ne čeka.
              </h2>
              <h2 className="text-3xl sm:text-4xl font-black text-cyan-400">
                Pozovite stručnjake.
              </h2>
              <p className="text-brand-300 mt-4 leading-relaxed max-w-md">
                Svaki sat koji prođe vlaga se širi dalje. Naš tim dolazi brzo,
                dijagnostikuje problem i rešava ga profesionalnom opremom.
              </p>
            </div>

            <div className="flex flex-col gap-6">
              {/* Stats */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Više od', value: '1900+', sub: 'intervencija' },
                  { label: '', value: 'Besplatna', sub: 'procena' },
                ].map((s) => (
                  <div key={s.sub} className="bg-brand-800 border border-brand-700 rounded-xl p-4 text-center">
                    {s.label && <p className="text-brand-400 text-xs">{s.label}</p>}
                    <p className="text-cyan-400 font-black text-lg">{s.value}</p>
                    <p className="text-brand-300 text-xs">{s.sub}</p>
                  </div>
                ))}
              </div>

              {/* Phone + Email CTA */}
              <div className="grid grid-cols-2 gap-4">
                <a
                  href="tel:+38162355345"
                  className="flex flex-col items-center justify-center text-center gap-2 bg-accent-500 hover:bg-accent-400 transition-colors rounded-xl px-3 py-5"
                >
                  <div className="w-11 h-11 bg-black/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                    </svg>
                  </div>
                  <p className="text-black text-xs font-semibold uppercase tracking-wider">Pozovite nas odmah</p>
                  <p className="text-black font-black text-lg sm:text-2xl tracking-wide whitespace-nowrap">062 355 345</p>
                </a>
                <a
                  href="mailto:isusivanje.rs@gmail.com"
                  className="flex flex-col items-center justify-center text-center gap-2 bg-accent-500 hover:bg-accent-400 transition-colors rounded-xl px-3 py-5"
                >
                  <div className="w-11 h-11 bg-black/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/>
                    </svg>
                  </div>
                  <p className="text-black text-xs font-semibold uppercase tracking-wider">Pišite nam</p>
                  <p className="text-black font-bold text-sm">isusivanje.rs<wbr />@gmail.com</p>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
