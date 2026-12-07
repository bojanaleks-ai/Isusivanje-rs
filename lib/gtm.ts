/**
 * Merenje. GTM se učitava SAMO ako je podešen `NEXT_PUBLIC_GTM_ID` (Vercel →
 * Settings → Environment Variables) i SAMO posle što posetilac klikne „Prihvati".
 * Bez ID-a sajt ne radi nikakvo praćenje i ne prikazuje baner za kolačiće.
 */
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || ''

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[]
    gtag?: (...args: unknown[]) => void
  }
}

/** Šalje događaj u dataLayer (nema efekta dok GTM nije učitan, bez greške). */
export function pushEvent(event: string, params?: Record<string, unknown>) {
  if (typeof window !== 'undefined' && window.dataLayer) {
    window.dataLayer.push({ event, ...params })
  }
}

/**
 * Događaji sajta. Svaki ima JEDNO značenje (na bebisiterka.rs je `generate_lead`
 * bio nejasan pa se nije mogao koristiti):
 *  - phone_click: posetilac je kliknuo na broj telefona (tel:)
 *  - email_click: posetilac je kliknuo na e-mail adresu (mailto:)
 * Oba se u GA4 označavaju kao „Key event" i jedine su konverzije sajta.
 */
export type Dogadjaj = 'phone_click' | 'email_click'
