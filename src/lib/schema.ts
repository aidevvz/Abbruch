/**
 * JSON-LD-Builder – erzeugt maschinenlesbare Schemas aus der zentralen Config.
 * Alle NAP-Werte stammen aus src/config/site.ts (keine Doppelpflege).
 *
 * Gebaut werden:
 *  - LocalBusiness + GeneralContractor (Kernsignal für lokales SEO/AEO/GEO)
 *  - Service (je Leistungsseite)
 *  - FAQPage (nur SICHTBARE Q&A – stärkster AEO/GEO-Hebel)
 *  - BreadcrumbList (Unterseiten)
 */
import { site, addressOneLine } from "../config/site";

const dayMap: Record<string, string> = {
  Mo: "https://schema.org/Monday",
  Tu: "https://schema.org/Tuesday",
  We: "https://schema.org/Wednesday",
  Th: "https://schema.org/Thursday",
  Fr: "https://schema.org/Friday",
  Sa: "https://schema.org/Saturday",
  Su: "https://schema.org/Sunday",
};

/** Stabile @id für das Unternehmen – so referenzieren alle Schemas dieselbe Entität. */
export const businessId = `${site.domain}/#business`;

export function localBusinessSchema() {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    // Zwei Typen: allgemeines LocalBusiness + spezifischer GeneralContractor.
    "@type": ["LocalBusiness", "GeneralContractor"],
    "@id": businessId,
    name: site.legalName,
    url: site.domain,
    telephone: site.phoneE164,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      postalCode: site.address.postalCode,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      addressCountry: site.address.country,
    },
    areaServed: site.serviceAreaPlaces.length
      ? site.serviceAreaPlaces.map((p) => ({ "@type": "City", name: p }))
      : site.serviceAreaLabel,
    openingHoursSpecification: site.openingHours.map((slot) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: slot.days.map((d) => dayMap[d]).filter(Boolean),
      opens: slot.opens,
      closes: slot.closes,
    })),
  };

  const sameAs = [site.googleBusinessProfile, ...site.sameAs].filter(
    (u) => u && !u.includes("«"),
  );
  if (sameAs.length) schema.sameAs = sameAs;

  // AggregateRating NUR wenn echte Bewertungen vorliegen.
  if (site.aggregateRating) {
    schema.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: site.aggregateRating.ratingValue,
      reviewCount: site.aggregateRating.reviewCount,
    };
  }

  return schema;
}

export function serviceSchema(opts: {
  name: string;
  serviceType: string;
  description: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    serviceType: opts.serviceType,
    description: opts.description,
    url: opts.url,
    provider: { "@id": businessId },
    areaServed: site.serviceAreaPlaces.length
      ? site.serviceAreaPlaces.map((p) => ({ "@type": "City", name: p }))
      : site.serviceAreaLabel,
  };
}

export type Faq = { question: string; answer: string };

/** Nur Fragen auszeichnen, die auf der Seite auch SICHTBAR als Q&A stehen. */
export function faqPageSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export type Crumb = { name: string; url: string };

export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: c.url,
    })),
  };
}

export { addressOneLine };
