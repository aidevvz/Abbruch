# Website Abbruch & Entrümpelung

Statisch generierte Website (Astro), von Grund auf für **SEO, AEO und GEO** gebaut.
Der gesamte sichtbare Inhalt steht server-seitig im HTML (kein JS-Nachladen der
Kerninhalte), zwei strikt getrennte Content-Silos (Abbruch / Entrümpelung),
vollständige JSON-LD-Auszeichnung, saubere Meta-Tags, Sitemap, robots.txt und
llms.txt.

## Technik-Stack (und warum)

- **Astro 6** – erzeugt statisches HTML (SSG). Ideal für Core Web Vitals und dafür,
  dass Antwortmaschinen/LLM-Crawler den Inhalt ohne JS sehen.
- **@astrojs/sitemap** – generiert die XML-Sitemap automatisch (nur Canonicals).
- **Zentrale Config** (`src/config/site.ts`) als einzige Quelle für NAP-Daten →
  Name/Adresse/Telefon sind überall zeichengenau identisch.
- **Hosting: Netlify** baut das Repo automatisch (`astro build` → `dist`). Für ein
  rein statisches Astro-Projekt ist **kein Adapter** nötig.

## Lokal starten

```bash
npm install
npm run dev      # Entwicklungsserver
npm run build    # Produktions-Build nach dist/
npm run preview  # Build lokal ansehen
```

Voraussetzung: **Node ≥ 22.12** (siehe `.nvmrc`).

## Deployment: GitHub + Netlify

1. Diesen Ordner in ein GitHub-Repository pushen (`node_modules/` und `dist/`
   sind über `.gitignore` ausgeschlossen – nicht committen).
2. In Netlify: **Add new site → Import from Git → Repository wählen.**
   Netlify erkennt Astro automatisch (Build `npm run build`, Publish `dist`).
   Die mitgelieferte `netlify.toml` macht das explizit.
3. Eigene Domain verbinden und in den Netlify-Domain-Einstellungen die
   **Primary domain** festlegen – Netlify erzwingt dann HTTPS und leitet
   www ↔ non-www automatisch per 301 um.

## ⚠️ VOR GO-LIVE: Platzhalter ersetzen

Solange irgendwo `«…»` oder `IHRE-DOMAIN.at` steht, ist die Seite **nicht**
live-tauglich. Nichts erfinden – nur bestätigte Werte eintragen.

| Wert | Datei / Feld |
|---|---|
| Betriebsname, Rechtsform | `src/config/site.ts` → `legalName`, `brandName`, `legalForm` |
| Adresse | `src/config/site.ts` → `address.*` |
| Telefon (Anzeige + `tel:`) | `src/config/site.ts` → `phoneDisplay`, `phoneE164` |
| E-Mail | `src/config/site.ts` → `email` |
| Öffnungszeiten | `src/config/site.ts` → `openingHours` |
| Einzugsgebiet / Orte | `src/config/site.ts` → `serviceAreaLabel`, `serviceAreaPlaces` |
| Google-Business-Profil | `src/config/site.ts` → `googleBusinessProfile` |
| **Domain** | `src/config/site.ts` → `domain` **und** `astro.config.mjs` → `site` (identisch, kleingeschrieben!) |
| Sitemap-Verweis + robots | `public/robots.txt` (Domain) |
| llms.txt | `public/llms.txt` (Name, Telefon, Domain, Einzugsgebiet) |
| Impressum / Datenschutz | `src/pages/impressum.astro`, `src/pages/datenschutz.astro` (Rechtstexte prüfen lassen) |
| OG-Bild | Datei `public/og-default.jpg` (1200×630) hinzufügen |
| Bewertungen | **nur** wenn echt: `site.ts` → `aggregateRating` setzen (sonst leer lassen) |
| Google-Map | `src/pages/kontakt.astro` → Platzhalter durch `<iframe loading="lazy">` ersetzen |

Suche nach verbliebenen Platzhaltern:

```bash
grep -rn "«\|IHRE-DOMAIN" src public
```

## Selbst prüfen (nach dem Build)

Ausgeführt und bestanden für diese Version (bitte nach Datenpflege wiederholen):

- Genau **ein `<h1>`** je Seite, saubere Überschriften-Hierarchie
- **Server-Rendering**: voller Text + Überschriften im initialen HTML
  (`grep "Zwei Gewerke" dist/index.html`)
- **JSON-LD** valide (LocalBusiness+GeneralContractor, Service, FAQPage,
  BreadcrumbList) – zusätzlich im
  [Rich-Results-Test](https://search.google.com/test/rich-results) prüfen
- **FAQPage** zeichnet nur sichtbare Fragen aus
- Titles/Descriptions je Seite **eindeutig**
- `robots.txt`, `sitemap-index.xml`, `llms.txt` erreichbar
- **Core Web Vitals** nach Deploy in
  [PageSpeed Insights](https://pagespeed.web.dev/) (mobil) gegenprüfen

## Formular-Anfragen

Das Kontaktformular ist für **Netlify Forms** vorbereitet (Feld `anliegen`
trennt Abbruch/Entrümpelung → getrenntes Conversion-Tracking). Nach dem ersten
Deploy erscheinen Einsendungen unter *Netlify → Forms*. Optional dort eine
E-Mail-Benachrichtigung einrichten.

## KI-/Antwort-Crawler

`public/robots.txt` **erlaubt** GPTBot, ClaudeBot, PerplexityBot und
Google-Extended standardmäßig (gut für Sichtbarkeit in KI-Antworten). Das ist
eine Geschäftsentscheidung – zum Aussperren die entsprechenden Blöcke in der
Datei einkommentieren.

## Noch offen (nächster Ausbau)

Diese Struktur ist die vollständige technische Grundlage. Nach Freigabe der
Betriebsdaten kommen dazu:

- restliche Leistungsseiten: `abbruch/teilabbruch`, `entkernung`, `betonabbruch`;
  `entruempelung/verlassenschaft`, `keller-dachboden`, `messie-wohnung`,
  `haushaltsaufloesung`
- **lokale Landingpages** je Ort aus dem Einzugsgebiet – technisch gleich,
  inhaltlich individuell (kein Duplicate mit nur getauschtem Ortsnamen)
- `/ratgeber/` (je Silo getaggt) und `/referenzen/` mit echten Projektfotos
- echte Bilder in WebP/AVIF mit `srcset`, sprechenden Dateinamen und Alt-Texten
- Search Console + Bing Webmaster Tools einrichten, Sitemap einreichen;
  DSGVO-konformes Analytics mit Consent (Banner darf Inhalt/Schema nicht verdecken)
