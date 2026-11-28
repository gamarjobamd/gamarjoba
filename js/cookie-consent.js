/* Gamarjoba — баннер согласия на cookie.

   Подключается на всех страницах с defer и ПОСЛЕ i18n.js: берёт у него
   tr() и язык, выбранный посетителем. Разметку вставляет сам в конец body,
   поэтому в HTML-файлах ничего, кроме двух подключений, не появляется.

   Решение живёт в cookie gmj_consent:
     {"necessary":true,"analytics":false,"marketing":false,"ts":1757...,"v":1}
   Срок — полгода, path=/, SameSite=Lax. Меняется политика — поднимается
   CONSENT_VERSION, и у всех спрашивается заново.

   Блокировка сторонних скриптов: до согласия они должны лежать в разметке
   как <script type="text/plain" data-cookiecategory="analytics">. Браузер
   такой тег не исполняет и даже не скачивает src. После согласия
   unblock() пересоздаёт их настоящими <script>.

   ВАЖНО: на сегодня таких скриптов на сайте НЕТ ни одного — ни аналитики,
   ни пикселей, ни встроенных карт и виджетов. Механизм стоит заранее,
   чтобы первый же подключённый счётчик не поехал мимо согласия.

   Наружу: window.gmjConsent.open() и .get(), событие gmj:consent на window. */

