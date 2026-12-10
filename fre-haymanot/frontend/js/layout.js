/* ==========================================================
   Shared layout: header, footer, language switcher, mobile menu,
   icons and scroll animations.  Every page loads this file.
   ========================================================== */
(function () {
  const FH = (window.FH = window.FH || {});
  const i18n = FH.i18n;
  const cfg = window.FH_CONFIG || {};

  /* ---------- Icons (inline SVG, no external requests) ---------- */
  const ICONS = {
    cross: '<path d="M10 3h4v7h7v4h-7v7h-4v-7H3v-4h7z"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/>',
    play: '<circle cx="12" cy="12" r="10"/><path d="M10 8l6 4-6 4z"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
    mail: '<path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><path d="M22 6l-10 7L2 6"/>',
    pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
    close: '<path d="M18 6L6 18M6 6l12 12"/>',
    chevron: '<path d="M6 9l6 6 6-6"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    alert: '<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
    smile: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',
    send: '<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>',
    monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    star: '<path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>'
  };
  function icon(name, cls) {
    return '<svg class="icon ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (ICONS[name] || '') + '</svg>';
  }
  FH.icon = icon;

  /** Escape text before putting it inside HTML. */
  FH.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  /* ---------- Navigation definition ---------- */
  const NAV = [
    { key: 'home', href: 'index.html' },
    { group: 'about', items: ['about', 'history', 'mission', 'teachers'] },
    { key: 'departments', href: 'departments.html' },
    { group: 'learn', items: ['lessons', 'articles'] },
    { key: 'events', href: 'events.html' },
    { key: 'news', href: 'news.html' },
    { group: 'media', items: ['gallery', 'videos'] },
    { key: 'contact', href: 'contact.html' }
  ];
  const FILE = { about: 'about.html', history: 'history.html', mission: 'mission.html', teachers: 'teachers.html',
    lessons: 'lessons.html', articles: 'articles.html', gallery: 'gallery.html', videos: 'videos.html' };
  const page = document.body.dataset.page || '';

  function link(key, href) {
    const cur = key === page ? ' aria-current="page"' : '';
    return '<a href="' + href + '"' + cur + ' data-i18n="nav.' + key + '"></a>';
  }

  function buildNav() {
    let html = '<ul>';
    NAV.forEach(function (n) {
      if (n.key) {
        html += '<li>' + link(n.key, n.href) + '</li>';
      } else {
        const active = n.items.indexOf(page) > -1 ? ' active' : '';
        html += '<li class="has-sub' + active + '">' +
          '<button type="button" class="sub-toggle" aria-expanded="false" aria-haspopup="true">' +
          '<span data-i18n="nav.group.' + n.group + '"></span>' + icon('chevron') + '</button>' +
          '<ul class="sub">' + n.items.map(function (k) { return '<li>' + link(k, FILE[k]) + '</li>'; }).join('') + '</ul></li>';
      }
    });
    html += '<li class="nav-cta-mobile"><a class="btn btn-gold" href="register.html" data-i18n="nav.register"></a></li></ul>';
    return html;
  }

  function buildHeader() {
    return '<a class="skip-link" href="#main" data-i18n="skip"></a>' +
      '<header class="site-header"><div class="container header-inner">' +
      '<a class="brand" href="index.html"><img src="assets/logo.svg" alt="" width="46" height="46">' +
      '<span class="brand-text"><strong data-i18n="brand.name"></strong><small data-i18n="brand.sub"></small></span></a>' +
      '<nav id="primary-nav" class="nav" data-i18n-aria="nav.primary">' + buildNav() + '</nav>' +
      '<div class="header-actions">' +
      '<div class="lang-switch" role="group" data-i18n-aria="lang.label">' +
      '<button type="button" data-lang="am" lang="am">አማ</button><button type="button" data-lang="en" lang="en">EN</button></div>' +
      '<a class="btn btn-gold btn-sm nav-cta" href="register.html" data-i18n="nav.register"></a>' +
      '<button type="button" class="menu-toggle" aria-controls="primary-nav" aria-expanded="false" data-i18n-aria="nav.menu">' +
      icon('menu') + '</button></div></div></header>';
  }

  function buildFooter() {
    const c = cfg.CONTACT || {};
    const quick = ['about', 'departments', 'lessons', 'events', 'news', 'register', 'contact'];
    const files = { about: 'about.html', departments: 'departments.html', lessons: 'lessons.html', events: 'events.html',
      news: 'news.html', register: 'register.html', contact: 'contact.html' };
    return '<footer class="site-footer"><div class="container"><div class="footer-grid">' +
      '<div><div class="footer-brand"><img src="assets/logo.svg" alt="" width="52" height="52"><div>' +
      '<strong data-i18n="brand.name"></strong><span data-i18n="brand.sub"></span></div></div>' +
      '<p data-i18n="footer.about"></p><p>' + icon('lock') + ' <span data-i18n="footer.privacy"></span></p></div>' +
      '<div><h3 data-i18n="footer.links"></h3><ul>' +
      quick.map(function (k) { return '<li><a href="' + files[k] + '" data-i18n="nav.' + k + '"></a></li>'; }).join('') + '</ul></div>' +
      '<div><h3 data-i18n="footer.contact"></h3><ul class="footer-contact">' +
      '<li>' + icon('phone') + '<span data-contact="phone"></span></li>' +
      '<li>' + icon('mail') + '<span data-contact="email"></span></li>' +
      '<li>' + icon('pin') + '<span data-contact="address"></span></li></ul></div>' +
      '</div><div class="footer-bottom"><span>© <span id="yr"></span> <span data-i18n="brand.full"></span>. <span data-i18n="footer.rights"></span></span></div></div></footer>';
  }

  /** Fill contact placeholders ("To be added" when empty). */
  FH.fillContact = function (root) {
    const c = cfg.CONTACT || {};
    const tbd = i18n.t('common.tbd');
    (root || document).querySelectorAll('[data-contact]').forEach(function (el) {
      const k = el.dataset.contact;
      let v = c[k];
      if (v && typeof v === 'object') v = i18n.L(v);
      if (!v) { el.textContent = tbd; return; }
      if (k === 'phone') { el.innerHTML = '<a href="tel:' + FH.esc(String(v).replace(/[^+\d]/g, '')) + '">' + FH.esc(v) + '</a>'; }
      else if (k === 'email') { el.innerHTML = '<a href="mailto:' + FH.esc(v) + '">' + FH.esc(v) + '</a>'; }
      else if (k === 'telegram' && /^https:\/\/t\.me\//.test(v)) { el.innerHTML = '<a href="' + FH.esc(v) + '" rel="noopener" target="_blank">' + FH.esc(v) + '</a>'; }
      else { el.textContent = v; }
    });
  };

  /* ---------- Mount ---------- */
  const headerHost = document.getElementById('site-header');
  const footerHost = document.getElementById('site-footer');
  if (headerHost) headerHost.innerHTML = buildHeader();
  if (footerHost) footerHost.innerHTML = buildFooter();
  if (cfg.SHOW_PLACEHOLDER_NOTES === false) document.body.classList.add('no-ph');

  function syncLangButtons() {
    document.querySelectorAll('.lang-switch button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.lang === i18n.lang));
    });
  }
  // Elements written as <div data-icon="book"> get their SVG icon here.
  document.querySelectorAll('[data-icon]').forEach(function (el) { el.innerHTML = icon(el.dataset.icon); });

  function refresh() {
    i18n.apply();
    FH.fillContact();
    syncLangButtons();
    const yr = document.getElementById('yr');
    if (yr) yr.textContent = new Date().getFullYear();
  }
  refresh();
  document.addEventListener('fh:langchange', function () { syncLangButtons(); FH.fillContact(); });

  /* ---------- Interactions ---------- */
  document.addEventListener('click', function (e) {
    const langBtn = e.target.closest('.lang-switch button');
    if (langBtn) { i18n.setLang(langBtn.dataset.lang); return; }

    const toggle = e.target.closest('.menu-toggle');
    const nav = document.getElementById('primary-nav');
    if (toggle && nav) {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.innerHTML = icon(open ? 'close' : 'menu');
      document.body.style.overflow = open ? 'hidden' : '';
      return;
    }

    const sub = e.target.closest('.sub-toggle');
    document.querySelectorAll('.has-sub.open').forEach(function (li) {
      if (!sub || li !== sub.parentElement) { li.classList.remove('open'); li.querySelector('.sub-toggle').setAttribute('aria-expanded', 'false'); }
    });
    if (sub) {
      const li = sub.parentElement;
      const open = li.classList.toggle('open');
      sub.setAttribute('aria-expanded', String(open));
      return;
    }
    // close the mobile menu after choosing a link
    if (nav && nav.classList.contains('open') && e.target.closest('#primary-nav a')) {
      nav.classList.remove('open');
      document.body.style.overflow = '';
      const t = document.querySelector('.menu-toggle');
      if (t) { t.setAttribute('aria-expanded', 'false'); t.innerHTML = icon('menu'); }
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    document.querySelectorAll('.has-sub.open').forEach(function (li) { li.classList.remove('open'); li.querySelector('.sub-toggle').setAttribute('aria-expanded', 'false'); });
    const nav = document.getElementById('primary-nav');
    if (nav && nav.classList.contains('open')) { document.querySelector('.menu-toggle').click(); }
  });

  /* ---------- Scroll reveal ---------- */
  FH.observeReveal = function (root) {
    const els = (root || document).querySelectorAll('.reveal:not(.in)');
    if (!('IntersectionObserver' in window)) { els.forEach(function (el) { el.classList.add('in'); }); return; }
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  };
  FH.observeReveal();
})();
