/* ==========================================================
   Renders cards (events, news, lessons, …) from js/content.js
   into any element that has  data-render="name"  and optionally
   data-limit="3".  Re-renders when the language changes.
   ========================================================== */
(function () {
  const FH = window.FH;
  const i18n = FH.i18n, esc = FH.esc, icon = FH.icon;
  const C = FH.content || {};
  const L = function (o) { return i18n.L(o); };
  const t = function (k) { return i18n.t(k); };

  function fmtDate(iso) {
    if (!iso) return t('common.tba');
    const d = new Date(iso + 'T00:00:00');
    if (isNaN(d)) return iso;
    try {
      // Amharic users see the Ethiopian calendar; English users the Gregorian one.
      const loc = i18n.lang === 'am' ? 'am-ET-u-ca-ethiopic' : 'en-GB';
      return new Intl.DateTimeFormat(loc, { day: 'numeric', month: 'long', year: 'numeric' }).format(d);
    } catch (e) { return iso; }
  }
  function ph(item) { return item.ph ? '<span class="ph-note">' + esc(t('common.placeholder')) + '</span>' : ''; }
  function wrap(cls, inner) { return '<div class="grid ' + cls + '">' + inner + '</div>'; }

  const R = {
    departments: function (limit) {
      return wrap('c3', (C.departments || []).slice(0, limit).map(function (d) {
        return '<article class="card reveal"><div class="card-icon">' + icon(d.icon || 'cross') + '</div>' + ph(d) +
          '<h3>' + esc(L(d.name)) + '</h3><p>' + esc(L(d.desc)) + '</p></article>';
      }).join(''));
    },
    events: function (limit) {
      return wrap('c2', (C.events || []).slice(0, limit).map(function (e) {
        return '<article class="card reveal"><span class="date-badge">' + icon('calendar') + esc(fmtDate(e.date)) + '</span>' + ph(e) +
          '<h3>' + esc(L(e.title)) + '</h3>' +
          '<div class="meta"><span>' + icon('pin') + esc(e.place ? L(e.place) : t('common.placeTba')) + '</span></div>' +
          '<p>' + esc(L(e.text)) + '</p></article>';
      }).join(''));
    },
    news: function (limit) {
      return wrap('c3', (C.news || []).slice(0, limit).map(function (n) {
        return '<article class="card reveal"><span class="date-badge">' + icon('bell') + esc(fmtDate(n.date)) + '</span>' + ph(n) +
          '<h3>' + esc(L(n.title)) + '</h3><p>' + esc(L(n.text)) + '</p></article>';
      }).join(''));
    },
    lessons: function (limit) {
      return wrap('c3', (C.lessons || []).slice(0, limit).map(function (l) {
        return '<article class="card reveal"><div class="card-icon green">' + icon('book') + '</div>' + ph(l) +
          '<h3>' + esc(L(l.title)) + '</h3>' +
          '<div class="meta"><span>' + icon('file') + esc(t('lessons.scripture')) + ': ' + esc(l.scripture ? L(l.scripture) : t('common.tbd')) + '</span></div>' +
          '<p>' + esc(L(l.text)) + '</p></article>';
      }).join(''));
    },
    articles: function (limit) {
      return wrap('c3', (C.articles || []).slice(0, limit).map(function (a) {
        return '<article class="card reveal"><div class="card-icon">' + icon('file') + '</div>' + ph(a) +
          '<h3>' + esc(L(a.title)) + '</h3>' +
          '<div class="meta"><span>' + icon('user') + esc(t('articles.by')) + ': ' + esc(a.author ? L(a.author) : t('common.authorTba')) + '</span>' +
          '<span>' + icon('calendar') + esc(fmtDate(a.date)) + '</span></div>' +
          '<p>' + esc(L(a.text)) + '</p></article>';
      }).join(''));
    },
    teachers: function (limit) {
      return wrap('c4', (C.teachers || []).slice(0, limit).map(function (p) {
        return '<article class="card person reveal"><div class="avatar">' + icon('user') + '</div>' + ph(p) +
          '<h3>' + esc(p.name ? L(p.name) : t('common.nameTba')) + '</h3><p>' + esc(p.role ? L(p.role) : t('common.roleTba')) + '</p></article>';
      }).join(''));
    },
    gallery: function (limit) {
      return wrap('c3', (C.gallery || []).slice(0, limit).map(function (g) {
        const alt = L(g.alt);
        const inner = g.src ? '<img src="' + esc(g.src) + '" alt="' + esc(alt) + '" loading="lazy" decoding="async">' : icon('image');
        return '<figure class="tile-wrap reveal"><div class="tile" role="img" aria-label="' + esc(alt) + '">' + inner + '</div></figure>';
      }).join(''));
    },
    videos: function (limit) {
      return wrap('c3', (C.videos || []).slice(0, limit).map(function (v) {
        const title = L(v.title);
        const ok = v.youtubeId && /^[\w-]{11}$/.test(v.youtubeId);
        const inner = ok
          ? '<iframe src="https://www.youtube-nocookie.com/embed/' + esc(v.youtubeId) + '" title="' + esc(title) + '" loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>'
          : icon('play');
        return '<figure class="tile-wrap reveal"><div class="tile">' + inner + '</div><figcaption style="padding:.6rem .2rem;font-weight:600;color:var(--navy)">' + esc(title) + '</figcaption></figure>';
      }).join(''));
    }
  };

  function renderAll() {
    document.querySelectorAll('[data-render]').forEach(function (el) {
      const fn = R[el.dataset.render];
      if (!fn) return;
      const limit = parseInt(el.dataset.limit, 10) || Infinity;
      el.innerHTML = fn(limit);
    });
    // Make cards visible immediately on re-render, observe on first render.
    FH.observeReveal(document);
  }

  renderAll();
  document.addEventListener('fh:langchange', renderAll);
})();
