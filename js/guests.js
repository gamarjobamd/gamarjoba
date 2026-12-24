/* Gamarjoba — галерея гостей на главной: лайтбокс.

   Фото в разметке — обычные ссылки на посты в Instagram, поэтому без JS
   галерея остаётся рабочей. Здесь обычный клик перехватывается и открывает
   фото крупно; ссылка на пост переезжает на кнопку под ним.
   Подключается ПОСЛЕ i18n.js (нужен tr()) и ДО main.js: классы появления
   вешаются здесь, чтобы без JS заголовок секции не остался скрытым. */

(() => {
  "use strict";

  const section = document.getElementById("guests");
  if (!section) return;

  section.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add(el.dataset.reveal));

  const items = [...section.querySelectorAll(".guests__item")];
  const canDialog = typeof HTMLDialogElement === "function" && "showModal" in HTMLDialogElement.prototype;
  if (!items.length || !canDialog) return; /* старый браузер: фото ведут в Instagram */

  const arrow = (d) =>
    `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;

  const box = document.createElement("dialog");
  box.className = "guests-box";
  box.setAttribute("aria-label", tr("guestsDialog"));
  box.innerHTML = `
    <div class="guests-box__top">
      <span class="guests-box__count" aria-live="polite"></span>
      <button class="guests-box__btn guests-box__btn--close" type="button" aria-label="${tr("ccClose")}">${arrow("M6 6l12 12M18 6L6 18")}</button>
    </div>
    <div class="guests-box__stage">
      <picture><source type="image/webp" /><img alt="" draggable="false" /></picture>
      <button class="guests-box__btn guests-box__btn--prev" type="button" aria-label="${tr("guestsPrev")}">${arrow("M15 5l-7 7 7 7")}</button>
      <button class="guests-box__btn guests-box__btn--next" type="button" aria-label="${tr("guestsNext")}">${arrow("M9 5l7 7-7 7")}</button>
    </div>
    <div class="guests-box__foot">
      <a class="hero__cta guests-box__link" target="_blank" rel="noopener">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.3" cy="6.7" r="0.9" fill="currentColor" stroke="none"/></svg>
        <span>${tr("guestsView")}</span>
      </a>
    </div>`;
  document.body.appendChild(box);

  const $ = (s) => box.querySelector(s);
  const img = $("img");
  const source = $("source");
  const count = $(".guests-box__count");
  const link = $(".guests-box__link");
  const stage = $(".guests-box__stage");
  let current = 0;

  function show(i) {
    current = (i + items.length) % items.length;
    const item = items[current];
    source.srcset = `${item.dataset.full}.webp`;
    img.src = `${item.dataset.full}.jpg`;
    img.alt = item.querySelector("img").alt;
    link.href = item.href;
    count.textContent = `${current + 1} / ${items.length}`;
  }

  items.forEach((item, i) => {
    item.addEventListener("click", (e) => {
      /* Cmd/Ctrl/Shift-клик — это просьба открыть ссылку, не мешаем */
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      show(i);
      document.body.classList.add("guests-lock");
      box.showModal();
    });
  });

  box.addEventListener("close", () => {
    document.body.classList.remove("guests-lock");
    items[current].focus({ preventScroll: true });
  });

  $(".guests-box__btn--close").addEventListener("click", () => box.close());
  $(".guests-box__btn--prev").addEventListener("click", () => show(current - 1));
  $(".guests-box__btn--next").addEventListener("click", () => show(current + 1));

  /* Esc закрывает сам <dialog>. Дальше событие не пускаем: на document его
     слушают баннеры меню и корзина и закрылись бы вместе с фото. */
  box.addEventListener("keydown", (e) => {
    e.stopPropagation();
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
  });

  /* ── Свайп и клик по фону ── */
  let startX = null;
  let startY = 0;
  let swiped = false;
  stage.addEventListener("touchstart", (e) => {
    swiped = false;
    startX = e.touches.length === 1 ? e.touches[0].clientX : null;
    startY = e.touches[0].clientY;
  }, { passive: true });
  stage.addEventListener("touchend", (e) => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;
    startX = null;
    if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.3) return;
    swiped = true;
    show(current + (dx < 0 ? 1 : -1));
  }, { passive: true });
  box.addEventListener("click", (e) => {
    if (swiped) { swiped = false; return; }
    if (e.target.closest("button, a, img")) return;
    box.close();
  });
})();
