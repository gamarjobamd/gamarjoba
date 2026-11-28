/* Gamarjoba — всплывающие баннеры праздничных меню на главной.

   При первом заходе на сайт показывает по очереди два меню: сначала
   Ревелион 2027, после его закрытия — корпоративное. Разметку вставляет
   сам в конец body (как cookie-consent.js), в index.html ничего, кроме
   подключения файла, не появляется.

   Показ — один раз на браузер: после того как оба баннера закрыты,
   в localStorage пишется флаг (ключ и назначение см. js/cookies.js).
   Подключается ПОСЛЕ i18n.js: пользуется его tr(). */

(() => {
  "use strict";

  if (typeof tr !== "function") return;

  const SEEN_KEY = "gamarjoba-promo-2027-seen";

  let seen = false;
  try {
    seen = localStorage.getItem(SEEN_KEY) === "1";
  } catch (_) {
    /* приватный режим — считаем, что не показывали, но и не будем пытаться запомнить */
  }
  if (seen) return;

  const PROMOS = [
    {
      id: "promoRevelion",
      img: "assets/promo/revelion-2027.jpg",
      webp: "assets/promo/revelion-2027.webp",
      altKey: "promoRevelionAlt",
      menuHash: "revelion",
    },
    {
      id: "promoCorporativ",
      img: "assets/promo/corporativ-2027.jpg",
      webp: "assets/promo/corporativ-2027.webp",
      altKey: "promoCorporateAlt",
      menuHash: "corporativ",
    },
  ];

  function buildModal(promo) {
    const el = document.createElement("div");
    el.className = "promo-modal";
    el.id = promo.id;
    const alt = tr(promo.altKey);
    el.innerHTML = `
      <div class="promo-modal__back"></div>
      <div class="promo-modal__card" role="dialog" aria-modal="true" aria-label="${alt}">
        <button class="promo-modal__close" type="button" aria-label="${tr("ccClose")}">✕</button>
        <picture class="promo-modal__img">
          <source srcset="${promo.webp}" type="image/webp" />
          <img src="${promo.img}" alt="${alt}" loading="eager" decoding="async" />
        </picture>
        <div class="promo-modal__actions">
          <a class="hero__cta" href="tel:+37369904304">
            <span>${tr("bookCta")}</span>
          </a>
          <a class="hero__cta hero__cta--ghost" href="https://wa.me/37369904304?text=${encodeURIComponent(alt)}" target="_blank" rel="noopener">
            <span>${tr("bookWhatsApp")}</span>
          </a>
          <a class="hero__cta hero__cta--ghost" href="/menu#${promo.menuHash}">
            <span>${tr("promoViewMenu")}</span>
          </a>
        </div>
      </div>`;
    document.body.appendChild(el);
    return el;
  }

  function showSequence(index) {
    if (index >= PROMOS.length) {
      try {
        localStorage.setItem(SEEN_KEY, "1");
      } catch (_) {
        /* нечего сохранять — покажем ещё раз в следующий раз, не критично */
      }
      return;
    }

    const el = buildModal(PROMOS[index]);
    let closed = false;

    function close() {
      if (closed) return;
      closed = true;
      el.classList.remove("is-open");
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      setTimeout(() => {
        el.remove();
        showSequence(index + 1);
      }, 350); /* совпадает с transition у .promo-modal в CSS */
    }

    function onKey(e) {
      if (e.key === "Escape") close();
    }

    el.querySelector(".promo-modal__close").addEventListener("click", close);
    el.querySelector(".promo-modal__back").addEventListener("click", close);
    document.addEventListener("keydown", onKey);

    document.body.style.overflow = "hidden";
    /* двойной rAF — чтобы браузер успел применить начальное (закрытое)
       состояние до того, как добавится is-open, и transition не схлопнулся */
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("is-open")));
  }

  function start() {
    setTimeout(() => showSequence(0), 900);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
