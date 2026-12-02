// Curseur carré de 18px qui suit la souris (souris uniquement, pas au toucher)
(() => {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  const cursor = document.createElement("div");
  cursor.className = "cursor";
  cursor.setAttribute("aria-hidden", "true");
  document.body.appendChild(cursor);

  const HALF = 9;
  let x = 0;
  let y = 0;
  let frame = 0;

  window.addEventListener(
    "mousemove",
    (e) => {
      x = e.clientX;
      y = e.clientY;
      cursor.classList.add("is-visible");
      if (!frame) {
        frame = requestAnimationFrame(() => {
          cursor.style.transform = `translate3d(${x - HALF}px, ${y - HALF}px, 0)`;
          frame = 0;
        });
      }
    },
    { passive: true }
  );

  document.documentElement.addEventListener("mouseleave", () => {
    cursor.classList.remove("is-visible");
  });
})();
