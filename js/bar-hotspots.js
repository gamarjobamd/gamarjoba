/* Gamarjoba — области корзины поверх страниц бар-карты.
   Тот же механизм, что у кухни и винной карты: ключ — номер файла
   assets/bar-pages/NN.webp, l/t/w/h — левый край, верх, ширина, высота в
   процентах от размеров картинки, sec/name — id раздела и имя позиции из
   BAR (js/menu-data.js), символ в символ. v — индекс варианта (вторая
   цена в той же строке, через «|»: объём слева, объём справа), как и у
   обычных v: 0 — кнопка-плюс встаёт у своей цены, а не под блоком.

   Источник — шестистраничное барное меню без текстового слоя (сканы
   Adobe Acrobat, как и у винной карты), координаты получены тем же
   автоматическим разбором картинки (построчная/постолбцовая проекция
   чернил), не на глаз. У строк с двумя ценами («40 | 360 mdl») область
   делится пополам по найденному разделителю «|»: v: 0 — левая цена
   (меньший объём), v: 1 — правая (больший/второй). */

const BAR_HOTSPOTS = {
  "02": [
    { l: 7.0, t: 5.96, w: 72.0, h: 1.08, sec: "bar-chacha", name: "Chacha de Muscat", v: 0 },
    { l: 79.0, t: 5.96, w: 14.3, h: 1.08, sec: "bar-chacha", name: "Chacha de Muscat", v: 1 },
    { l: 7.0, t: 7.73, w: 72.0, h: 1.11, sec: "bar-chacha", name: "Chacha de Prune", v: 0 },
    { l: 79.0, t: 7.73, w: 14.3, h: 1.11, sec: "bar-chacha", name: "Chacha de Prune", v: 1 },
    { l: 7.0, t: 9.52, w: 72.0, h: 1.37, sec: "bar-chacha", name: "Chacha de Cireșe", v: 0 },
    { l: 79.0, t: 9.52, w: 14.3, h: 1.37, sec: "bar-chacha", name: "Chacha de Cireșe", v: 1 },
    { l: 7.0, t: 11.29, w: 72.0, h: 1.37, sec: "bar-chacha", name: "Chacha de Piper", v: 0 },
    { l: 79.0, t: 11.29, w: 14.3, h: 1.37, sec: "bar-chacha", name: "Chacha de Piper", v: 1 },
    { l: 7.0, t: 13.08, w: 72.0, h: 1.08, sec: "bar-chacha", name: "Chacha de Gutuie", v: 0 },
    { l: 79.0, t: 13.08, w: 14.3, h: 1.08, sec: "bar-chacha", name: "Chacha de Gutuie", v: 1 },
    { l: 7.0, t: 14.85, w: 86.3, h: 1.14, sec: "bar-chacha", name: "Chacha Set", v: 0 },

    { l: 7.0, t: 22.92, w: 72.0, h: 1.17, sec: "bar-wine", name: "Rkatsiteli (Vinul Casei)", v: 0 },
    { l: 79.0, t: 22.92, w: 14.3, h: 1.17, sec: "bar-wine", name: "Rkatsiteli (Vinul Casei)", v: 1 },
    { l: 7.0, t: 24.69, w: 72.0, h: 1.20, sec: "bar-wine", name: "Pirosmani (Vinul Casei)", v: 0 },
    { l: 79.0, t: 24.69, w: 14.3, h: 1.20, sec: "bar-wine", name: "Pirosmani (Vinul Casei)", v: 1 },
    { l: 7.0, t: 26.48, w: 72.0, h: 1.23, sec: "bar-wine", name: "Saperavi (Vinul Casei)", v: 0 },
    { l: 79.0, t: 26.48, w: 14.3, h: 1.23, sec: "bar-wine", name: "Saperavi (Vinul Casei)", v: 1 },
    { l: 7.0, t: 28.25, w: 72.0, h: 1.25, sec: "bar-wine", name: "Kindzmarauli (Vinul Casei)", v: 0 },
    { l: 79.0, t: 28.25, w: 14.3, h: 1.25, sec: "bar-wine", name: "Kindzmarauli (Vinul Casei)", v: 1 },

    { l: 7.0, t: 35.03, w: 86.3, h: 1.17, sec: "bar-wine", name: "Tsinandali (Sec)", v: 0 },
    { l: 7.0, t: 36.83, w: 86.3, h: 1.17, sec: "bar-wine", name: "Mtsvane (Sec)", v: 0 },
    { l: 7.0, t: 38.60, w: 86.3, h: 1.34, sec: "bar-wine", name: "Alazani Valley (Demisec)", v: 0 },
    { l: 7.0, t: 40.39, w: 86.3, h: 1.17, sec: "bar-wine", name: "Tvishi (Demisec)", v: 0 },
    { l: 7.0, t: 44.50, w: 86.3, h: 1.40, sec: "bar-wine", name: "Saperavi Rose (Sec)", v: 0 },
    { l: 7.0, t: 48.43, w: 86.3, h: 1.37, sec: "bar-wine", name: "Saperavi (Sec)", v: 0 },
    { l: 7.0, t: 50.20, w: 86.3, h: 1.17, sec: "bar-wine", name: "Otshanuri (Sec)", v: 0 },
    { l: 7.0, t: 52.00, w: 86.3, h: 1.17, sec: "bar-wine", name: "Mukuzani (Sec)", v: 0 },
    { l: 7.0, t: 53.76, w: 86.3, h: 1.20, sec: "bar-wine", name: "Kindzmarauli (Demisec)", v: 0 },
    { l: 7.0, t: 55.56, w: 86.3, h: 1.17, sec: "bar-wine", name: "Khvanchkara (Demisec)", v: 0 },

    { l: 7.0, t: 61.97, w: 86.3, h: 1.2, sec: "bar-cocktails", name: "Chacha Basil Sour", v: 0 },
    { l: 7.0, t: 68.67, w: 86.3, h: 1.2, sec: "bar-cocktails", name: "Kindzmarauli Spritz", v: 0 },
    { l: 7.0, t: 75.37, w: 86.3, h: 1.2, sec: "bar-cocktails", name: "Tbilisi Sangria", v: 0 },
    { l: 7.0, t: 82.07, w: 86.3, h: 1.2, sec: "bar-cocktails", name: "Suliko Martini", v: 0 },
    { l: 7.0, t: 91.13, w: 74.0, h: 1.37, sec: "bar-cocktails", name: "Gamarjoba Beer", v: 0 },
    { l: 81.0, t: 91.13, w: 13.0, h: 1.37, sec: "bar-cocktails", name: "Gamarjoba Beer", v: 1 },
  ],
  "03": [
    { l: 7.35, t: 8.18, w: 85.4, h: 1.43, sec: "bar-strong", name: "Hortița Platinum", v: 0 },
    { l: 7.35, t: 10.18, w: 85.4, h: 1.08, sec: "bar-strong", name: "Absolut", v: 0 },
    { l: 7.35, t: 12.17, w: 85.4, h: 1.34, sec: "bar-strong", name: "Grey Goose", v: 0 },
    { l: 7.35, t: 18.02, w: 85.4, h: 1.34, sec: "bar-strong", name: "Jameson", v: 0 },
    { l: 7.35, t: 20.01, w: 85.4, h: 1.34, sec: "bar-strong", name: "Jack Daniel's", v: 0 },
    { l: 7.35, t: 22.01, w: 85.4, h: 1.34, sec: "bar-strong", name: "Jack Daniel's Honey", v: 0 },
    { l: 7.35, t: 24.00, w: 85.4, h: 1.31, sec: "bar-strong", name: "Chivas 12 years old", v: 0 },
    { l: 7.35, t: 29.85, w: 85.4, h: 1.37, sec: "bar-strong", name: "Captain Morgan Spiced Gold/Dark", v: 0 },
    { l: 7.35, t: 31.84, w: 85.4, h: 1.37, sec: "bar-strong", name: "Jose Cuervo Silver/Reposado", v: 0 },
    { l: 7.35, t: 33.84, w: 85.4, h: 1.34, sec: "bar-strong", name: "Gordon's London Dry Gin", v: 0 },
    { l: 7.35, t: 39.82, w: 85.4, h: 1.11, sec: "bar-strong", name: "Cricova 5 ani", v: 0 },
    { l: 7.35, t: 41.82, w: 85.4, h: 1.11, sec: "bar-strong", name: "Cricova 7 ani", v: 0 },
    { l: 7.35, t: 43.81, w: 85.4, h: 1.11, sec: "bar-strong", name: "Bucuria 10 ani", v: 0 },
    { l: 7.35, t: 45.81, w: 85.4, h: 1.34, sec: "bar-strong", name: "Hennessy VS", v: 0 },
    { l: 7.35, t: 51.80, w: 85.4, h: 1.37, sec: "bar-strong", name: "Jägermeister", v: 0 },

    { l: 7.35, t: 59.61, w: 85.4, h: 1.20, sec: "bar-sparkling", name: "Cricova Crisecco (Brut)", v: 0 },
    { l: 7.35, t: 61.60, w: 85.4, h: 1.11, sec: "bar-sparkling", name: "Cricova Lacrima Dulce", v: 0 },
    { l: 7.35, t: 63.60, w: 85.4, h: 1.11, sec: "bar-sparkling", name: "Cricova Blanc de Noirs", v: 0 },
    { l: 7.35, t: 65.59, w: 85.4, h: 1.28, sec: "bar-sparkling", name: "D'OR Brut (Georgia)", v: 0 },
    { l: 7.35, t: 67.59, w: 85.4, h: 1.25, sec: "bar-sparkling", name: "Serena 1881 Prosecco DOC Treviso", v: 0 },
    { l: 7.35, t: 69.58, w: 85.4, h: 1.11, sec: "bar-sparkling", name: "Asti Serena 1881 D.O.C.G.", v: 0 },

    { l: 7.35, t: 77.88, w: 85.4, h: 1.34, sec: "bar-beer", name: "Efes Pilsener Lager", v: 0 },
    { l: 7.35, t: 79.85, w: 85.4, h: 1.40, sec: "bar-beer", name: "Hoegaarden", v: 0 },
    { l: 7.35, t: 81.87, w: 85.4, h: 1.17, sec: "bar-beer", name: "Franziskaner Weissbier", v: 0 },
    { l: 7.35, t: 83.87, w: 85.4, h: 1.34, sec: "bar-beer", name: "Hofbrau Original/Weisse (la halbă)", v: 0 },
    { l: 7.35, t: 89.85, w: 85.4, h: 1.37, sec: "bar-beer", name: "Corona Extra / N/A", v: 0 },
    { l: 7.35, t: 91.85, w: 85.4, h: 1.17, sec: "bar-beer", name: "Leffe Blonde / Brune", v: 0 },
    { l: 7.35, t: 93.84, w: 85.4, h: 1.37, sec: "bar-beer", name: "Hofbrau Original/Weisse (la sticlă)", v: 0 },
    { l: 7.35, t: 95.84, w: 85.4, h: 1.37, sec: "bar-beer", name: "ENGEL nefiltrata / N/A", v: 0 },
  ],
  "04": [
    { l: 6.0, t: 8.18, w: 85.1, h: 1.08, sec: "bar-soft", name: "Limonadă Georgiană", v: 0 },
    { l: 6.0, t: 14.74, w: 85.1, h: 1.3, sec: "bar-soft", name: "Limonadă Georgiană", v: 1 },
    { l: 6.0, t: 21.29, w: 85.1, h: 1.08, sec: "bar-soft", name: "Limonadă Georgiană", v: 2 },
    { l: 5.75, t: 27.85, w: 85.6, h: 1.3, sec: "bar-soft", name: "Zedazeni", v: 0 },
    { l: 5.75, t: 31.27, w: 85.6, h: 1.34, sec: "bar-soft", name: "Borjomi", v: 0 },
    { l: 5.75, t: 33.24, w: 74.75, h: 1.28, sec: "bar-soft", name: "SNO", v: 0 },
    { l: 80.5, t: 33.24, w: 10.85, h: 1.28, sec: "bar-soft", name: "SNO", v: 1 },
    { l: 5.75, t: 35.26, w: 85.6, h: 1.25, sec: "bar-soft", name: "Kobi", v: 0 },
    { l: 5.75, t: 43.22, w: 85.6, h: 1.3, sec: "bar-soft", name: "Compot", v: 0 },
    { l: 5.75, t: 49.77, w: 85.6, h: 1.3, sec: "bar-soft", name: "Mors", v: 0 },
    { l: 5.75, t: 77.31, w: 85.6, h: 1.37, sec: "bar-soft", name: "Orange / Grapefruit Fresh", v: 0 },
    { l: 5.75, t: 79.30, w: 85.6, h: 1.3, sec: "bar-soft", name: "Pomegranate Fresh", v: 0 },
    { l: 5.75, t: 86.15, w: 85.6, h: 1.40, sec: "bar-soft", name: "Jaffa Portocale / Multifructe / Roșii / Mere", v: 0 },
    { l: 5.75, t: 88.14, w: 85.6, h: 1.37, sec: "bar-soft", name: "Pepsi / 7UP / Mirinda", v: 0 },
    { l: 5.75, t: 90.14, w: 85.6, h: 1.20, sec: "bar-soft", name: "Evervess Tonic", v: 0 },
    { l: 5.75, t: 92.13, w: 74.75, h: 1.37, sec: "bar-soft", name: "Morshynska", v: 0 },
    { l: 80.5, t: 92.13, w: 10.85, h: 1.37, sec: "bar-soft", name: "Morshynska", v: 1 },
  ],
  "05": [
    { l: 6.23, t: 9.55, w: 85.43, h: 1.3, sec: "bar-tea", name: "Fresh Berries Tea", v: 0 },
    { l: 6.23, t: 16.36, w: 85.43, h: 1.3, sec: "bar-tea", name: "Hibiscus with pomegranate", v: 0 },
    { l: 6.23, t: 21.78, w: 85.43, h: 1.3, sec: "bar-tea", name: "Winter Tea", v: 0 },
    { l: 6.23, t: 28.34, w: 85.43, h: 1.3, sec: "bar-tea", name: "Gamarjoba Tea", v: 0 },
    { l: 6.23, t: 45.64, w: 85.43, h: 1.34, sec: "bar-tea", name: "Ceai Negru Althaus", v: 0 },
    { l: 6.23, t: 57.53, w: 85.43, h: 1.37, sec: "bar-tea", name: "Ceai Verde Althaus", v: 0 },
    { l: 6.23, t: 69.38, w: 85.43, h: 1.37, sec: "bar-tea", name: "Ceai din Plante Althaus", v: 0 },
  ],
  "06": [
    { l: 7.38, t: 9.26, w: 85.37, h: 1.34, sec: "bar-coffee", name: "Espresso", v: 0 },
    { l: 7.38, t: 11.63, w: 85.37, h: 1.37, sec: "bar-coffee", name: "Doppio", v: 0 },
    { l: 7.38, t: 14.00, w: 85.37, h: 1.17, sec: "bar-coffee", name: "Americano", v: 0 },
    { l: 7.38, t: 16.39, w: 85.37, h: 1.34, sec: "bar-coffee", name: "Cappuccino", v: 0 },
    { l: 7.38, t: 18.76, w: 85.37, h: 1.17, sec: "bar-coffee", name: "Latte", v: 0 },
    { l: 7.38, t: 21.12, w: 85.37, h: 1.20, sec: "bar-coffee", name: "Cacao cu Marshmallow", v: 0 },
    { l: 7.38, t: 26.37, w: 85.37, h: 1.37, sec: "bar-coffee", name: "Lapte Vegetal (Migdale / Cocos)", v: 0 },
    { l: 7.38, t: 35.86, w: 85.37, h: 1.3, sec: "bar-coffee", name: "Ice Cappuccino", v: 0 },
    { l: 7.38, t: 41.11, w: 85.37, h: 1.17, sec: "bar-coffee", name: "Ice Bumblebee", v: 0 },
    { l: 7.38, t: 47.75, w: 85.37, h: 1.3, sec: "bar-coffee", name: "Espresso Tonic", v: 0 },
  ],
};
