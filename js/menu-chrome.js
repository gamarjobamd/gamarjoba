/* Gamarjoba — общая «обвязка» страниц-меню: проявление блоков при прокрутке,
   полоса прогресса и лёгкий параллакс заголовка. Один код для /menu
   (js/menu.js) и страниц событий /event1/, /event2/ (js/event-page.js). */

const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let io;

/* ── Проявление при прокрутке ──
   Обложка и подпись под ней размечены .reveal — без наблюдателя остались
   бы прозрачными. */
function revealAll() {
  if (!io) {
    io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -5% 0px" }
    );
  }
  document
    .querySelectorAll(".reveal:not(.is-visible), .reveal-lines:not(.is-visible)")
    .forEach((el) => io.observe(el));
}

/* ── Прогресс-бар + параллакс заголовка ── */
const progressBar = document.getElementById("progressBar");
const menuTitle = document.getElementById("menuTitle");
let ticking = false;
window.addEventListener(
  "scroll",
  () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      if (progressBar && max > 0) {
        progressBar.style.transform = `scaleX(${window.scrollY / max})`;
      }
      if (menuTitle && !REDUCED) {
        const y = window.scrollY;
        menuTitle.style.transform = `translateY(${y * 0.22}px)`;
        menuTitle.style.opacity = Math.max(0, 1 - y / (window.innerHeight * 0.6));
      }
      ticking = false;
    });
  },
  { passive: true }
);
