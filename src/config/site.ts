/**
 * ZENTRALE BETRIEBSDATEN – EINZIGE QUELLE DER WAHRHEIT
 * ====================================================
 * Alle Bausteine (Header, Footer, JSON-LD-Schema, Meta-Tags) lesen NAP-Daten
 * ausschließlich aus dieser Datei. Dadurch sind Name, Adresse und Telefon
 * zeichengenau überall identisch (NAP-Konsistenz).
 *
 * >>> ALLE mit «...» markierten Platzhalter durch die echten Werte ersetzen. <<<
 * Solange «...»-Werte enthalten sind, darf die Seite NICHT live gehen.
 * Nichts erfinden: was nicht bestätigt ist, bleibt Platzhalter oder wird entfernt.
 */

export const site = {
  // --- Identität / Impressum ---
  legalName: "«BETRIEBSNAME laut Impressum»", // z. B. "Muster Abbruch GmbH"
  brandName: "«KURZ-/MARKENNAME»", // für Logo/Titel, z. B. "Muster Abbruch"
  legalForm: "«RECHTSFORM»", // z. B. "GmbH", "e.U."

  // --- NAP: Name / Adresse / Telefon (zeichengenau!) ---
  address: {
    street: "«STRASSE HAUSNUMMER»",
    postalCode: "«PLZ»",
    city: "«ORT»",
    region: "«BUNDESLAND»", // z. B. "Wien"
    country: "AT",
    countryName: "Österreich",
  },

  // Einheitliches Anzeigeformat UND maschinenlesbares E.164-Format:
  phoneDisplay: "«+43 1 234 56 78»", // exakt so, wie es überall sichtbar steht
  phoneE164: "«+43123456789»", // ohne Leerzeichen, für tel:-Links & Schema

  email: "«office@ihre-domain.at»",

  // --- Erreichbarkeit ---
  // Wochentage nach schema.org-Kürzeln; Zeiten im 24h-Format "HH:MM".
  openingHours: [
    { days: ["Mo", "Tu", "We", "Th", "Fr"], opens: "07:00", closes: "18:00" },
    { days: ["Sa"], opens: "08:00", closes: "12:00" },
    // Notdienst/24h? -> hier ergänzen oder Zeile entfernen.
  ],
  availabilityNote: "«z. B. Terminvereinbarung auch außerhalb der Zeiten»",

  // --- Online-Präsenz ---
  domain: "https://IHRE-DOMAIN.at", // muss mit `site` in astro.config.mjs übereinstimmen
  googleBusinessProfile: "«https://…google-business-profil-url…»",
  // Weitere bestätigte Profile (Facebook, Herold, WKO …) -> als sameAs genutzt:
  sameAs: [
    // "«https://…»",
  ],

  // --- Einzugsgebiet ---
  // Bestimmt lokale Landingpages. Nur Orte mit ECHTEM ortsspezifischem Inhalt.
  serviceAreaLabel: "«Wien und Umgebung»", // Klartext für Fließtext/Meta
  serviceAreaPlaces: [
    // "Wien", "Klosterneuburg", "Schwechat", …  (steuert /abbruch/[ort]/ etc.)
  ],

  // --- Bewertungen ---
  // AggregateRating NUR eintragen, wenn echte Bewertungen vorliegen – sonst leer lassen.
  aggregateRating: null as null | {
    ratingValue: number;
    reviewCount: number;
  },
} as const;

/** Adresse einzeilig, für Footer/Meta. */
export const addressOneLine = `${site.address.street}, ${site.address.postalCode} ${site.address.city}`;

/** Ist noch ein «Platzhalter» im Wert? (für Vorab-Checks nutzbar) */
export const isPlaceholder = (v: string): boolean => v.includes("«");
