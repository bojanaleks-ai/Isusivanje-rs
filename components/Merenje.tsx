'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Script from 'next/script'
import { GTM_ID, pushEvent, type Dogadjaj } from '@/lib/gtm'

export const CONSENT_KEY = 'isusivanje-cookie-consent'

function grantConsent() {
  window.gtag?.('consent', 'update', {
    ad_storage: 'granted',
    ad_user_data: 'granted',
    ad_personalization: 'granted',
    analytics_storage: 'granted',
  })
}

/** Povlači pristanak: briše izbor i osvežava stranicu (GTM se tada ne učitava). */
export function ponistiPristanak() {
  try {
    localStorage.removeItem(CONSENT_KEY)
  } catch {
    // privatni prozor ili blokirano skladište: nema šta da se poništi
  }
  window.location.reload()
}

/** Odakle je klik: zaglavlje, podnožje ili sadržaj (ili `data-track` sekcije). */
function mestoKlika(el: Element): string {
  const oznaka = el.closest('[data-track]')?.getAttribute('data-track')
  if (oznaka) return oznaka
  if (el.closest('header')) return 'header'
  if (el.closest('footer')) return 'footer'
  return 'content'
}

export default function Merenje() {
  const [vidljiv, setVidljiv] = useState(false)
  const [gtmUkljucen, setGtmUkljucen] = useState(false)
  const banerRef = useRef<HTMLDivElement>(null)
  const [visinaBanera, setVisinaBanera] = useState(0)

  useEffect(() => {
    if (!GTM_ID) return
    let sacuvano: string | null = null
    try {
      sacuvano = localStorage.getItem(CONSENT_KEY)
    } catch {
      // blokirano skladište: tretiraj kao „nema izbora" i prikaži baner
    }
    if (sacuvano === 'accepted') {
      grantConsent()
      setGtmUkljucen(true)
    } else if (!sacuvano) {
      setVidljiv(true)
    }
    // 'declined' → GTM se nikad ne učitava
  }, [])

  // Klikovi na telefon i e-mail: jedan delegirani slušalac za ceo sajt.
  useEffect(() => {
    if (!GTM_ID) return
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href^="tel:"], a[href^="mailto:"]')
      if (!a) return
      const href = a.getAttribute('href') || ''
      const dogadjaj: Dogadjaj = href.startsWith('tel:') ? 'phone_click' : 'email_click'
      pushEvent(dogadjaj, { mesto: mestoKlika(a), putanja: window.location.pathname })
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  // Baner je zalepljen za dno, pa bi pokrio kraj stranice: dodaj razmak iste visine.
  useEffect(() => {
    const el = banerRef.current
    if (!vidljiv || !el) return
    const ro = new ResizeObserver(() => setVisinaBanera(el.offsetHeight))
    ro.observe(el)
    return () => ro.disconnect()
  }, [vidljiv])

  if (!GTM_ID) return null

  const prihvati = () => {
    try {
      localStorage.setItem(CONSENT_KEY, 'accepted')
    } catch {}
    grantConsent()
    setGtmUkljucen(true)
    setVidljiv(false)
  }
  const odbij = () => {
    try {
      localStorage.setItem(CONSENT_KEY, 'declined')
    } catch {}
    setVidljiv(false)
  }

  return (
    <>
      {gtmUkljucen && (
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
      )}
      {vidljiv && <div aria-hidden style={{ height: visinaBanera }} />}
      {vidljiv && (
        <div
          ref={banerRef}
          role="dialog"
          aria-label="Saglasnost za kolačiće"
          className="fixed bottom-0 left-0 right-0 z-50 border-t border-brand-700 bg-brand-900 p-4 shadow-[0_-4px_24px_rgba(0,0,0,0.4)]"
        >
          <div className="mx-auto flex max-w-4xl flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
            <p className="flex-1 text-xs leading-relaxed text-brand-200">
              Koristimo kolačiće za merenje poseta i unapređenje sajta, i to tek uz vašu saglasnost. Više u{' '}
              <Link href="/politika-privatnosti" className="text-cyan-400 underline hover:no-underline">
                politici privatnosti
              </Link>
              .
            </p>
            <div className="flex shrink-0 items-center gap-2">
              {/* Oba dugmeta jednako vidljiva: odbijanje ne sme biti sakriveno */}
              <button
                type="button"
                onClick={odbij}
                className="rounded-md border border-brand-300 px-5 py-2 text-xs font-bold text-white hover:bg-brand-700"
              >
                Odbij
              </button>
              <button
                type="button"
                onClick={prihvati}
                className="rounded-md border border-brand-300 bg-white px-5 py-2 text-xs font-bold text-black hover:bg-brand-100"
              >
                Prihvati
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
