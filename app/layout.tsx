import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Script from 'next/script'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import JsonLd from '@/components/JsonLd'
import Merenje from '@/components/Merenje'
import { EMAIL, NAZIV, OG_SLIKA, ORG_ID, SITE_URL, TELEFON, WEBSITE_ID } from '@/lib/site'
import { GTM_ID } from '@/lib/gtm'

// `latin-ext` je obavezan: č, ć, š, ž, đ nisu u `latin` podskupu, pa bi se
// crtali sistemskim fontom (drugačiji oblik slova i pomeranje rasporeda).
const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Svaka stranica dobija sopstveni canonical na isusivanje.rs (štiti od duplikata na *.vercel.app)
  alternates: { canonical: './' },
  title: {
    default: 'Isusivanje.rs — Profesionalno isušivanje vlage u Srbiji',
    template: '%s | Isusivanje.rs',
  },
  description:
    'Profesionalno isušivanje vlage, sanacija šteta od vode i buđi širom Srbije. Brza reakcija 0–24h, moderna oprema, iskusni stručnjaci. Pozovite nas odmah!',
  keywords: [
    'isušivanje vlage',
    'isušivanje nakon poplave',
    'sanacija buđi',
    'vlaga u zidovima',
    'isušivanje Srbija',
    'poplave sanacija',
    'odvlaživanje',
  ],
  authors: [{ name: 'Isusivanje.rs' }],
  creator: 'Isusivanje.rs',
  openGraph: {
    type: 'website',
    locale: 'sr_RS',
    siteName: NAZIV,
    title: 'Isusivanje.rs — Profesionalno isušivanje vlage u Srbiji',
    description:
      'Profesionalno isušivanje vlage, sanacija šteta od vode i buđi širom Srbije. Brza reakcija 0–24h.',
    images: OG_SLIKA,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Isusivanje.rs — Profesionalno isušivanje vlage u Srbiji',
    description: 'Profesionalno isušivanje vlage, sanacija šteta od vode i buđi širom Srbije.',
    images: OG_SLIKA.map((i) => i.url),
  },
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

// Strukturisani podaci o firmi. Samo činjenice koje su na sajtu: bez izmišljenog
// `priceRange`, ocena ni adrese ulice (na bebisiterka.rs je izmišljena cena u
// JSON-LD bila P0 nalaz audita). Nova činjenica ide prvo na sajt, pa u schema.
const organizationSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'LocalBusiness'],
      '@id': ORG_ID,
      name: NAZIV,
      description:
        'Iznajmljivanje profesionalnih Trotec isušivača vlage i usluga isušivanja prostora u Beogradu i širom Srbije.',
      url: SITE_URL,
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.png` },
      image: OG_SLIKA[0].url,
      telephone: TELEFON.e164,
      email: EMAIL,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Beograd',
        addressCountry: 'RS',
      },
      areaServed: { '@type': 'Country', name: 'Srbija' },
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '00:00',
        closes: '23:59',
      },
      knowsAbout: [
        'iznajmljivanje isušivača vlage',
        'industrijski odvlaživači vazduha',
        'isušivanje posle poplave',
        'isušivanje zidova i podruma',
        'isušivanje košuljice i estriha',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: SITE_URL,
      name: NAZIV,
      inLanguage: 'sr-Latn',
      publisher: { '@id': ORG_ID },
    },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sr">
      <head>
        <JsonLd data={organizationSchema} />
      </head>
      <body className={`${inter.variable} font-sans`}>
        {/* Google Consent Mode v2: sve odbijeno dok posetilac ne prihvati.
            Postoji samo kad je podešen GTM (NEXT_PUBLIC_GTM_ID); bez njega
            sajt ne postavlja nikakve kolačiće ni skripte trećih strana. */}
        {GTM_ID && (
          <Script id="consent-default" strategy="beforeInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('consent', 'default', {
                ad_storage: 'denied',
                ad_user_data: 'denied',
                ad_personalization: 'denied',
                analytics_storage: 'denied',
                wait_for_update: 500
              });
              window.gtag = gtag;
            `}
          </Script>
        )}
        <Header />
        <main>{children}</main>
        <Footer />
        <Merenje />
      </body>
    </html>
  )
}
