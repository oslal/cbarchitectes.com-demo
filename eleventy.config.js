// Eleventy 3 — démo cbarchitectes.com sur GitHub Pages
// IMPORTANT : tout lien ou chemin interne passe par le filtre `| url`
// pour que le pathPrefix (/cbarchitectes.com-demo/) soit ajouté.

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

  // Données globales du site (en-tête, menu, pied de page)
  eleventyConfig.addGlobalData("site", {
    name: "CB Architectes",
    lang: "fr-CA",
    locale: "fr_CA",
    menu: [
      { label: "Approche", url: "/approche/", image: "/img/menu/approche.webp" },
      { label: "Équipe", url: "/equipe/", image: "/img/menu/equipe.webp" },
      { label: "Réalisations", url: "/realisations/", image: "/img/menu/realisations.webp" },
      { label: "Contact", url: "/contact/", image: "/img/menu/contact.webp" },
    ],
    social: [
      { label: "Facebook", url: "https://www.facebook.com/cbarchitectesinc" },
      { label: "Instagram", url: "https://www.instagram.com/cb.architectes/" },
      { label: "Vimeo", url: "https://vimeo.com/cbarchi" },
    ],
    address: ["1918, rue Frontenac", "Montréal, Qc H2K 2Z1"],
    designer: { label: "Minimal", url: "https://www.agenceminimal.com/" },
    photoCredit: "Félix Audette",
    copyright: "© 2023 CB Architectes Inc. Tous droits réservés.",
  });
}

export const config = {
  dir: {
    input: "src",
    includes: "_includes",
    data: "_data",
    output: "_site",
  },
  pathPrefix: "/cbarchitectes.com-demo/",
  templateFormats: ["njk", "md"],
  htmlTemplateEngine: "njk",
  markdownTemplateEngine: "njk",
};
