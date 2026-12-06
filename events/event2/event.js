/* Gamarjoba — страница /event2/ (постоянный адрес, содержимое меняется).

   КАК ПОМЕНЯТЬ СОБЫТИЕ, не трогая разметку:
     1. Положите новые картинки страниц в эту же папку: 01.jpg + 01.webp,
        02.jpg + 02.webp … (ширина и высота — в pages ниже).
     2. Поправьте тексты ниже: tab (подпись вкладки), seo (title, description
        и превью для мессенджеров) и alt — каждый на ru / ro / en.
     3. Если у меню есть позиции «в корзину» — заполните sections (позиции)
        и hotspots (области на картинке, координаты в % листа), формат как у
        BAR / BAR_HOTSPOTS: js/bar-hotspots.js. Нет таких позиций — оставьте
        sections: [] и hotspots: {}, тогда кликабельных областей нет и
        подсказки «нажмите на блюдо» тоже.
     4. Выполните:  node tools/build-event-pages.mjs
        Скрипт пересоберёт event2/index.html (title, description, Open Graph,
        картинки) и подписи вкладок на /menu и на обеих страницах событий.
   Адрес /event2/ не меняется никогда. Ключи и имена файлов нейтральные. */

(window.EVENTS = window.EVENTS || {}).event2 = {
  /* Подпись вкладки на /menu и на страницах событий */
  tab: {
    ru: "Ревелион 2027",
    ro: "Revelion 2027",
    en: "Revelion 2027",
  },

  seo: {
    title: {
      ru: "Меню Ревелион 2027 — Gamarjoba",
      ro: "Meniu Revelion 2027 — Gamarjoba",
      en: "Revelion 2027 menu — Gamarjoba",
    },
    description: {
      ru: "Новогоднее меню Ревелион 2027 в ресторане Gamarjoba, Кишинёв: холодные и горячие закуски, салаты, рыба, мангал, десерт и напитки, 100 EUR с персоны. Бронь: +373 69 904 304.",
      ro: "Meniul de Revelion 2027 la restaurantul Gamarjoba din Chișinău: gustări reci și calde, salate, pește, grătar, desert și băuturi, 100 EUR de persoană. Rezervări: +373 69 904 304.",
      en: "Revelion 2027 New Year's Eve menu at Gamarjoba in Chișinău: cold and hot starters, salads, fish, grill, dessert and drinks, 100 EUR per person. Bookings: +373 69 904 304.",
    },
  },

  /* Страницы-картинки: file — имя без расширения, w × h — размеры jpg,
     alt — описание для скринридера и поисковика. */
  pages: [
    {
      file: "01",
      w: 1600,
      h: 2241,
      alt: {
        ru: "Меню Ревелион 2027 — Gamarjoba",
        ro: "Meniu Revelion 2027 — Gamarjoba",
        en: "Revelion 2027 menu — Gamarjoba",
      },
    },
  ],

  /* Позиции «в корзину»: как BAR в js/menu-data.js — [{ id, items: [{ name, p, w,
     variants?, children? }] }]. Пока это готовый сет, позиций на заказ нет. */
  sections: [],

  /* Области на картинке: { "01": [{ l, t, w, h, sec, name, v?, c? }] }. Пока пусто. */
  hotspots: {},
};
