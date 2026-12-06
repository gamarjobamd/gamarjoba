/* Gamarjoba — сборка страниц событий /event1/ и /event2/.

   Содержимое события лежит в одном месте: events/<id>/event.js (тексты, размеры
   картинок, позиции и области «в корзину») и сами картинки рядом. Скрипт
   читает эти файлы и пересобирает:
     • event1/index.html, event2/index.html — статический <head> (title,
       description, canonical, hreflang, Open Graph) и картинки страниц;
     • блок вкладок событий в menu.html между <!-- BEGIN:event-tabs --> и
       <!-- END:event-tabs -->.
   Адреса событий в sitemap.xml добавляет scripts/build-dishes.js.
   Разметка и вёрстка — в шаблоне ниже, под событие её трогать не нужно.

   Запуск:  node tools/build-event-pages.mjs
   Проверка без записи (для сборки на Cloudflare):  --check */

import { readFile, writeFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import vm from "node:vm";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const ORIGIN = "https://gamarjoba.md";
/* порядок вкладок событий в панели: Ревелион (event2), затем корпоратив (event1) */
const IDS = ["event2", "event1"];
const V = { css: 41, i18n: 41, cart: 41, core: 1, page: 1, tabs: 1, consent: 41, pixel: 1, ev: 1 };

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

async function load(id) {
  const win = {};
  vm.runInNewContext(await readFile(join(ROOT, "events", id, "event.js"), "utf8"), { window: win });
  return win.EVENTS[id];
}

/* вкладки: kitchen/bar/wine — ссылки на /menu, события — на свои адреса */
function tabsHtml(events, active) {
  const base = [
    ["kitchen", "/menu", "tabKitchen", "Кухня"],
    ["bar", "/menu#bar", "tabBar", "Бар"],
    ["wine", "/menu#wine", "tabWine", "Винная карта"],
  ].map(([g, href, key, label]) => `      <a href="${href}" data-group="${g}" data-i18n="${key}">${label}</a>`);
  const evs = IDS.map((id) => {
    const on = id === active;
    return `      <a href="/${id}/" data-event="${id}"${on ? ' class="is-active" aria-current="page"' : ""}>${esc(events[id].tab.ru)}</a>`;
  });
  return [...base, ...evs].join("\n");
}

function page(id, ev, events) {
  const url = `${ORIGIN}/${id}/`;
  const img = `${ORIGIN}/events/${id}/${ev.pages[0].file}.jpg`;
  const t = esc(ev.seo.title.ru);
  const d = esc(ev.seo.description.ru);
  const pics = ev.pages
    .map((p, i) => `      <div class="menu-pages__page" data-page="${p.file}">
        <picture>
          <source srcset="/events/${id}/${p.file}.webp" type="image/webp" />
          <img class="menu-pages__img" src="/events/${id}/${p.file}.jpg" width="${p.w}" height="${p.h}"
               alt="${esc(p.alt.ru)}"
               loading="${i ? "lazy" : "eager"}" decoding="async"${i ? "" : ' fetchpriority="high"'} />
        </picture>
      </div>`)
    .join("\n");
  return `<!DOCTYPE html>
<html lang="ru">
<head>
  <!-- Файл собирает tools/build-event-pages.mjs из events/${id}/event.js — руками не править. -->
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${t}</title>
  <meta name="description" content="${d}" />
  <link rel="canonical" href="${url}" />
  <!-- Язык переключается на самой странице (один адрес на RO / RU / EN) -->
  <link rel="alternate" hreflang="ru" href="${url}" />
  <link rel="alternate" hreflang="ro" href="${url}" />
  <link rel="alternate" hreflang="en" href="${url}" />
  <link rel="alternate" hreflang="x-default" href="${url}" />

  <!-- Open Graph — превью при отправке ссылки в мессенджеры и соцсети -->
  <meta property="og:type" content="website" />
  <meta property="og:title" content="${t}" />
  <meta property="og:description" content="${d}" />
  <meta property="og:url" content="${url}" />
  <meta property="og:image" content="${img}" />
  <meta property="og:locale" content="ru_RU" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${t}" />
  <meta name="twitter:description" content="${d}" />
  <meta name="twitter:image" content="${img}" />
  <link rel="icon" href="/favicon.ico" sizes="32x32" />
  <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
  <link rel="preload" as="font" type="font/woff2" href="/assets/fonts/fraunces-normal-latin.woff2" crossorigin />
  <link rel="preload" as="font" type="font/woff2" href="/assets/fonts/jost-normal-cyrillic.woff2" crossorigin />
  <link rel="stylesheet" href="/css/fonts.css?v=${V.css}" />
  <link rel="stylesheet" href="/css/style.css?v=${V.css}" />
  <link rel="stylesheet" href="/css/cookie-consent.css?v=${V.css}" />
</head>
<body class="menu-page event-page" data-event="${id}">

  <div class="progress" aria-hidden="true"><span id="progressBar"></span></div>

  <header class="nav">
    <a class="nav__logo" href="/">
      <span class="logo-text notranslate" translate="no"><b>Gamarjoba</b><i>georgian cuisine</i></span>
      <svg class="logo-flag" viewBox="0 0 60 40" aria-hidden="true">
        <rect x="0.5" y="0.5" width="59" height="39" fill="#fff" stroke="#c9c9c9" stroke-width="1"/>
        <rect x="26" y="0" width="8" height="40" fill="#d40e2f"/>
        <rect x="0" y="16" width="60" height="8" fill="#d40e2f"/>
        <path d="M12 5 h3 v3 h3 v3 h-3 v3 h-3 v-3 h-3 v-3 h3 Z" fill="#d40e2f"/>
        <path d="M45 5 h3 v3 h3 v3 h-3 v3 h-3 v-3 h-3 v-3 h3 Z" fill="#d40e2f"/>
        <path d="M12 26 h3 v3 h3 v3 h-3 v3 h-3 v-3 h-3 v-3 h3 Z" fill="#d40e2f"/>
        <path d="M45 26 h3 v3 h3 v3 h-3 v3 h-3 v-3 h-3 v-3 h3 Z" fill="#d40e2f"/>
      </svg>
    </a>
    <div class="nav__right">
      <div class="lang-switch" aria-label="Language"></div>
      <a class="nav__back" href="/" data-i18n="navHome">← На главную</a>
    </div>
  </header>

  <main>
    <section class="menu-hero">
      <p class="hero__eyebrow reveal" data-i18n="menuEyebrow">Все цены — в леях · RO · RU · EN</p>
      <h1 class="menu-hero__title" id="menuTitle" data-fit="shrink" data-wordmark="menuWordmark" aria-label="Meniu">
        <span>M</span><span>e</span><span>n</span><span>i</span><span>u</span>
      </h1>
      <p class="menu-hero__sub reveal" data-i18n="menuSub"></p>
    </section>

    <div class="ornament-band" aria-hidden="true"></div>

    <nav class="menu-tabs" aria-label="Разделы меню">
${tabsHtml(events, id)}
    </nav>

    <p class="menu-hint" data-i18n="menuHint" hidden>Нажмите на блюдо, чтобы добавить его в корзину</p>

    <!-- Страницы меню события картинками: ${id}, см. events/${id}/event.js -->
    <div class="menu-pages" id="eventPages">
${pics}
    </div>

    <section class="menu-outro">
      <p class="menu-outro__text reveal-lines" data-i18n="menuOutro"></p>
      <a class="hero__cta reveal" href="tel:+37369904304"><span data-i18n="menuOutroCta">Забронировать · +373 69 904 304</span></a>
    </section>
  </main>

  <footer class="footer footer--compact">
    <div class="ornament-band" aria-hidden="true"></div>
    <div class="footer__row">
      <span data-i18n="footerCopy">© 2026 Gamarjoba · Кишинёв</span>
      <a href="/cookies/" data-i18n="footerCookies">Cookie и данные</a>
      <a href="/" data-i18n="footerHome">gamarjoba — на главную</a>
    </div>
  </footer>

  <script src="/js/i18n.js?v=${V.i18n}"></script>
${IDS.map((i) => `  <script src="/events/${i}/event.js?v=${V.ev}"></script>`).join("\n")}
  <script src="/js/event-tabs.js?v=${V.tabs}"></script>
  <script src="/js/cart.js?v=${V.cart}"></script>
  <script src="/js/hotspots-core.js?v=${V.core}"></script>
  <script src="/js/menu-chrome.js?v=${V.core}"></script>
  <script src="/js/event-page.js?v=${V.page}"></script>
  <script src="/js/cookie-consent.js?v=${V.consent}" defer></script>
  <script src="/js/meta-pixel.js?v=${V.pixel}" defer></script>
</body>
</html>
`;
}

const CHECK = process.argv.includes("--check");
const stale = [];
async function put(path, text) {
  if (CHECK) {
    const cur = await readFile(path, "utf8").catch(() => null);
    if (cur !== text) stale.push(path.slice(ROOT.length + 1));
  } else await writeFile(path, text);
}

const events = {};
for (const id of IDS) events[id] = await load(id);

for (const id of IDS) {
  if (!CHECK) await mkdir(join(ROOT, id), { recursive: true });
  await put(join(ROOT, id, "index.html"), page(id, events[id], events));
}

/* вкладки событий на /menu */
const menuPath = join(ROOT, "menu.html");
let menu = await readFile(menuPath, "utf8");
const links = IDS.map((id) => `      <a href="/${id}/" data-event="${id}">${esc(events[id].tab.ru)}</a>`).join("\n");
menu = menu.replace(
  /<!-- BEGIN:event-tabs -->[\s\S]*?<!-- END:event-tabs -->/,
  `<!-- BEGIN:event-tabs -->\n${links}\n      <!-- END:event-tabs -->`
);
await put(menuPath, menu);

if (CHECK) {
  if (stale.length) {
    console.error(`страницы событий разошлись с events/*/event.js: ${stale.join(", ")}\nзапустите: node tools/build-event-pages.mjs`);
    process.exit(1);
  }
  console.log("страницы событий актуальны");
} else console.log("собрано: event1/, event2/, вкладки в menu.html");
