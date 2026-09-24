/* Gamarjoba — генератор страницы /menu из сканов печатного меню.

   На странице меню нет вёрстки: там лежат страницы бумажного меню
   картинками, одна под другой, в порядке номеров файлов. Этот скрипт
   собирает из содержимого assets/menu-pages/ статическую разметку и
   вставляет её между маркерами в menu.html. Ни строчки через JS:
   картинки должны быть в HTML, как их отдаёт сервер.

   Ожидает пары NN.webp + NN.jpg (WebP — основной, JPG — фолбэк).
   Размеры читаются из самого WebP, поэтому width/height в разметке
   не могут разъехаться с файлами, а вёрстка не прыгает при загрузке.

   alt каждой страницы и текстовый список кухни под картинками собираются
   из тех же данных, что и кнопки-области заказа: js/menu-hotspots.js
   (какое блюдо на какой странице) и js/menu-data.js (MENU — названия
   и слаги). Второго источника содержимого меню не заводим.

   Запуск:  node tools/build-menu-pages.mjs
   Проверка без записи:  node tools/build-menu-pages.mjs --check
     (падает с кодом 1, если menu.html разошёлся с картинками)

   Исходники (макет типографии) в репозиторий не кладутся. Пересжатие:
     magick <стр>.jpg -colorspace sRGB -resize 1600x -strip page.png
     cwebp -q 82 -m 6 -sharp_yuv page.png -o NN.webp
     magick page.png -quality 82 -sampling-factor 4:2:0 -strip NN.jpg
   Страницы в CMYK сначала прогоняются через профили:
     -profile "Generic CMYK Profile.icc" -profile "sRGB Profile.icc" */

import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { createContext, runInContext } from "node:vm";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DIR = "assets/menu-pages";

const read = (rel) => readFileSync(join(ROOT, rel));
const readText = (rel) => readFileSync(join(ROOT, rel), "utf8");

const fail = (msg) => {
  throw new Error(`страницы меню: ${msg}`);
};

const escapeAttr = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const escapeHtml = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/* ── Данные меню и хотспотов — те же файлы, что грузит браузер ──
   Песочница как в scripts/build-dishes.js: i18n.js трогает DOM,
   нам нужны только словари и L(). */
function makeSandbox() {
  const noop = () => {};
  const el = { lang: "", innerHTML: "", style: {}, addEventListener: noop, dataset: {} };
  const sandbox = {
    console,
    localStorage: { getItem: () => null, setItem: noop },
    document: {
      documentElement: el,
      body: { classList: { contains: () => false } },
      title: "",
      querySelectorAll: () => ({ forEach: noop, length: 0 }),
      querySelector: () => null,
      addEventListener: noop,
      fonts: null,
    },
    getComputedStyle: () => ({ paddingLeft: "0", paddingRight: "0", fontSize: "16" }),
    matchMedia: () => ({ matches: false }),
    addEventListener: noop,
    setTimeout: noop,
    clearTimeout: noop,
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  return createContext(sandbox);
}

function loadMenuData() {
  const ctx = makeSandbox();
  for (const f of ["js/i18n.js", "js/menu-data.js", "js/menu-hotspots.js"]) {
    runInContext(readText(f), ctx, { filename: f });
  }
  return runInContext("({ MENU, MENU_HOTSPOTS })", ctx, { filename: "collect-globals" });
}

/* Название позиции как оно напечатано иногда несёт все три языка
   («SET DIN CARNE MIX / МЯСНОЙ СЕТ МИКС») или перевод в скобках
   («COSTIȚE DE PORC (Pork ribs / Свиные ребрышки)») — для alt и
   текстового блока берём только первый, основной сегмент. */
function cleanName(raw) {
  return raw
    .replace(/\s*\([^)]*\)\s*$/, "")
    .split(" / ")[0]
    .trim();
}

/* Страницы без блюд (обложка, памятка про аллергены, закрывающая цитата) —
   у них нет записи в MENU_HOTSPOTS, alt пишем руками. */
const OTHER_ALT = {
  "01": "Меню Gamarjoba, стр. 1: обложка",
  "02": "Меню Gamarjoba, стр. 2: аллергены и примечание о ценах",
  "25": "Меню Gamarjoba, стр. 25: «Гость — это подарок от Бога»",
};

function altFor(num, index, total, MENU, MENU_HOTSPOTS) {
  const spots = MENU_HOTSPOTS[num];
  if (!spots || spots.length === 0) {
    return OTHER_ALT[num] || `Меню Gamarjoba, стр. ${index} из ${total}`;
  }
  const categories = [...new Set(spots.map((s) => s.sec))]
    .map((id) => MENU.find((sec) => sec.id === id))
    .filter(Boolean)
    .map((sec) => sec.title.ru);
  const names = [...new Set(spots.map((s) => cleanName(s.name)))].slice(0, 5);
  return `Меню Gamarjoba, стр. ${index}: ${categories.join(" / ")} — ${names.join(", ")}`;
}

/* ── Текстовый список кухни под картинками: категории и блюда со ссылками.
   Бар не включён — он остаётся карточками menu-template.js, отдельная тема. */
