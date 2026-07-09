// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// WICHTIG: `site` auf die echte Produktions-Domain setzen (mit https://, ohne
// abschließenden Slash). Dieser Wert steuert Canonicals, Open-Graph-URLs und die
// automatisch generierte XML-Sitemap. Solange hier ein Platzhalter steht, ist die
// Seite technisch lauffähig, aber noch nicht live-tauglich.
export default defineConfig({
  site: "https://IHRE-DOMAIN.at",

  // Verzeichnis-URLs mit Trailing Slash erzwingen: /abbruch/ statt /abbruch
  // Astro erzeugt dann /abbruch/index.html; interne Links enden konsequent auf "/".
  trailingSlash: "always",
  build: {
    format: "directory",
  },

  integrations: [
    sitemap({
      // Nur echte, indexierbare Canonicals in die Sitemap. Rechtsseiten und die
      // 404 werden ausgeschlossen (die 404 ist ohnehin nicht statisch gelistet).
      filter: (page) =>
        !page.includes("/impressum") && !page.includes("/datenschutz"),
    }),
  ],

  // Bildoptimierung/Assets: moderne Formate, Astro komprimiert Assets im Build.
  compressHTML: true,
});
