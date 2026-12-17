(function () {
  'use strict';

  /* Даты из js/dates.js */
  var months = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
  var days = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
  var today = new Date(Date.now() + 4 * 3600 * 1000).toISOString().slice(0, 10); // по Еревану (UTC+4)

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  }

  document.querySelectorAll('[data-dates]').forEach(function (list) {
    var page = list.getAttribute('data-dates');
    var items = (window.MESSY_DATES || [])
      .filter(function (d) { return d.date >= today && (page === 'all' || d.page === page); })
      .sort(function (a, b) { return a.date < b.date ? -1 : 1; });

    list.textContent = '';
    items.forEach(function (d) {
      var date = new Date(d.date + 'T12:00:00Z');
      var row = el('div', 'date');
      var info = el('div', 'date__info');
      var link = el('a', 'btn btn--bordo btn--small', 'Записаться');
      link.href = 'https://instagram.com/messytable.studio';
      link.setAttribute('aria-label', 'Записаться: ' + d.title + ', ' + date.getUTCDate() + ' ' + months[date.getUTCMonth()]);
      info.append(
        el('div', 'date__month', months[date.getUTCMonth()] + ' · ' + days[date.getUTCDay()]),
        el('div', 'date__title', d.title)
      );
      row.append(el('div', 'date__day', String(date.getUTCDate())), info, link);
      list.append(row);
    });
  });

  /* Мягкое появление блоков: прячем только то, что ниже экрана */
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px' });

  document.querySelectorAll('main .split > *, main .head-row, main .card, main .step, main .gallery > div, main .trio > *').forEach(function (node) {
    if (node.getBoundingClientRect().top < window.innerHeight) return;
    node.classList.add('reveal');
    observer.observe(node);
  });
})();