function textListHtml(MENU) {
  const sections = MENU.map((sec) => {
    const items = [];
    for (const item of sec.items) {
      if (item.slug) {
        items.push({ slug: item.slug, label: item.name });
      } else if (item.variants) {
        for (const v of item.variants) {
          if (v.slug) items.push({ slug: v.slug, label: v.label != null ? v.label : item.name });
        }
      }
      /* позиции без страницы (слаг зарезервирован, но не заведён) в список не попадают */
    }
    return { title: sec.title.ru, items };
  }).filter((sec) => sec.items.length > 0);

  if (sections.length === 0) fail("текстовый список кухни пуст");

  const body = sections
    .map(
      (sec) => `
          <h2>${escapeHtml(sec.title)}</h2>
          <ul>${sec.items
            .map((it) => `<li><a href="/dish/${it.slug}/">${escapeHtml(cleanName(it.label))}</a></li>`)
            .join("")}</ul>`
    )
    .join("");

  return `
      <details class="menu-textlist">
        <summary data-i18n="menuTextlistSummary">Текстовая версия меню</summary>
        <div class="menu-textlist__body">${body}
        </div>
      </details>`;
}

/* ── Размер WebP из заголовка файла ──
   Нужны только ширина и высота, тянуть ради них зависимость незачем.
   Поддержаны три формы контейнера: VP8 (lossy), VP8L (lossless), VP8X. */
function webpSize(buf, name) {
  if (buf.toString("ascii", 0, 4) !== "RIFF" || buf.toString("ascii", 8, 12) !== "WEBP") {
    fail(`${name}: это не WebP`);
  }
  const tag = buf.toString("ascii", 12, 16);
  if (tag === "VP8 ") {
    return { w: buf.readUInt16LE(26) & 0x3fff, h: buf.readUInt16LE(28) & 0x3fff };
  }
  if (tag === "VP8L") {
    const b = buf.readUInt32LE(21);
    return { w: (b & 0x3fff) + 1, h: ((b >> 14) & 0x3fff) + 1 };
  }
  if (tag === "VP8X") {
    const at = (i) => buf[i] | (buf[i + 1] << 8) | (buf[i + 2] << 16);
    return { w: at(24) + 1, h: at(27) + 1 };
  }
  return fail(`${name}: неизвестный вид WebP (${tag})`);
}

function build() {
  const files = readdirSync(join(ROOT, DIR));
  const pages = files
    .filter((f) => /^\d+\.webp$/.test(f))
    .sort((a, b) => parseInt(a, 10) - parseInt(b, 10));

  if (pages.length === 0) fail(`в ${DIR} нет ни одной страницы`);

  const { MENU, MENU_HOTSPOTS } = loadMenuData();
  if (!Array.isArray(MENU) || MENU.length === 0) fail("MENU пуст или не массив");

  const total = pages.length;
  const html = pages
    .map((file, i) => {
      const num = file.replace(/\.webp$/, "");
      const jpg = `${num}.jpg`;
      if (!files.includes(jpg)) fail(`у страницы ${num} нет JPG-фолбэка`);

      const { w, h } = webpSize(read(`${DIR}/${file}`), file);
      if (!w || !h) fail(`у страницы ${num} не читается размер`);

      /* первая страница — eager: она и есть первый экран меню */
      const loading = i === 0 ? "eager" : "lazy";
      const priority = i === 0 ? ' fetchpriority="high"' : "";
      const alt = escapeAttr(altFor(num, i + 1, total, MENU, MENU_HOTSPOTS));

      /* обёртка — система координат для кнопок-областей поверх страницы:
         их проставляет menu.js по процентам из js/menu-hotspots.js */
      return `
      <div class="menu-pages__page" data-page="${num}">
        <picture>
          <source srcset="${DIR}/${file}" type="image/webp" />
          <img class="menu-pages__img" src="${DIR}/${jpg}" width="${w}" height="${h}"
               alt="${alt}"
               loading="${loading}" decoding="async"${priority} />
        </picture>
      </div>`;
    })
    .join("");

  /* ── Проверки: лучше упасть, чем записать неполное ── */
  const imgs = (html.match(/<img /g) || []).length;
  if (imgs !== total) fail(`картинок ${imgs}, страниц ${total}`);
  if ((html.match(/menu-pages__page/g) || []).length !== total) {
    fail("у каждой страницы должна быть обёртка под области корзины");
  }
  if ((html.match(/loading="eager"/g) || []).length !== 1) {
    fail("eager должна быть ровно одна — первая страница");
  }
  if ((html.match(/loading="lazy"/g) || []).length !== total - 1) {
    fail("остальные страницы должны грузиться лениво");
  }
  if (/width="0"|height="0"/.test(html)) fail("есть картинка с нулевым размером");

  const textList = textListHtml(MENU);

  return { html, textList, total };
}

function splice(html, name, body) {
  const open = `<!-- BEGIN:${name} -->`;
  const close = `<!-- END:${name} -->`;
  const a = html.indexOf(open);
  const b = html.indexOf(close);
  if (a === -1 || b === -1 || b < a) throw new Error(`маркеры ${name} не найдены в menu.html`);
  return html.slice(0, a + open.length) + body + "\n      " + html.slice(b);
}

const { html, textList, total } = build();
const before = readText("menu.html");
const after = splice(splice(before, "menu-pages", html), "menu-text", textList);

if (process.argv.includes("--check")) {
  if (before !== after) {
    console.error("menu.html разошёлся с картинками — запустите: node tools/build-menu-pages.mjs");
    process.exit(1);
  }
  console.log(`menu.html актуален: ${total} страниц`);
} else {
  writeFileSync(join(ROOT, "menu.html"), after);
  console.log(`menu.html собран: ${total} страниц меню`);
}