(() => {
  "use strict";

  /* Без словаря баннер показывать нечем: i18n.js не загрузился — выходим
     молча, ломать остальную страницу из-за служебной плашки незачем. */
  if (typeof tr !== "function") return;

  const NAME = "gmj_consent";
  const VERSION = 1;
  const MAX_AGE = 60 * 60 * 24 * 182; /* полгода в секундах */
  const CATEGORIES = ["analytics", "marketing"]; /* necessary не спрашивают */

  /* ── Cookie ── */
  function readConsent() {
    const row = document.cookie
      .split("; ")
      .find((c) => c.slice(0, NAME.length + 1) === NAME + "=");
    if (!row) return null;
    try {
      const v = JSON.parse(decodeURIComponent(row.slice(NAME.length + 1)));
      /* чужой или устаревший формат — как будто решения и не было */
      if (!v || typeof v !== "object" || v.v !== VERSION) return null;
      return v;
    } catch (_) {
      return null;
    }
  }

  function writeConsent(choice) {
    const value = {
      necessary: true,
      analytics: !!choice.analytics,
      marketing: !!choice.marketing,
      ts: Date.now(),
      v: VERSION,
    };
    /* Secure ставится только там, где браузер его примет. На https и на
       localhost это всегда так; на http://<ip> в локальном просмотре
       cookie с Secure молча выбрасывается, и баннер вставал бы на каждой
       странице заново. На проде (https) флаг стоит всегда. */
    const secure = window.isSecureContext ? "; Secure" : "";
    document.cookie =
      NAME +
      "=" +
      encodeURIComponent(JSON.stringify(value)) +
      "; Max-Age=" + MAX_AGE +
      "; Path=/; SameSite=Lax" +
      secure;
    return value;
  }

  /* ── Сторонние скрипты ──
     Пересоздаём тег: у уже разобранного <script> смена type ничего не
     запускает, браузер исполняет только заново вставленный элемент.

     ВАЖНО про CSP. У сайта script-src 'self', и это проверено на живой
     политике: вариант с src= после согласия исполняется штатно, а вот
     ИНЛАЙНОВЫЙ заблокированный скрипт браузер откажется выполнять —
     созданный из JS инлайн подпадает под тот же запрет.
     Поэтому счётчики подключать только файлом:
       <script type="text/plain" data-cookiecategory="analytics" src="…">
     Инлайновый сниппет (классический загрузчик GTM) потребовал бы
     'unsafe-inline' или хеш в script-src — то есть ослабления политики
     ради одного тега. Правильный путь — попросить у счётчика внешний файл. */
  function unblock(consent) {
    document
      .querySelectorAll('script[type="text/plain"][data-cookiecategory]')
      .forEach((node) => {
        const cat = node.dataset.cookiecategory;
        if (!consent[cat]) return;
        const real = document.createElement("script");
        for (const { name, value } of node.attributes) {
          if (name === "type" || name === "data-cookiecategory") continue;
          real.setAttribute(name, value);
        }
        if (!node.src) real.text = node.textContent;
        node.parentNode.replaceChild(real, node);
      });
  }

  function apply(consent) {
    unblock(consent);
    window.dispatchEvent(new CustomEvent("gmj:consent", { detail: consent }));
  }

  /* ── Мелкие помощники разметки ── */
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };

  /* Плашку и модалку строим по первому требованию и оставляем в DOM:
     на повторном визите не создаётся вообще ничего — мигать нечему. */
  let banner = null;
  let modal = null;
  let lastFocus = null;
  const boxes = {};

  /* Высота плашки уезжает в --cc-h: на узком экране по ней style.css
     поднимает кнопку корзины, чтобы та осталась кликабельной. */
  function setHeight(px) {
    document.documentElement.style.setProperty("--cc-h", px ? px + "px" : "0px");
  }

  /* ── Плашка ── */
  function buildBanner() {
    const box = el("section", "cc");
    box.id = "ccBanner";
    box.hidden = true;
    box.setAttribute("role", "dialog");
    /* не модальная: страницей можно пользоваться, не отвечая на вопрос */
    box.setAttribute("aria-modal", "false");
    box.setAttribute("aria-labelledby", "ccTitle");
    box.setAttribute("aria-describedby", "ccText");
    box.tabIndex = -1;

    const title = el("h2", "cc__title", tr("ccTitle"));
    title.id = "ccTitle";

    const text = el("p", "cc__text", tr("ccText") + " ");
    text.id = "ccText";
    const more = el("a", null, tr("ccMore"));
    more.href = "/cookies/";
    text.appendChild(more);

    const actions = el("div", "cc__actions");
    const accept = el("button", "cc-btn cc-btn--primary", tr("ccAcceptAll"));
    accept.type = "button";
    accept.addEventListener("click", () => decide({ analytics: true, marketing: true }));

    const only = el("button", "cc-btn", tr("ccNecessaryOnly"));
    only.type = "button";
    only.addEventListener("click", () => decide({ analytics: false, marketing: false }));

    const settings = el("button", "cc-btn cc-btn--quiet", tr("ccSettings"));
    settings.type = "button";
    settings.addEventListener("click", () => openModal(settings));

    actions.append(accept, only, settings);
    box.append(title, text, actions);
    document.body.appendChild(box);

    /* Высота плашки меняется не только на повороте экрана: кнопки
       перестраиваются по строкам, а после загрузки шрифтов текст занимает
       другое число строк, чем при первом замере. Наблюдатель ловит и то,
       и другое, чтобы --cc-h не разъезжался с настоящей высотой. */
    if (typeof ResizeObserver === "function") {
      new ResizeObserver(() => {
        if (!box.hidden) setHeight(box.offsetHeight);
      }).observe(box);
    }
    return box;
  }

  function showBanner() {
    if (!banner) banner = buildBanner();
    banner.hidden = false;
    /* Чтение offsetHeight заставляет браузер пересчитать стили прямо сейчас —
       значит, начальное состояние перехода (сдвиг вниз) зафиксировано, и
       класс можно вешать тут же. Через requestAnimationFrame было бы
       нагляднее, но в фоновой вкладке кадры не идут, и плашка осталась бы
       сдвинутой за нижний край до первого переключения на вкладку. */
    setHeight(banner.offsetHeight);
    banner.classList.add("is-in");
    banner.focus();
  }

  function hideBanner() {
    if (!banner) return;
    banner.classList.remove("is-in");
    setHeight(0);
    banner.hidden = true;
  }

  /* ── Модалка настроек ── */
  function category(id, titleKey, textKey, locked) {
    const row = el("div", "cc-cat");

    const name = el("span", "cc-cat__name", tr(titleKey));
    name.id = "ccCat-" + id;

    const sw = el("span", "cc-switch");
    const input = document.createElement("input");
    input.type = "checkbox";
    input.id = "ccBox-" + id;
    input.setAttribute("aria-labelledby", name.id);
    if (locked) {
      input.checked = true;
      input.disabled = true;
    }
    boxes[id] = input;
    sw.append(input, el("span", "cc-switch__track"));

    row.append(name, sw);
    if (locked) row.appendChild(el("span", "cc-cat__always", tr("ccAlwaysOn")));
    row.appendChild(el("p", "cc-cat__text", tr(textKey)));
    return row;
  }

  function buildModal() {
    const box = el("div", "cc-modal");
    box.id = "ccModal";
    box.hidden = true;
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-labelledby", "ccModalTitle");
    box.setAttribute("aria-describedby", "ccModalText");

    const back = el("div", "cc-modal__back");
    back.addEventListener("click", closeModal);

    const card = el("div", "cc-modal__card");
    /* фокус при открытии встаёт на саму карточку: скринридер читает
       заголовок и описание диалога, а не первую попавшуюся кнопку */
    card.tabIndex = -1;

    const close = el("button", "cc-modal__close", "✕");
    close.type = "button";
    close.setAttribute("aria-label", tr("ccClose"));
    close.addEventListener("click", closeModal);

    const title = el("h2", "cc-modal__title", tr("ccPanelTitle"));
    title.id = "ccModalTitle";
    const text = el("p", "cc-modal__text", tr("ccPanelText"));
    text.id = "ccModalText";

    const actions = el("div", "cc-modal__actions");
    const save = el("button", "cc-btn cc-btn--primary", tr("ccSave"));
    save.type = "button";
    save.addEventListener("click", () =>
      decide({ analytics: boxes.analytics.checked, marketing: boxes.marketing.checked })
    );
    const all = el("button", "cc-btn", tr("ccAcceptAll"));
    all.type = "button";
    all.addEventListener("click", () => decide({ analytics: true, marketing: true }));
    actions.append(save, all);

    card.append(
      close,
      title,
      text,
      category("necessary", "ccNecessaryTitle", "ccNecessaryText", true),
      category("analytics", "ccAnalyticsTitle", "ccAnalyticsText", false),
      category("marketing", "ccMarketingTitle", "ccMarketingText", false),
      actions
    );
    box.append(back, card);
    box.addEventListener("keydown", onModalKey);
    document.body.appendChild(box);
    return box;
  }

  const FOCUSABLE =
    'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])';

  /* Esc закрывает только настройки — плашка остаётся: у неё нет
     действия «отказаться молча», выбор всё равно придётся сделать.
     Tab не выпускает фокус из карточки, пока она открыта. */
  function onModalKey(e) {
    if (e.key === "Escape") {
      e.stopPropagation();
      closeModal();
      return;
    }
    if (e.key !== "Tab") return;
    const items = [...modal.querySelectorAll(FOCUSABLE)].filter(
      (n) => n.offsetParent !== null || n === document.activeElement
    );
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    /* -1 — фокус на самой карточке сразу после открытия: Shift+Tab отсюда
       должен уводить в конец списка, а не наружу из диалога */
    const at = items.indexOf(document.activeElement);
    if (e.shiftKey && at <= 0) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && at === items.length - 1) {
      e.preventDefault();
      first.focus();
    }
  }

  function openModal(trigger) {
    if (!modal) modal = buildModal();
    lastFocus = trigger || document.activeElement;

    /* переключатели показывают текущее решение, а не значения по умолчанию */
    const now = readConsent();
    for (const c of CATEGORIES) boxes[c].checked = !!(now && now[c]);

    modal.hidden = false;
    const card = modal.querySelector(".cc-modal__card");
    void card.offsetHeight; /* тот же пересчёт стилей, что и у плашки */
    modal.classList.add("is-in");
    card.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.classList.remove("is-in");
    modal.hidden = true;
    /* если плашка ещё на экране — фокус ей, иначе кнопке, что открыла окно */
    if (banner && !banner.hidden) banner.focus();
    else if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
    lastFocus = null;
  }

  /* ── Решение принято ── */
  function decide(choice) {
    const consent = writeConsent(choice);
    closeModal();
    hideBanner();
    apply(consent);
  }

  /* ── Ссылка «Настройки cookie» в футере ──
     Ставится скриптом, а не разметкой: без JS кнопка всё равно ничего
     не открыла бы, а так её просто нет. */
  function addFooterLink() {
    const row = document.querySelector(".footer__row");
    if (!row) return;
    const btn = el("button", "cc-footer-link", tr("navCookies"));
    btn.type = "button";
    btn.addEventListener("click", () => openModal(btn));
    row.appendChild(btn);
  }

  /* ── Старт ── */
  const saved = readConsent();
  if (saved) apply(saved);
  else showBanner();
  addFooterLink();

  window.addEventListener("resize", () => {
    if (banner && !banner.hidden) setHeight(banner.offsetHeight);
  });

  window.gmjConsent = {
    open: () => openModal(null),
    get: () => readConsent(),
  };
})();
