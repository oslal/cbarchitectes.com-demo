// En-tête et menu plein écran (vanilla JS)
(() => {
  const root = document.documentElement;
  const header = document.getElementById("site-header");
  const toggle = document.getElementById("menu-toggle");
  const menu = document.getElementById("menu-page");
  if (!header || !toggle || !menu) return;

  const links = [...menu.querySelectorAll(".menu-nav a")];
  // Un élément par lien : <img> si l'image existe, sinon <span> vide
  const images = [...menu.querySelectorAll(".menu-images > *")];

  // --- En-tête : état « défilé » (seuil à vérifier contre le site actuel)
  const SCROLL_THRESHOLD = 50;
  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > SCROLL_THRESHOLD);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // --- Images de fond au survol des liens
  const showImage = (index) => {
    images.forEach((img, i) => img.classList.toggle("is-active", i === index));
    menu.classList.toggle("has-image", images[index]?.tagName === "IMG");
  };
  const clearImage = () => {
    images.forEach((img) => img.classList.remove("is-active"));
    menu.classList.remove("has-image");
  };

  links.forEach((link, i) => {
    link.style.setProperty("--i", i);
    link.addEventListener("mouseenter", () => showImage(i));
    link.addEventListener("focus", () => showImage(i));
  });
  menu.querySelector(".menu-nav").addEventListener("mouseleave", clearImage);

  // --- Ouvrir / fermer
  const isOpen = () => root.classList.contains("menu-open");

  const setOpen = (open) => {
    root.classList.toggle("menu-open", open);
    menu.inert = !open;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    if (open) {
      links[0]?.focus({ preventScroll: true });
    } else {
      clearImage();
    }
  };

  toggle.addEventListener("click", () => setOpen(!isOpen()));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen()) {
      setOpen(false);
      toggle.focus();
    }
  });
})();
