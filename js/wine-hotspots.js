/* Gamarjoba — области корзины поверх страниц винной карты.
   Тот же механизм, что в js/menu-hotspots.js, только своя страница и свои
   позиции: ключ — номер файла assets/wine-pages/NN.webp, l/t/w/h — левый
   край, верх, ширина, высота в процентах от размеров картинки, sec/name —
   id раздела и имя позиции из WINE (js/menu-data.js), символ в символ.

   У каждой позиции здесь ровно одна цена — выбора вариантов, как у мцвади
   или хинкали, в винной карте нет. v: 0 стоит не ради выбора, а чтобы
   кнопка-плюс легла тесно к цене, а не под блоком: строки винной карты
   идут вплотную, как строки вариантов на страницах кухни, и обычный отступ
   снизу наехал бы на соседнюю позицию.

   Координаты получены не на глаз, как в tools/hotspots.html (там зашита
   MENU, под другой набор данных её не адаптировали), а из текстовых
   координат самого PDF (pdftotext -bbox): страница в нём той же печатной
   вёрстки, что и assets/wine-pages/02, поэтому проценты совпадают с
   картинкой один в один. Проверено визуально поверх отрендеренной
   страницы — координаты обновлять только так же, через PDF, не руками. */

const WINE_HOTSPOTS = {
  "02": [
    { l: 4.45, t: 14.17, w: 44.65, h: 1.61, sec: "wine-saperavi", name: "Château Vartely \"Taraboste Tribut\" Saperavi", v: 0 },
    { l: 4.45, t: 16.38, w: 44.65, h: 1.61, sec: "wine-saperavi", name: "Gitana Winery Saperavi", v: 0 },
    { l: 4.45, t: 18.59, w: 44.65, h: 1.61, sec: "wine-saperavi", name: "Château Cristi Family Reserve Saperavi", v: 0 },
    { l: 4.45, t: 20.8, w: 44.65, h: 1.61, sec: "wine-saperavi", name: "Crama Mircești \"Bardul din Mircești\" Saperavi", v: 0 },
    { l: 4.45, t: 23.01, w: 44.65, h: 1.61, sec: "wine-saperavi", name: "Et Cetera Winery Saperavi", v: 0 },
    { l: 4.45, t: 25.22, w: 44.65, h: 1.61, sec: "wine-saperavi", name: "Domeniile Pripa Saperavi", v: 0 },
    { l: 4.45, t: 27.44, w: 44.65, h: 1.61, sec: "wine-saperavi", name: "Novak Black Saperavi", v: 0 },
    { l: 4.45, t: 29.65, w: 44.65, h: 1.61, sec: "wine-saperavi", name: "Gogu Winery Instinct Saperavi", v: 0 },
    { l: 4.45, t: 31.86, w: 44.65, h: 1.61, sec: "wine-saperavi", name: "Purcari Saperavi Parcela", v: 0 },
    { l: 4.45, t: 34.07, w: 44.65, h: 1.61, sec: "wine-saperavi", name: "Divus Winery Saperavi", v: 0 },
    { l: 4.45, t: 36.28, w: 44.65, h: 1.61, sec: "wine-saperavi", name: "Aurelius Saperavi", v: 0 },
    { l: 4.45, t: 38.49, w: 44.65, h: 1.61, sec: "wine-saperavi", name: "Aurelius Saperavi & Feteasca Neagră & Rara Neagră", v: 0 },
    { l: 4.45, t: 40.71, w: 44.65, h: 1.61, sec: "wine-saperavi", name: "Domaine la Prut Saperavi", v: 0 },
    { l: 4.45, t: 42.92, w: 44.65, h: 1.61, sec: "wine-saperavi", name: "Chateau Vartely Individo Saperavi", v: 0 },
    { l: 4.45, t: 45.13, w: 44.65, h: 1.61, sec: "wine-saperavi", name: "Castel Mimi Saperavi", v: 0 },
    { l: 4.45, t: 47.34, w: 44.65, h: 1.61, sec: "wine-saperavi", name: "Vinum Estate Saperavi", v: 0 },
    { l: 4.45, t: 49.55, w: 44.65, h: 1.61, sec: "wine-saperavi", name: "Vinum Estate Saperavi 0% Wood", v: 0 },
    { l: 4.45, t: 51.76, w: 44.65, h: 1.61, sec: "wine-saperavi", name: "Impresario BARIQUELLO Saperavi", v: 0 },
    { l: 4.45, t: 53.97, w: 44.65, h: 1.61, sec: "wine-saperavi", name: "Impresario Saperavi", v: 0 },
    { l: 4.45, t: 56.19, w: 44.65, h: 1.61, sec: "wine-saperavi", name: "Vin Simbol Saperavi", v: 0 },
    { l: 52.01, t: 11.59, w: 44.25, h: 1.48, sec: "wine-aproape", name: "Aproape Blanc de Blancs (Alb Brut)", v: 0 },
    { l: 52.01, t: 13.13, w: 44.25, h: 1.48, sec: "wine-aproape", name: "Aproape Pinot Blanc (Alb Brut)", v: 0 },
    { l: 52.01, t: 14.67, w: 44.25, h: 1.48, sec: "wine-aproape", name: "Aproape Extra Dry \"Sophie\" (Alb Extra Dry)", v: 0 },
    { l: 52.01, t: 16.21, w: 44.25, h: 1.48, sec: "wine-aproape", name: "Aproape \"Anette\" (Alb Dulce)", v: 0 },
    { l: 52.01, t: 19.21, w: 44.25, h: 1.48, sec: "wine-aproape", name: "Aproape Viognier (Sec)", v: 0 },
    { l: 52.01, t: 20.75, w: 44.25, h: 1.48, sec: "wine-aproape", name: "Aproape Sauvignon Blanc - Muscat Ottonel (Demisec)", v: 0 },
    { l: 52.01, t: 22.28, w: 44.25, h: 1.48, sec: "wine-aproape", name: "Aproape Sauvignon Blanc (Sec)", v: 0 },
    { l: 52.01, t: 23.82, w: 44.25, h: 1.48, sec: "wine-aproape", name: "Aproape Riesling (Sec)", v: 0 },
    { l: 52.01, t: 26.82, w: 44.25, h: 1.48, sec: "wine-aproape", name: "Aproape Cabernet Sauvignon - Merlot (Sec)", v: 0 },
    { l: 52.01, t: 37.93, w: 44.25, h: 1.48, sec: "wine-aurelius", name: "Aurelius Feteasca Regală (Alb Brut)", v: 0 },
    { l: 52.01, t: 39.47, w: 44.25, h: 1.48, sec: "wine-aurelius", name: "Aurelius Muscat Dulce (Alb Dulce Aromat)", v: 0 },
    { l: 52.01, t: 42.47, w: 44.25, h: 3.01, sec: "wine-aurelius", name: "Aurelius Sauvignon Blanc & Feteasca Regală IGP Codru 2025 (Sec)", v: 0 },
    { l: 52.01, t: 45.54, w: 44.25, h: 1.48, sec: "wine-aurelius", name: "Aurelius Viorica 2025 (Sec)", v: 0 },
    { l: 52.01, t: 48.55, w: 44.25, h: 1.48, sec: "wine-aurelius", name: "Aurelius Merlot 2023 (Sec)", v: 0 },
    { l: 52.0, t: 59.05, w: 44.26, h: 1.48, sec: "wine-mimi", name: "Vin Simbol Feteasca Albă (Sec)", v: 0 },
    { l: 52.0, t: 60.58, w: 44.26, h: 1.48, sec: "wine-mimi", name: "Castel Mimi Sânzienele (Sec)", v: 0 },
    { l: 52.0, t: 62.12, w: 44.26, h: 1.48, sec: "wine-mimi", name: "Castel Mimi Viorica de Bulboaca (Demisec)", v: 0 },
    { l: 52.0, t: 65.19, w: 44.26, h: 1.48, sec: "wine-mimi", name: "Vin Simbol Pinot Noir & Saperavi & Rara Neagră (Sec)", v: 0 },
    { l: 52.0, t: 68.27, w: 44.26, h: 1.48, sec: "wine-mimi", name: "Castel Mimi Feteasca Neagră (Sec)", v: 0 },
    { l: 52.0, t: 71.34, w: 44.26, h: 1.48, sec: "wine-mimi", name: "Castel Mimi Orange de Bulboaca (Sec)", v: 0 },
    { l: 52.0, t: 81.89, w: 44.26, h: 1.48, sec: "wine-vartely", name: "Taraboste Chardonnay 2023 (Sec)", v: 0 },
    { l: 52.0, t: 83.43, w: 44.26, h: 1.48, sec: "wine-vartely", name: "Totem Viorica (Sec)", v: 0 },
    { l: 52.0, t: 84.96, w: 44.26, h: 1.48, sec: "wine-vartely", name: "Individo Traminer & Sauvignon Blanc (Sec)", v: 0 },
    { l: 52.0, t: 88.04, w: 44.26, h: 1.48, sec: "wine-vartely", name: "Individo Malbec & Syrah (Sec)", v: 0 },
    { l: 52.0, t: 91.11, w: 44.26, h: 1.48, sec: "wine-vartely", name: "Taraboste Pinot Noir 2022 (Sec)", v: 0 },
    { l: 52.0, t: 92.65, w: 44.26, h: 1.48, sec: "wine-vartely", name: "Totem Fetească Neagră (Sec)", v: 0 },
    { l: 52.0, t: 94.18, w: 44.26, h: 1.48, sec: "wine-vartely", name: "Individo Rară Neagră & Malbec & Syrah (Sec)", v: 0 },
  ],
};
