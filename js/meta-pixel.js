/* Gamarjoba — Meta Pixel.

   НЕ придумывает своё согласие: подключается к баннеру из js/cookie-consent.js
   и ждёт категорию "marketing" в cookie gmj_consent. Своего хранилища нет —
   ни localStorage, ни отдельной cookie для выбора пользователя: источник
   истины один, и это gmj_consent.

   Порядок в HTML важен: этот файл — defer, и должен идти ПОСЛЕ
   js/cookie-consent.js (тоже defer), иначе window.gmjConsent ещё не
   существует в момент первой проверки ниже. Defer-скрипты исполняются в
   порядке появления в документе, так что порядок строк в HTML и есть
   порядок исполнения.

   Если согласие уже есть при загрузке страницы — pixel грузится сразу.
   Если пользователь откроет «Настройки cookie» позже и включит маркетинг —
   ловим событие gmj:consent и грузим pixel без перезагрузки страницы.
   Отказ или ещё не решённый выбор — ничего не грузим и ничего не ждём. */

(() => {
  "use strict";

  const PIXEL_ID = "1647617066845381";
  let loaded = false;

  function loadPixel() {
    if (loaded) return;
    loaded = true;

    /* Стандартный загрузчик Meta, без изменений — только без инлайна:
       файл сам подключён как внешний src, поэтому script-src 'self' его
       не трогает, а добавлять 'unsafe-inline' в CSP ради этого не нужно. */
    (function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = "2.0";
      n.queue = [];
      t = b.createElement(e);
      t.async = true;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");

    fbq("init", PIXEL_ID);
    fbq("track", "PageView");
  }

  function hasMarketingConsent() {
    try {
      const consent = window.gmjConsent && window.gmjConsent.get();
      return !!(consent && consent.marketing);
    } catch (_) {
      return false;
    }
  }

  if (hasMarketingConsent()) loadPixel();

  window.addEventListener("gmj:consent", (e) => {
    if (e.detail && e.detail.marketing) loadPixel();
  });

  /* ── Contact: клики по tel: и WhatsApp ──
     Ссылок таких на сайте десятки (шапка, герой, футер, карточка блюда,
     корзина), и часть собирается динамически (js/cart.js, js/promo-popup.js).
     Один делегированный слушатель на document ловит все — старые, новые,
     будущие — без правок в каждом файле, где такая ссылка есть. */
  document.addEventListener("click", (e) => {
    if (!window.fbq) return;
    const a = e.target.closest('a[href^="tel:"], a[href*="wa.me/"], a[href*="api.whatsapp.com"]');
    if (a) fbq("track", "Contact");
  });
})();
