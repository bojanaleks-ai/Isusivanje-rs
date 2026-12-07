'use client'

import { GTM_ID } from '@/lib/gtm'
import { ponistiPristanak } from '@/components/Merenje'

/** Link u podnožju za promenu/povlačenje pristanka. Vidljiv samo kad merenje postoji. */
export default function PodesavanjeKolacica({ className }: { className?: string }) {
  if (!GTM_ID) return null
  return (
    <button type="button" onClick={ponistiPristanak} className={className}>
      Podešavanja kolačića
    </button>
  )
}
