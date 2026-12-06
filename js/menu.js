/* Gamarjoba — страница полного меню.

   Кухня, бар и винная карта — страницы картинками: они лежат в menu.html
   статически (кухня собрана tools/build-menu-pages.mjs, бар и винная
   карта — вручную, картинки в assets/bar-pages/ и assets/wine-pages/,
   отдельный генератор под них не заводили). Сама картинка не меняется.
   Поверх неё скрипт раскладывает прозрачные области по координатам из
   js/menu-hotspots.js, js/bar-hotspots.js и js/wine-hotspots.js: тап по
   позиции кладёт её в корзину. Все три набора страниц делят один и тот же
   механизм (buildHotspotsIn), только свой корень, свои координаты и свои
   данные. */

/* Старые ссылки вида /menu#revelion и /menu#corporativ: эти разделы переехали
   на постоянные адреса /event2/ и /event1/ — клиент мог ими поделиться.
   Хеш → адрес; менять не нужно, даже когда содержимое событий сменится. */
const LEGACY_HASH_REDIRECTS = { revelion: "/event2/", corporativ: "/event1/" };
const legacyTarget = LEGACY_HASH_REDIRECTS[location.hash.slice(1)];
if (legacyTarget) location.replace(legacyTarget);

const HASH_GROUPS = ["bar", "wine"];
let activeGroup = HASH_GROUPS.includes(location.hash.slice(1))
  ? location.hash.slice(1)
  : "kitchen";

const pagesEl = document.getElementById("menuPages");
const winePagesEl = document.getElementById("winePages");
const barPagesEl = document.getElementById("barPages");
const menuHintEl = document.querySelector(".menu-hint");

/* ── Переключение между разделами меню ── */
function showGroup(group) {
  activeGroup = group;

  document.querySelectorAll(".menu-tabs button[data-group]").forEach((b) =>
    b.classList.toggle("is-active", b.dataset.group === group)
  );

  pagesEl.hidden = group !== "kitchen";
  winePagesEl.hidden = group !== "wine";
  barPagesEl.hidden = group !== "bar";
}

/* Пропорции листов (ширина / высота) — у кухни, бара и винной карты разные:
   разный источник. Сам механизм областей — в js/hotspots-core.js. */
const KITCHEN_PAGE_RATIO = 1600 / 2015;
const WINE_PAGE_RATIO = 1600 / 4488;
const BAR_PAGE_RATIO = 1600 / 3393;

function buildHotspots() {
  let made = 0;
  if (typeof MENU_HOTSPOTS !== "undefined") {
    made += buildHotspotsIn(pagesEl, MENU_HOTSPOTS, MENU, KITCHEN_PAGE_RATIO);
  }
  if (typeof WINE_HOTSPOTS !== "undefined") {
    made += buildHotspotsIn(winePagesEl, WINE_HOTSPOTS, WINE, WINE_PAGE_RATIO);
  }
  if (typeof BAR_HOTSPOTS !== "undefined") {
    made += buildHotspotsIn(barPagesEl, BAR_HOTSPOTS, BAR, BAR_PAGE_RATIO);
  }
  if (made) showHintOnce();
}

/* ── Вкладки ── */
/* Вкладки событий (<a href="/eventN/">) — обычные ссылки, их обрабатывает
   браузер; здесь только кнопки разделов самой страницы. */
document.querySelectorAll(".menu-tabs button[data-group]").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.dataset.group === activeGroup) return;
    showGroup(btn.dataset.group);
    document.querySelector(".menu-tabs").scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

const savedReturn = (() => {
  try {
    return JSON.parse(sessionStorage.getItem("gamarjoba-menu-return"));
  } catch (_) {
    return null;
  }
})();
if (savedReturn && (savedReturn.group === "bar" || savedReturn.group === "wine")) {
  activeGroup = savedReturn.group;
}
showGroup(activeGroup);
revealAll();
buildHotspots();
if (savedReturn) {
  sessionStorage.removeItem("gamarjoba-menu-return");
  requestAnimationFrame(() => {
    window.scrollTo({ top: savedReturn.y || 0, behavior: "instant" });
  });
}

/* ── Клики: корзина бара и переходы на страницы блюд ── */
const transition = document.getElementById("pageTransition");

function goToDish(href) {
  /* запоминаем вкладку и позицию скролла для возврата */
  sessionStorage.setItem(
    "gamarjoba-menu-return",
    JSON.stringify({ group: activeGroup, y: window.scrollY })
  );
  const url = `${href}?back=menu`;
  if (REDUCED || !transition) {
    window.location.href = url;
    return;
  }
  transition.classList.remove("page-transition--out");
  transition.classList.add("is-active");
  setTimeout(() => {
    window.location.href = url;
  }, 560);
}

document.addEventListener("click", (e) => {
  const addBtn = e.target.closest(".add-btn");
  if (addBtn) {
    e.preventDefault();
    e.stopPropagation();
    Cart.add({
      id: addBtn.dataset.id,
      name: addBtn.dataset.name,
      detail: addBtn.dataset.detail,
      price: addBtn.dataset.price,
    });
    addBtn.classList.remove("is-added");
    void addBtn.offsetWidth;
    addBtn.classList.add("is-added");
    return;
  }

  const clickable =
    e.target.closest(".menu-item__variants li[data-href]") ||
    e.target.closest(".menu-item--link[data-href]");
  if (!clickable) return;
  e.preventDefault();
  goToDish(clickable.dataset.href);
});
