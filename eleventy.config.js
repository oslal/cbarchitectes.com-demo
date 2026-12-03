// Eleventy 3 — démo cbarchitectes.com sur GitHub Pages
// IMPORTANT : tout lien ou chemin interne passe par le filtre `| url`
// (ou par les shortcodes ci-dessous) pour ajouter le pathPrefix.

import fs from "node:fs";
import path from "node:path";

const PATH_PREFIX = "/cbarchitectes.com-demo/";
const withPrefix = (p) => PATH_PREFIX + String(p).replace(/^\/+/, "");
const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

export default function (eleventyConfig) {
  // Fichiers copiés tels quels dans _site/
  eleventyConfig.addPassthroughCopy({
    "src/css": "css",
    "src/js": "js",
    "src/fonts": "fonts",
    "src/img": "img",
    "src/robots.txt": "robots.txt",
    ".nojekyll": ".nojekyll",
  });

  // {% media "img/dossier/fichier.jpg", "texte alternatif", "3/2", "classe" %}
  // Si le fichier existe dans src/, affiche l'image. Sinon : bloc gris pâle.
  eleventyConfig.addShortcode("media", (src, alt = "", ratio = "", cls = "") => {
    const style = ratio ? ` style="aspect-ratio:${ratio}"` : "";
    if (src && fs.existsSync(path.join("src", src))) {
      return `<img class="media ${cls}" src="${withPrefix(src)}" alt="${esc(alt)}" loading="lazy" decoding="async"${style}>`;
    }
    return `<div class="media media--placeholder ${cls}"${style} role="img" aria-label="${esc(alt || "Image à venir")}"><span>${esc(src)}</span></div>`;
  });

  // {% videoPlaceholder "Description", "16/9", "classe" %} — les vidéos ne vont jamais dans le dépôt
  eleventyConfig.addShortcode("videoPlaceholder", (label = "Vidéo", ratio = "16/9", cls = "") => {
    return `<div class="media media--placeholder media--video ${cls}" style="aspect-ratio:${ratio}" role="img" aria-label="${esc(label)}"><span>Vidéo — ${esc(label)}</span></div>`;
  });

  // Filtres utilitaires : {% if "img/x.jpg" | exists %} et {{ "img/x.jpg" | prefixed }}
  eleventyConfig.addFilter("exists", (p) => Boolean(p) && fs.existsSync(path.join("src", p)));
  eleventyConfig.addFilter("prefixed", (p) => withPrefix(p));

  // Projets : un fichier Markdown par projet dans src/projets/
  eleventyConfig.addCollection("projets", (api) =>
    api.getFilteredByGlob("src/projets/*.md").sort((a, b) => (a.data.order ?? 999) - (b.data.order ?? 999))
  );

  // Données globales du site (en-tête, menu, pied de page)
  eleventyConfig.addGlobalData("site", {
    name: "CB Architectes",
    lang: "fr-CA",
    locale: "fr_CA",
    menu: [
      { label: "Approche", url: "/approche/", image: "img/menu/approche.webp" },
      { label: "Équipe", url: "/equipe/", image: "img/menu/equipe.webp" },
      { label: "Réalisations", url: "/realisations/", image: "img/menu/realisations.webp" },
      { label: "Contact", url: "/contact/", image: "img/menu/contact.webp" },
    ],
    social: [
      { label: "Facebook", url: "https://www.facebook.com/cbarchitectesinc" },
      { label: "Instagram", url: "https://www.instagram.com/cb.architectes/" },
      { label: "Vimeo", url: "https://vimeo.com/cbarchi" },
    ],
    address: ["1918, rue Frontenac", "Montréal, Qc H2K 2Z1"],
    email: "info@cbarchitectes.com",
    emailJobs: "candidatures@cbarchitectes.com",
    phone: "514 904.0015",
    phoneHref: "tel:+15149040015",
    designer: { label: "Minimal", url: "https://www.agenceminimal.com/" },
    photoCredit: "Félix Audette",
    copyright: "© 2023 CB Architectes Inc. Tous droits réservés.",
    categories: ["Habiter", "Travailler", "Apprendre", "Accompagner"],
  });
}

export const config = {
  dir: {
    input: "src",
    includes: "_includes",
    data: "_data",
    output: "_site",
  },
  pathPrefix: PATH_PREFIX,
  templateFormats: ["njk", "md"],
  htmlTemplateEngine: "njk",
  markdownTemplateEngine: "njk",
};
