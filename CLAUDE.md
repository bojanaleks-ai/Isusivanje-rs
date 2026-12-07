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
- `app/layout.tsx` — globalni SEO metadata, canonical (`'./'` = svaka stranica dobija svoj), JSON-LD podaci o firmi, Consent Mode
- `lib/site.ts` — JEDAN izvor istine: domen, telefon, e-mail, OG slika, `ogOsnova()`, `jsonLdScript()`, `breadcrumbSchema()`, `faqSchema()`
- `components/JsonLd.tsx` — jedini dozvoljen način da se ubaci JSON-LD
- `components/Merenje.tsx`, `lib/gtm.ts` — baner za kolačiće, GTM (tek posle pristanka), praćenje klikova
- `app/sitemap.ts`, `app/robots.ts`, `public/llms.txt` — nova stranica mora biti ručno dodata u sitemap i `llms.txt`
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

## Pozicioniranje
Sajt je pre svega **iznajmljivanje isušivača vlage** (Trotec TTK 400/500/570 ECO + prateća oprema) za celu Srbiju,
uz uslugu isušivanja. Mogu doći air cooleri i termalne kamere. Svaka nova kategorija dobija sopstvenu stranicu
(`app/<kategorija>/page.tsx`) po uzoru na `app/trotec-oprema/page.tsx`: odgovor u prvom pasusu, tabela modela,
FAQ u običnom HTML-u, `breadcrumbSchema`, `faqSchema`, sopstveni `openGraph` (`ogOsnova`), unos u sitemap i `llms.txt`.

## SEO / GEO / AEO pravila (naučena na bebisiterka.rs)
- **Nikad izmišljeni podaci u JSON-LD.** Bez `priceRange`, `Offer` sa cenom, ocena ni adrese ulice dok ne postoje
  stvarni podaci na sajtu. (Na bebisiterka.rs je izmišljena cena u JSON-LD bila P0 nalaz audita.)
- **Jedna definicija svake tvrdnje na celom sajtu** (rok, područje rada, cena). Ne sme da se razlikuje između stranica.
- **`openGraph` se spaja plitko:** stranica sa sopstvenim `openGraph` gubi sliku iz korena. Uvek `...ogOsnova('/putanja')`.
  Koren NEMA `og:url` namerno (inače svaka stranica nasledi adresu početne).
- **JSON-LD samo kroz `<JsonLd />`** (escape-uje `<`), nikad goli `JSON.stringify`.
- **FAQ tekst mora biti u HTML-u od početka**, ne tek posle klika. Odgovor u prvoj rečenici (AEO).
- **Naslovi:** `<title>` do 70 znakova sa brendom (template dodaje ` | Isusivanje.rs`, nemoj ga ponavljati);
  meta description 70–170. Za dugačke blog naslove koristi `seoTitle` i `seoDescription` u frontmatteru (H1 ostaje pun).
- **`lastModified` u sitemapu samo sa stvarnim datumom**, nikad `new Date()`.
- **Interno povezivanje:** svaki blog post vodi na bar još jedan članak i na `/trotec-oprema` (radi se automatski).
- `robots.ts` imenuje AI botove (GPTBot, ClaudeBot, PerplexityBot...) i svaka imenovana grupa ponavlja `DISALLOW`.
- Ne širiti gradske stranice dok ne postoje stvarni podaci o isporuci po gradu (vidi „Otvoreno").

## Merenje
- Radi tek kad je u Vercelu podešen `NEXT_PUBLIC_GTM_ID` (Production i Preview). Bez njega nema banera ni praćenja.
- Consent Mode v2: sve `denied` po defaultu, GTM se učitava tek posle „Prihvati". „Odbij" ne učitava ništa.
- Dva događaja, svaki sa jednim značenjem: `phone_click` (tel:) i `email_click` (mailto:). Parametri: `mesto`
  (`header`, `footer`, `content` ili `data-track` sekcije) i `putanja`. Ovo su jedine konverzije; u GA4 ih označiti kao Key events.
- Novi `tel:`/`mailto:` linkovi se prate sami. Ne dodavati `onClick` događaje ručno.
- U GA4 podesiti internal traffic filter (IP vlasnika) pre nego što se čitaju brojevi.
- Search Console: potvrda preko DNS-a (Loopia), ili `GOOGLE_SITE_VERIFICATION` env varijabla.

## Brzina
- Font Inter ima `latin` + `latin-ext` (bez ovoga č, ć, š, ž, đ padaju na sistemski font).
- Slike uvek kroz `next/image` sa `sizes`; samo prva slika iznad pregiba ima `priority`.
- U serverskim komponentama za pojedinačan link koristi `<a>` ako stranica inače nema `<Link>` (svaki `<Link>` dodaje ~9 kB JS).
- Security headeri i keš su u `next.config.js`. CSP namerno nije uključen (traži izveštavanje o blokadama).
- Pre svakog pusha: `npm run build`, pa `npm start` i u drugom terminalu `npm run check:seo`. Skripta proverava canonical,
  OG, JSON-LD, naslove, opise, jedan H1, alt atribute i interne linkove za svaku stranicu iz sitemapa.

## Radni tok (obavezno)
1. Radi na grani, ne direktno na `main`: `git checkout -b <opis-izmene>`.
2. Pre svakog pusha pokreni `npm run build` i `npm run check:seo`. Ako padaju, ne pushuj.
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
- Dodavanje skripti trećih strana (analitika, chat, pikseli). Sve ide kroz GTM, ne direktno u kod.
- Cene, popusti, depozit, rokovi isporuke: samo kad ih vlasnik navede. Ne izmišljati.
- Nikad ne commit-ovati `.env*` fajlove ni ključeve.
