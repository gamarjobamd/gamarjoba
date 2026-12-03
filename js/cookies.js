/* Gamarjoba — страница политики cookie.

   Здесь лежит единственная копия реквизитов оператора и единственный
   перечень того, что сайт хранит на устройстве посетителя. Правка —
   только тут: страница и все три языковые версии берут данные отсюда.

   Подключается ПОСЛЕ i18n.js: пользуется его L(), T() и tr(). */

/* ── Оператор. Одно место на весь сайт. ── */
const COMPANY = {
  name: 'SRL "Pan Avenue"',
  idno: "1003600110491",
  address: "bd. Mircea cel Bătrîn 6, mun. Chișinău, Republica Moldova",
  email: "gamarjobamd@gmail.com",
  brand: "Gamarjoba",
  site: "gamarjoba.md",
};

/* ── Надзорный орган ── */
const SUPERVISOR = {
  name: "Centrul Național pentru Protecția Datelor cu Caracter Personal (CNPDCP)",
  url: "https://datepersonale.md",
};

/* ── Что сайт хранит на устройстве ──
   Составлено по фактическому аудиту кода, а не по памяти.
   Единственная настоящая cookie — gmj_consent, её ставит баннер согласия.
   localStorage и sessionStorage приравнены к cookie, поэтому
   раскрываются здесь наравне с ними. */
const STORAGE_ITEMS = [
  {
    key: "gmj_consent",
    kind: "cookie",
    source: "js/cookie-consent.js",
    purpose: L(
      "Ваш ответ в баннере согласия: какие категории вы разрешили. Хранится, чтобы не спрашивать вас об этом на каждой странице.",
      "Răspunsul dvs. din bannerul de consimțământ: ce categorii ați permis. Se păstrează ca să nu vă întrebăm pe fiecare pagină.",
      "Your answer in the consent banner: which categories you allowed. Kept so we don't ask you again on every page."
    ),
    ttl: L("6 месяцев", "6 luni", "6 months"),
  },
  {
    key: "gamarjoba-cart",
    kind: "localStorage",
    source: "js/cart.js",
    purpose: L(
      "Состав корзины: что вы добавили и в каком количестве.",
      "Conținutul coșului: ce ați adăugat și în ce cantitate.",
      "Cart contents: what you added and in what quantity."
    ),
    ttl: L("До очистки браузера", "Până la ștergerea datelor din browser", "Until you clear your browser"),
  },
  {
    key: "gamarjoba-contact",
    kind: "localStorage",
    source: "js/cart.js",
    purpose: L(
      "Имя и телефон, введённые в форме заказа, — чтобы не набирать их заново при следующем заказе.",
      "Numele și telefonul introduse în formularul de comandă — ca să nu le reintroduceți data viitoare.",
      "The name and phone you entered in the order form, so you don't retype them next time."
    ),
    ttl: L("До очистки браузера", "Până la ștergerea datelor din browser", "Until you clear your browser"),
  },
  {
    key: "gamarjoba-lang",
    kind: "localStorage",
    source: "js/i18n.js",
    purpose: L(
      "Выбранный вами язык сайта: RO, RU или EN.",
      "Limba site-ului aleasă de dvs.: RO, RU sau EN.",
      "The site language you chose: RO, RU or EN."
    ),
    ttl: L("До очистки браузера", "Până la ștergerea datelor din browser", "Until you clear your browser"),
  },
  {
    key: "gamarjoba-menu-return",
    kind: "sessionStorage",
    source: "js/menu.js",
    purpose: L(
      "Вкладка и позиция прокрутки в меню, чтобы вернуть вас на то же место после просмотра блюда.",
      "Fila și poziția derulării în meniu, ca să reveniți în același loc după ce ați văzut un preparat.",
      "The menu tab and scroll position, so you return to the same spot after viewing a dish."
    ),
    ttl: L("До закрытия вкладки", "Până la închiderea filei", "Until you close the tab"),
  },
  {
    key: "gamarjoba-promo-2027-seen",
    kind: "localStorage",
    source: "js/promo-popup.js",
    purpose: L(
      "Отметка, что вы уже видели всплывающие баннеры с праздничными меню (Ревелион и корпоративное), — чтобы не показывать их снова при следующих заходах.",
      "Marcaj că ați văzut deja bannerele cu meniurile de sărbători (Revelion și corporativ) — ca să nu vi se mai arate la vizitele următoare.",
      "A mark that you've already seen the holiday-menu popups (Revelion and corporate), so they don't show again on later visits."
    ),
    ttl: L("До очистки браузера", "Până la ștergerea datelor din browser", "Until you clear your browser"),
  },
  {
    key: "_fbp",
    kind: "cookie",
    source: "js/meta-pixel.js (Meta)",
    purpose: L(
      "Ставится Meta Pixel — различает посетителей для рекламы и статистики в Facebook/Instagram. Загружается и пишет эту cookie только после вашего разрешения в категории «Маркетинг».",
      "Plasat de Meta Pixel — distinge vizitatorii pentru reclame și statistici în Facebook/Instagram. Se încarcă și scrie acest cookie doar după permisiunea dvs. din categoria „Marketing”.",
      "Set by Meta Pixel — distinguishes visitors for ads and statistics on Facebook/Instagram. Loads and writes this cookie only after you allow the “Marketing” category."
    ),
    ttl: L("90 дней", "90 de zile", "90 days"),
  },
  {
    key: "_fbc",
    kind: "cookie",
    source: "js/meta-pixel.js (Meta)",
    purpose: L(
      "Ставится Meta Pixel, если вы перешли на сайт по рекламной ссылке с параметром fbclid, — связывает этот переход с показом рекламы в Facebook/Instagram. Загружается и пишет эту cookie только после вашего разрешения в категории «Маркетинг».",
      "Plasat de Meta Pixel dacă ați ajuns pe site printr-un link publicitar cu parametrul fbclid — leagă această vizită de afișarea reclamei pe Facebook/Instagram. Se încarcă și scrie acest cookie doar după permisiunea dvs. din categoria „Marketing”.",
      "Set by Meta Pixel if you arrived via an ad link with an fbclid parameter — links that visit to the ad shown on Facebook/Instagram. Loads and writes this cookie only after you allow the “Marketing” category."
    ),
    ttl: L("90 дней", "90 de zile", "90 days"),
  },
];

