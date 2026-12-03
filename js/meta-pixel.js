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
   Отказ или ещё не решённый выбор — ничего не грузим и ничего не ждём.

   Отзыв согласия (пользователь был согласен, потом выключил «Маркетинг»
   в настройках, без перезагрузки страницы): базовый код pixel не выгружаем
   (Meta сама не даёт такого способа), а говорим ему остановиться —
   fbq('consent','revoke') — и сами перестаём звать track для AddToCart
   и Contact: isActive() ниже читает gmj_consent заново при каждом клике
   и добавлении в корзину, а не держит решение в памяти, поэтому отзыв
   действует мгновенно и без перезагрузки. Заодно стираем _fbp и _fbc —
   их же поставил pixel, значит и убирать ему. Включат согласие обратно —
   fbq('consent','grant'), без повторной загрузки fbevents.js. */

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

    /* Отключаем автоматический enhanced-matching-трекинг кликов (например
       SubscribedButtonClick) — нужны только явные PageView, AddToCart и
       Contact, которые шлём сами. */
    fbq("set", "autoConfig", false, PIXEL_ID);
    fbq("init", PIXEL_ID);
    fbq("track", "PageView");
  }

  /* ── Решение прямо сейчас ──
     Не кешируем в переменную: и клик по tel:/WhatsApp, и добавление в
     корзину должны видеть самый свежий выбор, а не тот, что был при
     загрузке страницы. */
  function hasMarketingConsent() {
    try {
      const consent = window.gmjConsent && window.gmjConsent.get();
      return !!(consent && consent.marketing);
    } catch (_) {
      return false;
    }
  }

  /* fbq существует и разрешено им пользоваться прямо сейчас — используется
     и здесь, и в js/cart.js (AddToCart). Отзыв согласия не трогает сам
     факт загрузки скрипта, поэтому проверяем именно текущее решение,
     а не window.fbq сам по себе. */
  function isActive() {
    return loaded && !!window.fbq && hasMarketingConsent();
  }
  window.gmjPixelActive = isActive;

  /* ── Стереть cookie, которые поставил сам pixel ──
     _fbp и _fbc fbevents.js пишет на apex-домен (Domain=.gamarjoba.md),
     чтобы работать на всех поддоменах. Браузер стирает cookie только при
     точном совпадении Domain и Path с теми, что были при записи, а точный
     вариант нам неизвестен — поэтому гасим все правдоподобные комбинации:
     без Domain (хост как есть), apex без точки и apex с точкой. Лишняя
     попытка на несуществующую cookie — no-op, а не ошибка. */
  function dropMetaCookies() {
    const host = location.hostname;
    const parts = host.split(".");
    const apex = parts.length > 1 ? parts.slice(-2).join(".") : host;
    for (const name of ["_fbp", "_fbc"]) {
      document.cookie = `${name}=; Max-Age=0; Path=/`;
      document.cookie = `${name}=; Max-Age=0; Path=/; Domain=${apex}`;
      document.cookie = `${name}=; Max-Age=0; Path=/; Domain=.${apex}`;
    }
  }

  function applyConsent(marketing) {
    if (marketing) {
      if (!loaded) loadPixel();
      else if (window.fbq) fbq("consent", "grant");
    } else if (loaded) {
      if (window.fbq) fbq("consent", "revoke");
      dropMetaCookies();
    }
  }

  applyConsent(hasMarketingConsent());

  window.addEventListener("gmj:consent", (e) => {
    applyConsent(!!(e.detail && e.detail.marketing));
  });

  /* ── Contact: клики по tel: и WhatsApp ──
     Ссылок таких на сайте десятки (шапка, герой, футер, карточка блюда,
     корзина), и часть собирается динамически (js/cart.js, js/promo-popup.js).
     Один делегированный слушатель на document ловит все — старые, новые,
     будущие — без правок в каждом файле, где такая ссылка есть. */
  document.addEventListener("click", (e) => {
    if (!isActive()) return;
    const a = e.target.closest('a[href^="tel:"], a[href*="wa.me/"], a[href*="api.whatsapp.com"]');
    if (a) fbq("track", "Contact");
  });
})();
