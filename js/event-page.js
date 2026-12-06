/* Gamarjoba — страницы событий /event1/ и /event2/.

   Картинки меню лежат в разметке (её собирает tools/build-event-pages.mjs из
   events/<id>/event.js). Скрипт делает три вещи: подставляет по языку title,
   description и Open Graph, переводит alt картинок и раскладывает области
   «в корзину» (если они заданы в конфиге) общим механизмом из
   js/hotspots-core.js. Подключается после i18n.js, event.js, cart.js,
   hotspots-core.js и menu-chrome.js. */
(() => {
  const ev = window.EVENTS && window.EVENTS[document.body.dataset.event];
  if (!ev) return;

  /* SEO на выбранном языке: i18n.js ставит общие ключи страницы меню,
     здесь они заменяются данными события */
  const title = T(ev.seo.title);
  const desc = T(ev.seo.description);
  const set = (sel, value) => {
    const el = document.querySelector(sel);
    if (el && value) el.setAttribute("content", value);
  };
  document.title = title;
  set('meta[property="og:title"]', title);
  set('meta[name="twitter:title"]', title);
  set('meta[name="description"]', desc);
  set('meta[property="og:description"]', desc);
  set('meta[name="twitter:description"]', desc);

  const root = document.getElementById("eventPages");
  const pages = ev.pages || [];
  root.querySelectorAll(".menu-pages__page").forEach((page) => {
    const cfg = pages.find((p) => p.file === page.dataset.page);
    const img = page.querySelector("img");
    if (cfg && img) img.alt = T(cfg.alt);
  });

  /* Области заказа: есть — показываем подсказку, нет — прячем */
  const hint = document.querySelector(".menu-hint");
  const first = pages[0];
  const made =
    first && Object.keys(ev.hotspots || {}).length
      ? buildHotspotsIn(root, ev.hotspots, ev.sections || [], first.w / first.h)
      : 0;
  if (hint) hint.hidden = !made;
  if (made) showHintOnce();
  revealAll();
})();
