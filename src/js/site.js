// Filtre des réalisations + carrousel de l'accueil (vanilla JS)
(() => {
  // --- Filtre : Tous / Habiter / Travailler / Apprendre / Accompagner
  const filters = document.querySelectorAll(".filters__btn");
  const cards = document.querySelectorAll(".project-card");
  if (filters.length && cards.length) {
    filters.forEach((btn) => {
      btn.addEventListener("click", () => {
        const f = btn.dataset.filter;
        filters.forEach((b) => {
          const on = b === btn;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-pressed", String(on));
        });
        cards.forEach((card) => {
          const cats = card.dataset.categories.trim().split(/\s+/);
          card.hidden = !(f === "tous" || cats.includes(f));
        });
      });
    });
  }

  // --- Carrousel : défilement horizontal + boutons précédent / suivant
  document.querySelectorAll("[data-slider]").forEach((slider) => {
    const track = slider.querySelector(".slider__track");
    const step = () => {
      const slide = track.querySelector(".slider__slide");
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      return slide ? slide.getBoundingClientRect().width + gap : track.clientWidth;
    };
    slider.querySelectorAll(".slider__btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const dir = Number(btn.dataset.dir);
        const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
        const atStart = track.scrollLeft <= 2;
        if (dir > 0 && atEnd) track.scrollTo({ left: 0, behavior: "smooth" });
        else if (dir < 0 && atStart) track.scrollTo({ left: track.scrollWidth, behavior: "smooth" });
        else track.scrollBy({ left: dir * step(), behavior: "smooth" });
      });
    });
  });
})();
