import type { Metadata } from 'next'
import { EMAIL, NAZIV, TELEFON, ogOsnova } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Politika privatnosti i kolačića',
  description:
    'Koje podatke prikuplja sajt isusivanje.rs, kako koristimo kolačiće za merenje poseta i kako možete da povučete saglasnost.',
  openGraph: {
    ...ogOsnova('/politika-privatnosti'),
    type: 'website',
    title: 'Politika privatnosti i kolačića | Isusivanje.rs',
    description:
      'Koje podatke prikuplja sajt isusivanje.rs, kako koristimo kolačiće za merenje poseta i kako možete da povučete saglasnost.',
  },
}

export default function PolitikaPrivatnostiPage() {
  return (
    <section className="bg-brand-900 py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-brand-200 leading-relaxed space-y-6">
        <h1 className="text-3xl sm:text-4xl font-black text-white">Politika privatnosti i kolačića</h1>

        <h2 className="text-xl font-bold text-white pt-4">Ko upravlja podacima</h2>
        <p>
          Sajtom isusivanje.rs upravlja {NAZIV}. Pitanja o privatnosti možete poslati na{' '}
          <a href={`mailto:${EMAIL}`} className="text-cyan-400 underline">{EMAIL}</a> ili pozvati{' '}
          <a href={TELEFON.href} className="text-cyan-400 underline">{TELEFON.prikaz}</a>.
        </p>

        <h2 className="text-xl font-bold text-white pt-4">Šta prikupljamo kad nas kontaktirate</h2>
        <p>
          Sajt nema formulare. Kad pozovete ili pošaljete e-mail, imamo samo podatke koje sami navedete
          (broj telefona, e-mail adresa, opis problema). Koristimo ih isključivo da odgovorimo na vaš upit
          i dogovorimo uslugu ili iznajmljivanje, i ne prosleđujemo ih trećim stranama.
        </p>

        <h2 className="text-xl font-bold text-white pt-4">Kolačići i merenje poseta</h2>
        <p>
          Sajt sam po sebi ne postavlja kolačiće za praćenje. Ako prihvatite saglasnost na baneru, učitava se
          Google Tag Manager i Google Analytics, koji mere koliko ljudi posećuje sajt, koje stranice gledaju i
          da li kliknu na telefon ili e-mail. Ti podaci se koriste samo za unapređenje sajta.
        </p>
        <p>
          Ako kliknete „Odbij", ništa od toga se ne učitava. Saglasnost se čuva u vašem pregledaču i
          možete je u svakom trenutku povući preko linka „Podešavanja kolačića" u dnu stranice.
        </p>

        <h2 className="text-xl font-bold text-white pt-4">Vaša prava</h2>
        <p>
          Prema Zakonu o zaštiti podataka o ličnosti imate pravo da zatražite uvid, ispravku ili brisanje
          svojih podataka, kao i da podnesete pritužbu Povereniku za informacije od javnog značaja i zaštitu
          podataka o ličnosti. Zahtev nam pošaljite na {EMAIL}.
        </p>
      </div>
    </section>
  )
}
