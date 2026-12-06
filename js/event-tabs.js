/* Gamarjoba — подписи вкладок событий (<a data-event="event1">) из
   events/eventN/event.js на нужном языке. Подключается после i18n.js и
   файлов event.js, на /menu и на страницах /event1/, /event2/. */
document.querySelectorAll(".menu-tabs a[data-event]").forEach((a) => {
  const ev = window.EVENTS && window.EVENTS[a.dataset.event];
  if (ev && ev.tab) a.textContent = T(ev.tab);
});
