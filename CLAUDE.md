# isusivanje.rs — uputstvo za Claude Code

Sajt firme za isušivanje vlage (Beograd/Srbija, iznajmljivanje isušivača Trotec 24/7).
Sajt je na srpskom (latinica). Sav vidljivi tekst piši na srpskom, bez AI fraza i bez praznih marketinških floskula.

## Stack
- Next.js 14 (App Router), TypeScript, Tailwind CSS
- Blog: Markdown fajlovi u `content/blog/` (gray-matter + remark)
- Hosting: Vercel, povezan sa GitHub repoom. **Push na `main` = odmah ide u produkciju.**
- Domen: `https://isusivanje.rs` (canonical, sitemap i JSON-LD već koriste taj domen)

## Struktura
- `app/` — stranice (`page.tsx` početna, `kontakt`, `o-nama`, `galerija`, `blog`, `trotec-oprema`, `termalne-kamere`, `ozonizator`, `usisivaci-za-vodu`)
- `app/layout.tsx` — globalni SEO metadata, canonical (`'./'` = svaka stranica dobija svoj), JSON-LD podaci o firmi
- `app/sitemap.ts`, `app/robots.ts` — nova stranica mora biti ručno dodata u sitemap
- `components/` — Header, Footer, zajedničke komponente
- `content/blog/*.md` — blog postovi
- `public/images/` — slike (blog slike, galerija `teren-slika-NN`, oprema)
- `next.config.js` — redirekti (stari WordPress `?p=ID` linkovi i `/trotek-oprema`)

## Kako se dodaje blog post
1. Napravi `content/blog/<slug>.md` (slug je URL: `/blog/<slug>`, bez dijakritika, mala slova, crtice).
2. Frontmatter:
   ```
   ---
   title: "Naslov"
   date: "YYYY-MM-DD"
   excerpt: "Kratak opis, 1–2 rečenice (ide u meta description i listu bloga)"
   coverImage: "/images/ime-slike.jpg"
   tags: ["tag1", "tag2"]
   ---
   ```
3. Slika ide u `public/images/`.
4. Post sa praznim `title` je rezervisano prazno mesto: na blogu se prikazuje kao prazna kartica i ne ulazi u sitemap. Ne brisati.
5. Slug posta dodaje se u sitemap automatski.

## Pravila sadržaja
- Brend se piše **Trotec** (ne „Trotek"). Stara adresa `/trotek-oprema` ima trajno preusmerenje.
- U blog tekstovima ne navoditi tačan broj dana trajanja isušivanja.
- Kontakt e-mail: `isusivanje.rs@gmail.com`. Telefon u tekstu mora biti `tel:` link, a „Pošaljite upit" otvara e-mail (dugme `btn-blue`).
- Ne izmišljati cene, reference, ocene ni garancije. Ako podatka nema u repou, pitaj vlasnika.

## Radni tok (obavezno)
1. Radi na grani, ne direktno na `main`: `git checkout -b <opis-izmene>`.
2. Pre svakog pusha pokreni `npm run build`. Ako pada, ne pushuj.
3. Push grane → Vercel napravi preview adresu. Proveri je pre spajanja.
4. Spajanje u `main` (PR ili merge) objavljuje izmenu na `isusivanje.rs`.
5. Poruke commita na srpskom, kratke i konkretne (npr. „Blog: novi tekst o buđi na plafonu").

## Lokalno
```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # provera pre pusha
```

## Šta se ne radi bez pitanja vlasniku
- Brisanje stranica ili postova (gubi se SEO; ako mora, dodaj 301 u `next.config.js`).
- Promena URL-a postojeće stranice bez 301 redirekta.
- Promena domena, DNS-a ili Vercel podešavanja.
- Dodavanje skripti trećih strana (analitika, chat, pikseli).
- Nikad ne commit-ovati `.env*` fajlove ni ključeve.