/* ── Рендер ── */
(() => {
  const esc = (s) =>
    String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  /* Реквизиты оператора — один блок, собирается из COMPANY */
  const card = document.getElementById("operatorCard");
  if (card) {
    card.innerHTML = [
      [tr("ckOperatorName"), esc(COMPANY.name)],
      ["IDNO", esc(COMPANY.idno)],
      [tr("ckOperatorAddress"), esc(COMPANY.address)],
      [
        tr("ckOperatorEmail"),
        `<a href="mailto:${esc(COMPANY.email)}">${esc(COMPANY.email)}</a>`,
      ],
    ]
      .map(
        ([label, value]) =>
          `<div class="ck-card__row"><dt>${esc(label)}</dt><dd>${value}</dd></div>`
      )
      .join("");
  }

  /* Таблица хранимых значений */
  const tbody = document.getElementById("storageRows");
  if (tbody) {
    tbody.innerHTML = STORAGE_ITEMS.map(
      (i) => `
      <tr role="row">
        <td role="cell" data-th="${esc(tr("ckThName"))}"><code>${esc(i.key)}</code></td>
        <td role="cell" data-th="${esc(tr("ckThProvider"))}">${esc(COMPANY.site)}<small>${esc(i.kind)}</small></td>
        <td role="cell" data-th="${esc(tr("ckThPurpose"))}">${esc(T(i.purpose))}</td>
        <td role="cell" data-th="${esc(tr("ckThTtl"))}">${esc(T(i.ttl))}</td>
      </tr>`
    ).join("");
  }

  /* Надзорный орган — название и ссылка, больше ничего */
  const sup = document.getElementById("supervisorLink");
  if (sup) {
    sup.innerHTML =
      `${esc(SUPERVISOR.name)} — ` +
      `<a href="${esc(SUPERVISOR.url)}" target="_blank" rel="noopener noreferrer">${esc(
        SUPERVISOR.url.replace(/^https:\/\//, "")
      )}</a>`;
  }

  /* ── Рабочая кнопка: удалить всё, что сайт сохранил ──
     Заодно это и отзыв согласия: gmj_consent стирается наравне с
     остальным, и баннер спросит заново при следующем заходе. */
  const btn = document.getElementById("ckClear");
  const status = document.getElementById("ckClearStatus");

  /* cookie удаляется единственным способом — перевыдачей с истёкшим сроком,
     причём с тем же Path, что и при записи, иначе браузер сотрёт не ту. */
  const dropCookie = (key) => {
    if (!document.cookie.split("; ").some((c) => c.slice(0, key.length + 1) === key + "=")) {
      return false;
    }
    document.cookie = key + "=; Max-Age=0; Path=/; SameSite=Lax";
    return true;
  };

  if (btn && status) {
    btn.addEventListener("click", () => {
      let removed = 0;
      for (const i of STORAGE_ITEMS) {
        if (i.kind === "cookie") {
          if (dropCookie(i.key)) removed += 1;
          continue;
        }
        const store = i.kind === "sessionStorage" ? sessionStorage : localStorage;
        try {
          if (store.getItem(i.key) !== null) {
            store.removeItem(i.key);
            removed += 1;
          }
        } catch (_) {
          /* приватный режим и запрет хранилища — удалять просто нечего */
        }
      }
      status.textContent = removed
        ? `${tr("ckClearDone")} (${removed})`
        : tr("ckClearEmpty");
      status.hidden = false;
    });
  }
})();
