/* Gamarjoba — страница /event1/ (постоянный адрес, содержимое меняется).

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
        Скрипт пересоберёт event1/index.html (title, description, Open Graph,
        картинки) и подписи вкладок на /menu и на обеих страницах событий.
   Адрес /event1/ не меняется никогда. Ключи и имена файлов нейтральные. */

(window.EVENTS = window.EVENTS || {}).event1 = {
  /* Подпись вкладки на /menu и на страницах событий */
  tab: {
    ru: "Корпоратив",
    ro: "Meniu corporativ",
    en: "Corporate menu",
  },

  seo: {
    title: {
      ru: "Корпоративное меню — Gamarjoba",
      ro: "Meniu corporativ — Gamarjoba",
      en: "Corporate menu — Gamarjoba",
    },
    description: {
      ru: "Корпоративное меню ресторана Gamarjoba в Кишинёве: грузинские закуски, салаты, хачапури, мясо на углях и напитки, 1000 MDL с персоны. Бронь: +373 69 904 304.",
      ro: "Meniul corporativ al restaurantului Gamarjoba din Chișinău: gustări georgiene, salate, hachapuri, carne la grătar și băuturi, 1000 MDL de persoană. Rezervări: +373 69 904 304.",
      en: "Corporate menu at Gamarjoba in Chișinău: Georgian starters, salads, khachapuri, charcoal-grilled meat and drinks, 1000 MDL per person. Bookings: +373 69 904 304.",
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
        ru: "Корпоративное меню — Gamarjoba",
        ro: "Meniu corporativ — Gamarjoba",
        en: "Corporate menu — Gamarjoba",
      },
    },
  ],

  /* Позиции «в корзину»: как BAR в js/menu-data.js — [{ id, items: [{ name, p, w,
     variants?, children? }] }]. Пока это готовый сет, позиций на заказ нет. */
  sections: [],

  /* Области на картинке: { "01": [{ l, t, w, h, sec, name, v?, c? }] }. Пока пусто. */
  hotspots: {},
};
