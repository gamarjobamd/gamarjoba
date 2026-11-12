/* Gamarjoba — области корзины поверх страниц винной карты.
   Тот же механизм, что в js/menu-hotspots.js, только своя страница и свои
   позиции: ключ — номер файла assets/wine-pages/NN.webp, l/t/w/h — левый
   край, верх, ширина, высота в процентах от размеров картинки, sec/name —
   id раздела и имя позиции из WINE (js/menu-data.js), символ в символ.

   Источник — четырёхстраничная карта вин (обложка/Селекция Саперави/
   остальные коллекции одной колонкой/QR), без текстового слоя (сканы
   Adobe Acrobat), поэтому pdftotext -bbox тут бесполезен. Координаты
   получены автоматическим разбором картинки: построчная проекция чернил
   (tools-less — скриптом в рабочей сессии) находит границы каждой строки
   по вертикали, а горизонтальная проекция в её диапазоне — левый/правый
   край текста. Проверено визуально поверх отрендеренной страницы.

   v: 0 — как и у кухни: кнопка-плюс встаёт у цены, а не под блоком; строки
   винной карты идут вплотную, обычный отступ снизу наехал бы на соседнюю
   позицию. */

const WINE_HOTSPOTS = {
  "02": [
    { l: 9.0, t: 14.42, w: 86.4, h: 1.15, sec: "wine-saperavi", name: "Château Vartely \"Taraboste Tribut\" Saperavi", v: 0 },
    { l: 9.0, t: 16.65, w: 86.4, h: 1.15, sec: "wine-saperavi", name: "Gitana Winery Saperavi", v: 0 },
    { l: 9.0, t: 18.86, w: 86.4, h: 1.15, sec: "wine-saperavi", name: "Château Cristi Family Reserve Saperavi", v: 0 },
    { l: 9.0, t: 21.07, w: 86.4, h: 1.15, sec: "wine-saperavi", name: "Crama Mircești \"Bardul din Mircești\" Saperavi", v: 0 },
    { l: 9.0, t: 23.27, w: 86.4, h: 1.15, sec: "wine-saperavi", name: "Et Cetera Winery Saperavi", v: 0 },
    { l: 9.0, t: 25.48, w: 86.4, h: 1.15, sec: "wine-saperavi", name: "Domeniile Pripa Saperavi", v: 0 },
    { l: 9.0, t: 27.69, w: 86.4, h: 1.15, sec: "wine-saperavi", name: "Novak Black Saperavi", v: 0 },
    { l: 9.0, t: 29.90, w: 86.4, h: 1.15, sec: "wine-saperavi", name: "Gogu Winery Instinct Saperavi", v: 0 },
    { l: 9.0, t: 32.13, w: 86.4, h: 1.15, sec: "wine-saperavi", name: "Purcari Saperavi Parcela", v: 0 },
    { l: 9.0, t: 34.34, w: 86.4, h: 1.15, sec: "wine-saperavi", name: "Divus Winery Saperavi", v: 0 },
    { l: 9.0, t: 36.57, w: 86.4, h: 1.15, sec: "wine-saperavi", name: "Aurelius Saperavi", v: 0 },
    { l: 9.0, t: 38.75, w: 86.4, h: 1.15, sec: "wine-saperavi", name: "Aurelius Saperavi & Feteasca Neagră & Rara Neagră", v: 0 },
    { l: 9.0, t: 40.99, w: 86.4, h: 1.15, sec: "wine-saperavi", name: "Domaine la Prut Saperavi", v: 0 },
    { l: 9.0, t: 43.20, w: 86.4, h: 1.15, sec: "wine-saperavi", name: "Chateau Vartely Individo Saperavi", v: 0 },
    { l: 9.0, t: 45.43, w: 86.4, h: 1.15, sec: "wine-saperavi", name: "Castel Mimi Saperavi", v: 0 },
    { l: 9.0, t: 47.64, w: 86.4, h: 1.15, sec: "wine-saperavi", name: "Vinum Estate Saperavi", v: 0 },
    { l: 9.0, t: 49.85, w: 86.4, h: 1.15, sec: "wine-saperavi", name: "Vinum Estate Saperavi 0% Wood", v: 0 },
    { l: 9.0, t: 52.05, w: 86.4, h: 1.15, sec: "wine-saperavi", name: "Impresario BARIQUELLO Saperavi", v: 0 },
    { l: 9.0, t: 54.26, w: 86.4, h: 1.15, sec: "wine-saperavi", name: "Impresario Saperavi", v: 0 },
    { l: 9.0, t: 56.47, w: 86.4, h: 1.15, sec: "wine-saperavi", name: "Vin Simbol Saperavi", v: 0 },
  ],
  "03": [
    { l: 4.7, t: 11.85, w: 85.9, h: 1.03, sec: "wine-aproape", name: "Aproape Blanc de Blancs (Alb Brut)", v: 0 },
    { l: 4.7, t: 13.38, w: 85.9, h: 1.04, sec: "wine-aproape", name: "Aproape Pinot Blanc (Alb Brut)", v: 0 },
    { l: 4.7, t: 14.92, w: 85.9, h: 1.03, sec: "wine-aproape", name: "Aproape Extra Dry \"Sophie\" (Alb Extra Dry)", v: 0 },
    { l: 4.7, t: 16.46, w: 85.9, h: 1.03, sec: "wine-aproape", name: "Aproape \"Anette\" (Alb Dulce)", v: 0 },
    { l: 4.7, t: 19.45, w: 85.9, h: 1.03, sec: "wine-aproape", name: "Aproape Viognier (Sec)", v: 0 },
    { l: 4.7, t: 20.98, w: 85.9, h: 1.04, sec: "wine-aproape", name: "Aproape Sauvignon Blanc - Muscat Ottonel (Demisec)", v: 0 },
    { l: 4.7, t: 22.52, w: 85.9, h: 1.06, sec: "wine-aproape", name: "Aproape Sauvignon Blanc (Sec)", v: 0 },
    { l: 4.7, t: 24.06, w: 85.9, h: 1.10, sec: "wine-aproape", name: "Aproape Riesling (Sec)", v: 0 },
    { l: 4.7, t: 27.07, w: 85.9, h: 1.07, sec: "wine-aproape", name: "Aproape Cabernet Sauvignon - Merlot (Sec)", v: 0 },
    { l: 4.7, t: 38.17, w: 85.9, h: 1.06, sec: "wine-aurelius", name: "Aurelius Feteasca Regală (Alb Brut)", v: 0 },
    { l: 4.7, t: 39.70, w: 85.9, h: 0.95, sec: "wine-aurelius", name: "Aurelius Muscat Dulce (Alb Dulce Aromat)", v: 0 },
    { l: 4.7, t: 42.72, w: 85.9, h: 2.52, sec: "wine-aurelius", name: "Aurelius Sauvignon Blanc & Feteasca Regală IGP Codru 2025 (Sec)", v: 0 },
    { l: 4.7, t: 45.79, w: 85.9, h: 0.93, sec: "wine-aurelius", name: "Aurelius Viorica 2025 (Sec)", v: 0 },
    { l: 4.7, t: 48.78, w: 85.9, h: 1.04, sec: "wine-aurelius", name: "Aurelius Merlot 2023 (Sec)", v: 0 },
    { l: 4.7, t: 59.29, w: 85.9, h: 1.09, sec: "wine-mimi", name: "Vin Simbol Feteasca Albă (Sec)", v: 0 },
    { l: 4.7, t: 60.83, w: 85.9, h: 1.09, sec: "wine-mimi", name: "Castel Mimi Sânzienele (Sec)", v: 0 },
    { l: 4.7, t: 62.39, w: 85.9, h: 0.95, sec: "wine-mimi", name: "Castel Mimi Viorica de Bulboaca (Demisec)", v: 0 },
    { l: 4.7, t: 65.47, w: 85.9, h: 1.03, sec: "wine-mimi", name: "Vin Simbol Pinot Noir & Saperavi & Rara Neagră (Sec)", v: 0 },
    { l: 4.7, t: 68.54, w: 85.9, h: 1.03, sec: "wine-mimi", name: "Castel Mimi Feteasca Neagră (Sec)", v: 0 },
    { l: 4.7, t: 71.61, w: 85.9, h: 1.04, sec: "wine-mimi", name: "Castel Mimi Orange de Bulboaca (Sec)", v: 0 },
    { l: 4.7, t: 80.53, w: 85.9, h: 0.92, sec: "wine-vartely", name: "Taraboste Chardonnay 2023 (Sec)", v: 0 },
    { l: 4.7, t: 82.15, w: 85.9, h: 1.06, sec: "wine-vartely", name: "Totem Viorica (Sec)", v: 0 },
    { l: 4.7, t: 83.68, w: 85.9, h: 1.04, sec: "wine-vartely", name: "Individo Traminer & Sauvignon Blanc (Sec)", v: 0 },
    { l: 4.7, t: 86.67, w: 85.9, h: 0.92, sec: "wine-vartely", name: "Individo Malbec & Syrah (Sec)", v: 0 },
    { l: 4.7, t: 89.75, w: 85.9, h: 1.14, sec: "wine-vartely", name: "Taraboste Pinot Noir 2022 (Sec)", v: 0 },
    { l: 4.7, t: 91.37, w: 85.9, h: 0.95, sec: "wine-vartely", name: "Totem Fetească Neagră (Sec)", v: 0 },
    { l: 4.7, t: 92.90, w: 85.9, h: 1.06, sec: "wine-vartely", name: "Individo Rară Neagră & Malbec & Syrah (Sec)", v: 0 },
  ],
};
