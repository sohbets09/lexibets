/* =========================================================
   app.js — Dil Platformasy v5.1
   ✅ Registry tabanlı (dinamik dil desteği)
   ✅ Dil bazlı istatistikler
   ✅ Tüm dillerden quick quiz
   ✅ Vocabulary (Flashcards / Matching / Quiz) hatasız
   ========================================================= */
(function () {
  'use strict';

  /* ============================================================
     1) SABİTLER
     ============================================================ */
  var LEVELS = ['a1', 'a2', 'b1', 'b2', 'c1', 'c2'];
  var LEVEL_NAMES = {
    a1: 'Beginner', a2: 'Elementary',
    b1: 'Intermediate', b2: 'Upper-Int.',
    c1: 'Advanced', c2: 'Proficiency'
  };

  function getLanguages() {
    return (window.LanguageRegistry && LanguageRegistry.enabled()) || [];
  }

  function getLanguageCodes() {
    return getLanguages().map(function (l) { return l.code; });
  }

  /* ============================================================
     2) STORAGE
     ============================================================ */
  var store = {
    get: function (k, d) {
      try { var v = localStorage.getItem(k); return v == null ? d : v; }
      catch (e) { return d; }
    },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { } },
    json: function (k, d) {
      try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); }
      catch (e) { return d; }
    },
    setJson: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
  };

  /* ============================================================
     3) STATE — DİL BAZLI
     ============================================================ */
  var DEFAULT_STATE = {
    mistakes: [],
    history: [],
    stats: {
      byLevel: {},
      totalQuizzes: 0,
      totalCorrect: 0,
      totalWrong: 0,
      streak: 0
    },
    todayCount: 0,
    lastDay: null,
    lastStudy: null
  };

  var State = Object.assign({}, DEFAULT_STATE, store.json('dp.state', {}));
  State.stats = Object.assign({}, DEFAULT_STATE.stats, State.stats || {});

  function saveState() { store.setJson('dp.state', State); }

  /* ============================================================
     3.1) MIGRATION — Eski düz yapıyı dil bazlıya çevir
     ============================================================ */
  (function migrateStats() {
    var byLevel = State.stats && State.stats.byLevel;
    if (!byLevel) {
      State.stats.byLevel = {};
      saveState();
      return;
    }

    var keys = Object.keys(byLevel);
    var hasOld = keys.some(function (k) { return LEVELS.indexOf(k) !== -1; });
    var hasNew = keys.some(function (k) { return LEVELS.indexOf(k) === -1; });

    if (hasOld && !hasNew) {
      var english = {};
      keys.forEach(function (k) {
        if (LEVELS.indexOf(k) !== -1) {
          english[k] = byLevel[k];
          delete byLevel[k];
        }
      });
      byLevel.english = english;
      State.stats.byLevel = byLevel;
      saveState();
    }
  })();

  /* ============================================================
     3.2) TARİH
     ============================================================ */
  function todayStr() {
    var d = new Date();
    return d.getFullYear() + '-' +
      String(d.getMonth() + 1).padStart(2, '0') + '-' +
      String(d.getDate()).padStart(2, '0');
  }

  (function () {
    var t = todayStr();
    if (State.lastDay !== t) {
      State.todayCount = 0;
      State.lastDay = t;
      saveState();
    }
  })();

  /* ============================================================
     3.3) DİL BAZLI YARDIMCILAR
     ============================================================ */
  function getLangStats(langCode) {
    State.stats.byLevel = State.stats.byLevel || {};
    State.stats.byLevel[langCode] = State.stats.byLevel[langCode] || {};
    return State.stats.byLevel[langCode];
  }

  function langAvg(langCode) {
    var byLevel = getLangStats(langCode);
    var levels = Object.keys(byLevel);
    if (!levels.length) return 0;
    var total = 0;
    levels.forEach(function (lv) { total += (byLevel[lv].best || 0); });
    return Math.round(total / levels.length);
  }

  function langQuizCount(langCode) {
    return (State.history || []).filter(function (h) { return h.lang === langCode; }).length;
  }

  function langHistory(langCode) {
    return (State.history || []).filter(function (h) { return h.lang === langCode; });
  }

  /* ============================================================
     4) AYARLAR
     ============================================================ */
  var lang = store.get('dp.lang', 'tm');
  var theme = store.get('dp.theme', 'dark');
  var accent = store.get('dp.accent', 'violet');

  document.documentElement.setAttribute('lang', lang);
  document.documentElement.setAttribute('data-theme', theme);
  document.documentElement.setAttribute('data-accent', accent);

  /* ============================================================
     5) ÇEVİRİ
     ============================================================ */
  function t(key) {
    var dict = (window.UI_LANG && window.UI_LANG[lang]) || {};
    var fb = (window.UI_LANG && window.UI_LANG.en) || {};
    if (dict[key] != null) return dict[key];
    if (fb[key] != null) return fb[key];
    return key;
  }

  /* ============================================================
     6) YARDIMCILAR
     ============================================================ */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      }[c];
    });
  }

  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function shuffleOptions(options, answerIdx) {
    var indexed = options.map(function (opt, idx) {
      return { opt: opt, isAnswer: idx === answerIdx };
    });
    var shuffled = shuffle(indexed);
    var newAnswer = 0;
    var newOptions = shuffled.map(function (item, idx) {
      if (item.isAnswer) newAnswer = idx;
      return item.opt;
    });
    return { options: newOptions, answer: newAnswer };
  }

  function pct(a, b) { return b ? Math.round((a / b) * 100) : 0; }

  function h(html) {
    var tpl = document.createElement('template');
    tpl.innerHTML = html.trim();
    return tpl.content.firstElementChild;
  }

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function langSpeech(code) {
    var l = window.LanguageRegistry && LanguageRegistry.get(code);
    return (l && l.speechLang) || 'en-US';
  }

  function langInfo(code) {
    var l = window.LanguageRegistry && LanguageRegistry.get(code);
    if (!l) {
      var all = getLanguages();
      return all[0] || { code: 'english', name: 'English', nameNative: 'English', flag: '🇬🇧', speechLang: 'en-US', alphabet: [], vocabulary: [] };
    }
    return l;
  }

  /* ============================================================
     7) SPEECH
     ============================================================ */
  function speak(text, opts) {
    if (!('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(String(text));
      u.lang = (opts && opts.lang) || 'en-US';
      u.rate = (opts && opts.rate) || 0.85;
      u.pitch = (opts && opts.pitch) || 1;
      window.speechSynthesis.speak(u);
    } catch (e) { }
  }

  function stopSpeech() {
    try { window.speechSynthesis.cancel(); } catch (e) { }
  }

  /* ============================================================
     8) TOAST
     ============================================================ */
  var toastTimer = null;
  function toast(msg, type) {
    var root = document.getElementById('toast-root');
    if (!root) return;
    root.innerHTML = '';
    var el = document.createElement('div');
    el.className = 'toast toast-' + (type || 'info');
    el.textContent = msg;
    root.appendChild(el);
    requestAnimationFrame(function () { el.classList.add('in'); });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove('in');
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 350);
    }, 2200);
  }

  /* ============================================================
     9) MODAL
     ============================================================ */
  function modal(opts) {
    return new Promise(function (resolve) {
      var root = document.getElementById('modal-root');
      if (!root) { resolve(false); return; }
      root.innerHTML = '';

      var box = document.createElement('div');
      box.className = 'modal-dialog';
      box.innerHTML =
        '<h3 class="modal-title">' + esc(opts.title || '') + '</h3>' +
        (opts.text ? '<p class="modal-text">' + esc(opts.text) + '</p>' : '') +
        '<div class="modal-actions">' +
        '<button class="btn btn-ghost" data-act="cancel" type="button">' + esc(opts.cancelText || 'Cancel') + '</button>' +
        '<button class="btn ' + (opts.danger ? 'btn-danger' : 'btn-primary') + '" data-act="confirm" type="button">' + esc(opts.confirmText || 'OK') + '</button>' +
        '</div>';
      root.appendChild(box);

      function close(v) { root.innerHTML = ''; resolve(v); }

      $('[data-act="cancel"]', box).onclick = function () { close(false); };
      $('[data-act="confirm"]', box).onclick = function () { close(true); };
      root.onclick = function (e) { if (e.target === root) close(false); };
    });
  }

  /* ============================================================
     10) CONFETTI
     ============================================================ */
  function confetti(n) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var colors = ['#6366f1', '#ec4899', '#06b6d4', '#f59e0b', '#10b981'];
    for (var i = 0; i < (n || 30); i++) {
      var c = document.createElement('div');
      c.className = 'confetti-piece';
      c.style.left = (Math.random() * 100) + 'vw';
      c.style.background = colors[Math.floor(Math.random() * colors.length)];
      c.style.width = (6 + Math.random() * 8) + 'px';
      c.style.height = c.style.width;
      c.style.animationDelay = (Math.random() * 0.4) + 's';
      document.body.appendChild(c);
      (function (el) {
        setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 3500);
      })(c);
    }
  }

  /* ============================================================
     11) HEADER
     ============================================================ */
  function themeIcon() {
    return theme === 'dark'
      ? '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
      : '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
  }

  function renderHeader() {
    var header = document.createElement('header');
    header.className = 'app-header';
    header.innerHTML =
      '<div class="header-inner">' +
      '<a class="brand" href="#/home">' +
      '<span class="brand-logo">🌐</span>' +
      '<span class="brand-title">' + esc(t('brand.title')) + '</span>' +
      '</a>' +
      '<button class="theme-btn" data-theme-btn type="button" aria-label="Theme"></button>' +
      '</div>';

    var btn = $('[data-theme-btn]', header);
    btn.innerHTML = themeIcon();
    btn.addEventListener('click', function () {
      theme = theme === 'dark' ? 'light' : 'dark';
      store.set('dp.theme', theme);
      document.documentElement.setAttribute('data-theme', theme);
      btn.innerHTML = themeIcon();
      toast(theme === 'dark' ? t('toast.themeDark') : t('toast.themeLight'));
    });
    return header;
  }

  /* ============================================================
     12) NAV
     ============================================================ */
  function renderNav(active) {
    var learnLbl = { tm: 'Öwren', en: 'Learn', ru: 'Учить', tr: 'Öğren' };
    var items = [
      { route: 'home', icon: '🏠', label: t('nav.home') },
      { route: 'learn', icon: '📚', label: learnLbl[lang] || 'Learn' },
      { route: 'cards', icon: '🎴', label: t('nav.flashcards') },
      { route: 'stats', icon: '📊', label: t('nav.dashboard') },
      { route: 'settings', icon: '⚙️', label: t('nav.settings') }
    ];

    var nav = document.createElement('nav');
    nav.className = 'app-nav';
    items.forEach(function (it) {
      var a = document.createElement('a');
      a.className = 'nav-item' + (active === it.route ? ' is-active' : '');
      a.href = '#/' + it.route;
      a.innerHTML =
        '<span class="nav-icon">' + it.icon + '</span>' +
        '<span class="nav-label">' + esc(it.label) + '</span>';
      nav.appendChild(a);
    });
    return nav;
  }

  /* ============================================================
     13) HOME
     ============================================================ */
  function renderHome() {
    var s = State.stats || {};
    var streak = s.streak || 0;
    var todayCount = State.todayCount || 0;
    var mCount = (State.mistakes || []).length;

    var html =
      '<section class="page page-home-v2">' +

      '<div class="hero-card">' +
      '<div class="hero-card-bg"></div>' +
      '<div class="hero-card-content">' +
      '<div class="hero-card-badge">✨ ' + esc(t('brand.subtitle')) + '</div>' +
      '<h1 class="hero-card-title">' + esc(t('home.hero.title')) + '</h1>' +
      '<p class="hero-card-sub">' + esc(t('home.hero.subtitle')) + '</p>' +
      '<button class="hero-card-btn" data-act="start" type="button">' +
      '🚀 ' + esc(t('common.start') || 'Başla') +
      '</button>' +
      '</div>' +
      '</div>' +

      '<div class="mini-stats">' +
      '<div class="mini-stat">' +
      '<span class="mini-stat-icon">🔥</span>' +
      '<div><b>' + streak + '</b><span>' + esc(t('home.status.streak')) + '</span></div>' +
      '</div>' +
      '<div class="mini-stat">' +
      '<span class="mini-stat-icon">🎯</span>' +
      '<div><b>' + todayCount + '/' + (State.goal || 10) + '</b><span>' + esc(t('home.status.goal')) + '</span></div>' +
      '</div>' +
      '<div class="mini-stat">' +
      '<span class="mini-stat-icon">📖</span>' +
      '<div><b>' + mCount + '</b><span>' + esc(t('home.status.mistakes')) + '</span></div>' +
      '</div>' +
      '</div>' +

      '<div class="section-line">' +
      '<h2 class="section-line-title">' + esc(t('home.langs.title')) + '</h2>' +
      '</div>' +

      '<div class="lang-scroll">';

    getLanguages().forEach(function (l) {
      var avg = langAvg(l.code);
      var quizzes = langQuizCount(l.code);
      var hasProgress = quizzes > 0;

      html +=
        '<button class="lang-tile" data-lang="' + l.code + '" type="button">' +
        '<span class="lang-tile-flag">' + l.flag + '</span>' +
        '<span class="lang-tile-name">' + l.name + '</span>' +
        '<span class="lang-tile-sub">' + (l.nameNative || l.name) + '</span>' +
        (hasProgress
          ? '<div class="lang-tile-progress">' +
          '<div class="lang-tile-bar"><div style="width:' + avg + '%"></div></div>' +
          '<span>' + avg + '% · ' + quizzes + ' quiz</span>' +
          '</div>'
          : '<div class="lang-tile-empty">' + esc(t('common.start') || 'Başla') + ' →</div>'
        ) +
        '</button>';
    });

    html +=
      '</div>' +

      '<div class="section-line">' +
      '<h2 class="section-line-title">⚡ ' + esc(t('home.action.quickQuiz.title')) + '</h2>' +
      '</div>' +

      '<div class="quick-actions">' +
      '<button class="qa-btn qa-primary" data-act="quick" type="button">' +
      '<span class="qa-icon">⚡</span>' +
      '<div class="qa-text"><b>' + esc(t('home.action.quickQuiz.title')) + '</b><small>' + esc(t('home.action.quickQuiz.desc')) + '</small></div>' +
      '</button>' +
      '<button class="qa-btn" data-go="#/cards" type="button">' +
      '<span class="qa-icon">🎴</span>' +
      '<div class="qa-text"><b>' + esc(t('home.action.flashcards.title')) + '</b><small>' + esc(t('home.action.flashcards.desc')) + '</small></div>' +
      '</button>' +
      '<button class="qa-btn" data-go="#/mistakes" type="button">' +
      '<span class="qa-icon">📓</span>' +
      '<div class="qa-text"><b>' + esc(t('home.action.mistakes.title')) + '</b><small>' + esc(t('home.action.mistakes.desc')) + '</small></div>' +
      '</button>' +
      '</div>' +

      '</section>';

    var el = document.createElement('div');
    el.innerHTML = html;
    var page = el.firstElementChild;

    $$('[data-lang]', page).forEach(function (b) {
      b.addEventListener('click', function () {
        location.hash = '#/learn/' + b.getAttribute('data-lang');
      });
    });

    $$('[data-go]', page).forEach(function (b) {
      b.addEventListener('click', function () {
        location.hash = b.getAttribute('data-go');
      });
    });

    var startBtn = $('[data-act="start"]', page);
    if (startBtn) {
      startBtn.addEventListener('click', function () {
        var langs = getLanguages();
        if (langs.length) location.hash = '#/learn/' + langs[0].code;
      });
    }

    var qb = $('[data-act="quick"]', page);
    if (qb) qb.addEventListener('click', startQuick);

    return page;
  }

  /* ============================================================
     14) LEARN
     ============================================================ */
  function renderLearn(langCode) {
    var validCodes = getLanguageCodes();
    var lc = langCode;
    if (validCodes.indexOf(lc) === -1) lc = validCodes[0] || 'english';

    var byLevel = getLangStats(lc);
    var info = langInfo(lc);

    var hasAlphabet = info.alphabet && info.alphabet.length > 0;

    var html =
      '<section class="page">' +
      '<div class="page-head">' +
      '<button class="btn-back" data-back type="button">←</button>' +
      '<div class="page-head-text">' +
      '<h1 class="page-title">' + info.flag + ' ' + info.name + '</h1>' +
      '<p class="page-sub">' + esc(t('levels.subtitle')) + '</p>' +
      '</div>' +
      '</div>';

    if (hasAlphabet) {
      html +=
        '<button class="feature-link" data-go="#/alphabet/' + lc + '" type="button">' +
        '<div class="feature-link-icon">🔤</div>' +
        '<div class="feature-link-text">' +
        '<b>' + esc(t('home.action.alphabet.title') || 'Alphabet') + '</b>' +
        '<small>' + esc(t('home.action.alphabet.desc') || 'Learn letters') + '</small>' +
        '</div>' +
        '<span class="feature-link-arrow">→</span>' +
        '</button>';
    }

    html +=
      '<button class="feature-link" data-go="#/grammar/' + lc + '" type="button">' +
      '<div class="feature-link-icon">📖</div>' +
      '<div class="feature-link-text">' +
      '<b>' + esc(t('grammar.learn')) + '</b>' +
      '<small>' + esc(t('grammar.learnDesc')) + '</small>' +
      '</div>' +
      '<span class="feature-link-arrow">→</span>' +
      '</button>' +

      '<button class="feature-link" data-go="#/phrases/' + lc + '" type="button">' +
      '<div class="feature-link-icon">💬</div>' +
      '<div class="feature-link-text">' +
      '<b>' + esc(t('phrases.learn')) + '</b>' +
      '<small>' + esc(t('phrases.learnDesc')) + '</small>' +
      '</div>' +
      '<span class="feature-link-arrow">→</span>' +
      '</button>' +

      '<button class="feature-link" data-go="#/dialogues/' + lc + '" type="button">' +
      '<div class="feature-link-icon">🗣️</div>' +
      '<div class="feature-link-text">' +
      '<b>' + esc(t('dialogues.learn')) + '</b>' +
      '<small>' + esc(t('dialogues.learnDesc')) + '</small>' +
      '</div>' +
      '<span class="feature-link-arrow">→</span>' +
      '</button>' +

      '<button class="feature-link" data-go="#/sentences/' + lc + '" type="button">' +
      '<div class="feature-link-icon">📝</div>' +
      '<div class="feature-link-text">' +
      '<b>' + esc(t('sentences.learn')) + '</b>' +
      '<small>' + esc(t('sentences.learnDesc')) + '</small>' +
      '</div>' +
      '<span class="feature-link-arrow">→</span>' +
      '</button>' +

      '<button class="feature-link" data-go="#/blanks/' + lc + '" type="button">' +
      '<div class="feature-link-icon">📝</div>' +
      '<div class="feature-link-text">' +
      '<b>' + esc(t('blanks.learn')) + '</b>' +
      '<small>' + esc(t('blanks.learnDesc')) + '</small>' +
      '</div>' +
      '<span class="feature-link-arrow">→</span>' +
      '</button>' +

      '<button class="feature-link" data-go="#/listening/' + lc + '" type="button">' +
      '<div class="feature-link-icon">🎧</div>' +
      '<div class="feature-link-text">' +
      '<b>' + esc(t('listening.learn')) + '</b>' +
      '<small>' + esc(t('listening.learnDesc')) + '</small>' +
      '</div>' +
      '<span class="feature-link-arrow">→</span>' +
      '</button>' +

      '<button class="feature-link" data-go="#/vocab/' + lc + '" type="button">' +
      '<div class="feature-link-icon">📚</div>' +
      '<div class="feature-link-text">' +
      '<b>' + esc(t('vocab.learn')) + '</b>' +
      '<small>' + esc(t('vocab.learnDesc')) + '</small>' +
      '</div>' +
      '<span class="feature-link-arrow">→</span>' +
      '</button>';

    html += '<div class="level-list">';

    LEVELS.forEach(function (lv) {
      var s = byLevel[lv] || { best: 0 };
      var p = s.best || 0;
      var stars = p >= 90 ? '⭐⭐⭐' : p >= 70 ? '⭐⭐' : p >= 50 ? '⭐' : '';

      html +=
        '<button class="level-row" data-level="' + lv + '" type="button">' +
        '<div class="level-row-left">' +
        '<div class="level-row-code">' + lv.toUpperCase() + '</div>' +
        '<div class="level-row-info">' +
        '<b>' + LEVEL_NAMES[lv] + '</b>' +
        '<small>' + esc(t('levels.desc.' + lv)) + '</small>' +
        '</div>' +
        '</div>' +
        '<div class="level-row-right">' +
        '<div class="level-row-pct">' + (p ? p + '%' : '—') + '</div>' +
        (stars ? '<div class="level-row-stars">' + stars + '</div>' : '') +
        '</div>' +
        '</button>';
    });

    html += '</div></section>';

    var el = document.createElement('div');
    el.innerHTML = html;
    var page = el.firstElementChild;

    $('[data-back]', page).addEventListener('click', function () { location.hash = '#/home'; });

    $$('[data-go]', page).forEach(function (b) {
      b.addEventListener('click', function () {
        location.hash = b.getAttribute('data-go');
      });
    });

    $$('[data-level]', page).forEach(function (b) {
      b.addEventListener('click', function () {
        location.hash = '#/quiz/' + b.getAttribute('data-level') + '/' + lc;
      });
    });

    return page;
  }

  /* ============================================================
     15) ALPHABET
     ============================================================ */
  function renderAlphabet(langCode) {
    var validCodes = getLanguageCodes();
    var lc = langCode;
    if (validCodes.indexOf(lc) === -1) lc = validCodes[0] || 'english';

    var langCfg = langInfo(lc);
    var letters = (langCfg && langCfg.alphabet) || [];
    var speechLang = langSpeech(lc);
    var container = document.createElement('section');
    container.className = 'page';

    if (!letters.length) {
      container.innerHTML =
        '<div class="empty-state">' +
        '<div class="empty-emoji">😕</div>' +
        '<p>Alphabet not available for ' + esc(langCfg.name) + '</p>' +
        '<a class="btn btn-primary" href="#/learn/' + lc + '">' + esc(t('common.back') || 'Back') + '</a>' +
        '</div>';
      return container;
    }

    var html =
      '<div class="page-head">' +
      '<button class="btn-back" data-back type="button">←</button>' +
      '<div class="page-head-text">' +
      '<h1 class="page-title">🔤 ' + langCfg.flag + ' ' + langCfg.name + '</h1>' +
      '<p class="page-sub">' + letters.length + ' ' + esc(t('alphabet.letter') || 'letters') + '</p>' +
      '</div>' +
      '</div>' +
      '<div class="alphabet-grid">';

    letters.forEach(function (l, i) {
      html +=
        '<button class="alpha-tile" data-idx="' + i + '" type="button">' +
        '<span class="alpha-big">' + esc(l.letter) + '</span>' +
        '<span class="alpha-small">' + esc(l.lower) + '</span>' +
        '</button>';
    });

    html += '</div>' +
      '<div class="alpha-detail" hidden>' +
      '<div class="alpha-detail-inner">' +
      '<button class="alpha-close" type="button">✕</button>' +
      '<div class="alpha-hero">' +
      '<div class="alpha-pair">' +
      '<span class="alpha-big-letter"></span>' +
      '<span class="alpha-small-letter"></span>' +
      '</div>' +
      '<div class="alpha-ipa"></div>' +
      '<button class="alpha-play" type="button">🔊</button>' +
      '</div>' +
      '<div class="alpha-example">' +
      '<span class="alpha-emoji"></span>' +
      '<div class="alpha-words">' +
      '<b class="alpha-word"></b>' +
      '<span class="alpha-tm"></span>' +
      '</div>' +
      '</div>' +
      '<div class="alpha-nav">' +
      '<button class="alpha-prev" type="button">←</button>' +
      '<span class="alpha-counter"></span>' +
      '<button class="alpha-next" type="button">→</button>' +
      '</div>' +
      '</div>' +
      '</div>';

    container.innerHTML = html;

    $('[data-back]', container).addEventListener('click', function () {
      location.hash = '#/learn/' + lc;
    });

    var detail = $('.alpha-detail', container);
    var bigL = $('.alpha-big-letter', detail);
    var smallL = $('.alpha-small-letter', detail);
    var ipa = $('.alpha-ipa', detail);
    var emojiEl = $('.alpha-emoji', detail);
    var wordEl = $('.alpha-word', detail);
    var tmEl = $('.alpha-tm', detail);
    var counter = $('.alpha-counter', detail);
    var prevBtn = $('.alpha-prev', detail);
    var nextBtn = $('.alpha-next', detail);
    var playBtn = $('.alpha-play', detail);

    var idx = 0;

    function paint(i) {
      idx = Math.max(0, Math.min(letters.length - 1, i));
      var l = letters[idx];
      bigL.textContent = l.letter;
      smallL.textContent = l.lower || l.letter;
      ipa.textContent = l.ipa || '';
      emojiEl.textContent = l.emoji || '';
      wordEl.textContent = l.word || '';
      tmEl.textContent = l.wordTm || '';
      counter.textContent = (idx + 1) + ' / ' + letters.length;
      prevBtn.disabled = idx === 0;
      nextBtn.disabled = idx === letters.length - 1;
    }

    function open(i) {
      paint(i);
      detail.hidden = false;
      setTimeout(function () {
        speak(letters[i].letter + '. ' + (letters[i].word || ''), { lang: speechLang });
      }, 200);
    }

    function close() { detail.hidden = true; }

    $$('.alpha-tile', container).forEach(function (b) {
      b.addEventListener('click', function () {
        open(parseInt(b.getAttribute('data-idx'), 10));
      });
    });

    $('.alpha-close', detail).addEventListener('click', close);
    playBtn.addEventListener('click', function () {
      if (letters[idx].word) speak(letters[idx].word, { lang: speechLang });
    });
    prevBtn.addEventListener('click', function () {
      if (idx > 0) { paint(idx - 1); speak(letters[idx].letter, { lang: speechLang }); }
    });
    nextBtn.addEventListener('click', function () {
      if (idx < letters.length - 1) { paint(idx + 1); speak(letters[idx].letter, { lang: speechLang }); }
    });

    return container;
  }

  /* ============================================================
     16) QUIZ
     ============================================================ */
  function renderQuiz(level, langCode) {
    var validCodes = getLanguageCodes();
    var lc = langCode;
    if (validCodes.indexOf(lc) === -1) lc = validCodes[0] || 'english';

    var container = document.createElement('section');
    container.className = 'page';

    if (!window.QuizData || !window.QuizData.load) {
      container.innerHTML = '<div class="empty-state"><div class="empty-emoji">😕</div><p>QuizData yüklenemedi.</p><a class="btn btn-primary" href="#/home">Geri</a></div>';
      return container;
    }

    container.innerHTML = '<div class="quiz-loading"><div class="spinner"></div><p>' + esc(t('quiz.loading')) + '</p></div>';

    QuizData.load(lc, level).then(function (data) {
      if (!data || !data.questions || !data.questions.length) throw new Error('empty');
      var questions = shuffle(data.questions).slice(0, 15);
      startQuiz(container, questions, level, lc);
    }).catch(function (err) {
      console.error(err);
      container.innerHTML =
        '<div class="quiz-error">' +
        '<span class="error-emoji">😕</span>' +
        '<h2>' + esc(t('quiz.loadError')) + '</h2>' +
        '<a class="btn btn-primary" href="#/learn/' + lc + '">' + esc(t('common.back')) + '</a>' +
        '</div>';
    });

    return container;
  }

  function startQuiz(container, questions, level, langCode) {
    var lc = langCode || 'english';
    var langCfg = langInfo(lc);
    var letters = (langCfg && langCfg.alphabet) || [];
    var speechLang = langSpeech(lc);

    var idx = 0;
    var correct = 0;
    var answered = false;
    var wrongList = [];
    var total = questions.length;
    var currentShuffled = null;

    function paint() {
      var q = questions[idx];
      currentShuffled = shuffleOptions(q.options, q.answer);
      container.innerHTML = '';

      var hasAlpha = letters.length > 0;

      var wrap = h(
        '<div class="quiz-shell">' +
        '<div class="quiz-bar">' +
        '<button class="quiz-x" data-exit type="button">✕</button>' +
        '<div class="quiz-meta">' +
        '<span class="quiz-tag">' + level.toUpperCase() + '</span>' +
        '<span class="quiz-count">' + (idx + 1) + ' / ' + total + '</span>' +
        '</div>' +
        (hasAlpha
          ? '<button class="quiz-alpha-btn" data-alpha-open type="button" title="Alphabet">🔤</button>'
          : '<span style="width:40px"></span>') +
        '</div>' +

        '<div class="quiz-bar-progress"><div class="quiz-bar-fill" style="width:' + ((idx / total) * 100) + '%"></div></div>' +

        '<div class="quiz-body">' +
        '<h2 class="quiz-q">' + esc(q.q) + '</h2>' +
        '<div class="quiz-answers">' +
        currentShuffled.options.map(function (o, k) {
          return '<button class="answer" data-idx="' + k + '" type="button">' +
            '<span class="answer-key">' + String.fromCharCode(65 + k) + '</span>' +
            '<span class="answer-val">' + esc(o) + '</span>' +
            '</button>';
        }).join('') +
        '</div>' +
        '<div class="quiz-fb" hidden></div>' +
        '</div>' +

        '<div class="quiz-foot">' +
        '<button class="quiz-next" data-next type="button" disabled>' +
        (idx === total - 1 ? esc(t('quiz.finish')) : esc(t('quiz.next'))) +
        '</button>' +
        '</div>' +
        '</div>'
      );

      container.appendChild(wrap);
      answered = false;

      wrap.querySelector('[data-exit]').addEventListener('click', function () {
        modal({
          title: t('quiz.exit') || 'Exit?',
          confirmText: 'OK',
          cancelText: t('modal.cancel') || 'Cancel',
          danger: true
        }).then(function (ok) {
          if (ok) location.hash = '#/learn/' + lc;
        });
      });

      wrap.querySelectorAll('.answer').forEach(function (b) {
        b.addEventListener('click', function () {
          pick(parseInt(b.getAttribute('data-idx'), 10));
        });
      });

      wrap.querySelector('[data-next]').addEventListener('click', next);

      var alphaBtn = wrap.querySelector('[data-alpha-open]');
      if (alphaBtn) {
        alphaBtn.addEventListener('click', function () {
          openAlphaModal(letters, speechLang);
        });
      }
    }



    function pick(k) {
      if (answered) return;
      answered = true;

      var q = questions[idx];
      var ansIdx = currentShuffled.answer;
      var opts = currentShuffled.options;
      var ok = k === ansIdx;
      if (ok) correct++;
      else wrongList.push({
        id: lc + '::' + level + '::' + q.q,
        lang: lc,
        level: level, q: q.q,
        options: opts.slice(),
        answer: ansIdx, chosen: k
      });

      $$('.answer', container).forEach(function (b, i) {
        b.disabled = true;
        if (i === ansIdx) b.classList.add('ok');
        else if (i === k) b.classList.add('bad');
      });

      var fb = $('.quiz-fb', container);
      fb.hidden = false;
      fb.className = 'quiz-fb ' + (ok ? 'ok' : 'bad');
      fb.textContent = ok ? '✅ ' + t('quiz.correct') : '❌ ' + t('quiz.wrong');

      $('[data-next]', container).disabled = false;
    }

    function next() {
      if (idx < total - 1) { idx++; paint(); }
      else finish();
    }

    function finish() {
      var p = pct(correct, total);
      updateAfterQuiz(level, correct, total, wrongList, lc);
      showResult(container, correct, total, p, lc, level);
    }

    paint();
  }

  function openAlphaModal(letters, speechLang) {
    if (!letters.length) {
      toast('Alphabet not loaded', 'error');
      return;
    }

    var root = document.getElementById('modal-root');
    root.innerHTML = '';

    var html =
      '<div class="alpha-modal">' +
      '<div class="alpha-modal-head">' +
      '<h3>🔤 Alphabet</h3>' +
      '<button class="alpha-modal-close" type="button">✕</button>' +
      '</div>' +
      '<p class="alpha-modal-hint">Tap any letter to hear it</p>' +
      '<div class="alpha-modal-grid">' +
      letters.map(function (l, i) {
        return '<button class="alpha-modal-tile" data-i="' + i + '" type="button">' +
          '<span class="amt-big">' + esc(l.letter) + '</span>' +
          '<span class="amt-word">' + esc(l.word || '') + '</span>' +
          '</button>';
      }).join('') +
      '</div>' +
      '</div>';

    var el = h(html);
    root.appendChild(el);

    function close() { root.innerHTML = ''; }

    $('.alpha-modal-close', el).addEventListener('click', close);
    root.onclick = function (e) { if (e.target === root) close(); };

    $$('.alpha-modal-tile', el).forEach(function (b) {
      b.addEventListener('click', function () {
        var i = parseInt(b.getAttribute('data-i'), 10);
        var L = letters[i];
        if (!L) return;
        speak(L.letter + '. ' + (L.word || ''), { lang: speechLang });
        b.classList.add('playing');
        setTimeout(function () { b.classList.remove('playing'); }, 500);
      });
    });
  }

  /* ============================================================
     17) QUIZ SONRASI
     ============================================================ */
  function updateAfterQuiz(level, correct, total, wrongList, langCode) {
    var lc = langCode || 'english';
    var stats = State.stats;
    var byLevel = getLangStats(lc);
    var prev = byLevel[level] || { best: 0, attempts: 0, correct: 0, total: 0 };
    var p = pct(correct, total);

    byLevel[level] = {
      best: Math.max(prev.best || 0, p),
      attempts: (prev.attempts || 0) + 1,
      correct: (prev.correct || 0) + correct,
      total: (prev.total || 0) + total
    };
    State.stats.byLevel[lc] = byLevel;

    stats.totalQuizzes = (stats.totalQuizzes || 0) + 1;
    stats.totalCorrect = (stats.totalCorrect || 0) + correct;
    stats.totalWrong = (stats.totalWrong || 0) + (total - correct);

    var tStr = todayStr();
    if (State.lastStudy !== tStr) {
      var y = new Date();
      y.setDate(y.getDate() - 1);
      var yStr = y.getFullYear() + '-' + String(y.getMonth() + 1).padStart(2, '0') + '-' + String(y.getDate()).padStart(2, '0');
      stats.streak = (State.lastStudy === yStr) ? (stats.streak || 0) + 1 : 1;
      State.lastStudy = tStr;
    }

    State.todayCount = (State.todayCount || 0) + 1;

    if (wrongList.length) {
      var existing = State.mistakes || [];
      var seen = {};
      existing.forEach(function (m) { seen[m.id] = true; });
      wrongList.forEach(function (m) {
        if (!seen[m.id]) { existing.push(m); seen[m.id] = true; }
      });
      State.mistakes = existing;
    }

    State.history = State.history || [];
    State.history.unshift({
      date: new Date().toISOString(),
      lang: lc,
      level: level,
      correct: correct,
      total: total,
      pct: p
    });
    State.history = State.history.slice(0, 20);

    State.stats = stats;
    saveState();

    if (State.todayCount === (State.goal || 10)) {
      toast('🎯 ' + t('toast.goalReached'), 'success');
      confetti(50);
    }
  }

  function showResult(container, correct, total, p, langCode, level) {
    var emoji = '💪';
    if (p === 100) emoji = '🏆';
    else if (p >= 80) emoji = '🎉';
    else if (p >= 60) emoji = '👍';

    var info = langInfo(langCode);

    container.innerHTML =
      '<div class="result-screen">' +
      '<div class="result-big-emoji">' + emoji + '</div>' +
      '<div class="result-lang-tag">' + info.flag + ' ' + info.name + ' · ' + level.toUpperCase() + '</div>' +
      '<h2 class="result-heading">' + esc(t('quiz.result.title')) + '</h2>' +
      '<div class="result-ring" style="--p:' + p + '%">' +
      '<div class="result-ring-val">' + p + '%</div>' +
      '</div>' +
      '<div class="result-tiles">' +
      '<div class="result-tile ok"><b>' + correct + '</b><small>' + esc(t('quiz.result.correct')) + '</small></div>' +
      '<div class="result-tile bad"><b>' + (total - correct) + '</b><small>' + esc(t('quiz.result.wrong')) + '</small></div>' +
      '</div>' +
      '<div class="result-btns">' +
      '<button class="btn btn-primary" data-retry type="button">' + esc(t('quiz.result.retry')) + '</button>' +
      '<button class="btn btn-ghost" data-levels type="button">' + esc(t('quiz.result.levels')) + '</button>' +
      '</div>' +
      '</div>';

    if (p === 100) setTimeout(function () { confetti(50); }, 250);

    $('[data-retry]', container).addEventListener('click', function () {
      location.hash = '#/quiz/' + level + '/' + langCode;
    });
    $('[data-levels]', container).addEventListener('click', function () {
      location.hash = '#/learn/' + langCode;
    });
  }

  /* ============================================================
     18) QUICK QUIZ — TÜM DİLLERDEN
     ============================================================ */
  function startQuick() {
    toast(t('quiz.loading'));
    if (!window.QuizData || !window.QuizData.load) {
      toast(t('quiz.loadError'), 'error');
      return;
    }

    var allLangs = getLanguageCodes();
    if (!allLangs.length) {
      toast(t('quiz.loadError'), 'error');
      return;
    }

    var tasks = [];
    var taskMap = [];
    allLangs.forEach(function (lc) {
      LEVELS.forEach(function (lv) {
        tasks.push(QuizData.load(lc, lv).catch(function () { return null; }));
        taskMap.push({ lang: lc, level: lv });
      });
    });

    Promise.all(tasks).then(function (results) {
      var pool = [];
      results.forEach(function (d, i) {
        if (d && d.questions && d.questions.length) {
          d.questions.forEach(function (q) {
            pool.push({ q: q, lang: taskMap[i].lang, level: taskMap[i].level });
          });
        }
      });

      if (!pool.length) {
        toast(t('quiz.loadError'), 'error');
        return;
      }

      var picked = shuffle(pool).slice(0, 10);
      var mixedQuestions = picked.map(function (item) { return item.q; });
      var firstLang = picked[0].lang;

      sessionStorage.setItem('dp.pending', JSON.stringify({
        level: 'quick',
        questions: mixedQuestions,
        lang: firstLang
      }));
      location.hash = '#/quick';
    });
  }

  function renderQuick() {
    var container = document.createElement('section');
    container.className = 'page';
    try {
      var p = JSON.parse(sessionStorage.getItem('dp.pending') || 'null');
      sessionStorage.removeItem('dp.pending');
      if (p && p.questions) {
        startQuiz(container, p.questions, 'quick', p.lang || 'english');
      } else {
        container.innerHTML = '<div class="empty-state"><div class="empty-emoji">😕</div><p>Data lost.</p><a class="btn btn-primary" href="#/home">Home</a></div>';
      }
    } catch (e) {
      container.innerHTML = '<p style="padding:20px">Error</p>';
    }
    return container;
  }

  /* ============================================================
     19) MISTAKES
     ============================================================ */
  function renderMistakes() {
    var list = State.mistakes || [];
    var container = document.createElement('section');
    container.className = 'page';

    var html =
      '<div class="page-head">' +
      '<button class="btn-back" data-back type="button">←</button>' +
      '<div class="page-head-text">' +
      '<h1 class="page-title">' + esc(t('mistakes.title')) + '</h1>' +
      '<p class="page-sub">' + list.length + ' ' + esc(t('mistakes.count')) + '</p>' +
      '</div>' +
      '</div>';

    if (!list.length) {
      html +=
        '<div class="empty-state">' +
        '<div class="empty-emoji">✨</div>' +
        '<p>' + esc(t('mistakes.empty')) + '</p>' +
        '<a class="btn btn-primary" href="#/home">' + esc(t('mistakes.emptyCta')) + '</a>' +
        '</div>';
    } else {
      html +=
        '<div class="mistakes-toolbar">' +
        '<button class="btn btn-primary" data-practice type="button">' + esc(t('mistakes.practice')) + '</button>' +
        '<button class="btn btn-ghost" data-clear type="button">' + esc(t('mistakes.clearAll')) + '</button>' +
        '</div>' +
        '<div class="mistakes-list">';

      list.forEach(function (m) {
        var info = langInfo(m.lang || 'english');
        html +=
          '<div class="mistake-card">' +
          '<div class="mistake-card-head">' +
          '<span class="mistake-level">' + info.flag + ' ' + esc((m.level || '').toUpperCase()) + '</span>' +
          '</div>' +
          '<p class="mistake-card-q">' + esc(m.q) + '</p>' +
          '<div class="mistake-card-opts">' +
          '<div class="ma ok"><span>✓</span> ' + esc(m.options[m.answer]) + '</div>' +
          (m.chosen != null && m.chosen !== m.answer
            ? '<div class="ma bad"><span>✗</span> ' + esc(m.options[m.chosen]) + '</div>'
            : '') +
          '</div>' +
          '</div>';
      });
      html += '</div>';
    }

    container.innerHTML = html;
    $('[data-back]', container).addEventListener('click', function () { location.hash = '#/home'; });

    var practiceBtn = $('[data-practice]', container);
    if (practiceBtn) {
      practiceBtn.addEventListener('click', function () {
        var qs = shuffle(list).map(function (m) {
          return { q: m.q, options: m.options, answer: m.answer };
        });
        sessionStorage.setItem('dp.pending', JSON.stringify({
          level: 'mistakes',
          questions: qs,
          lang: list[0].lang || 'english'
        }));
        location.hash = '#/quick';
      });
    }

    var clearBtn = $('[data-clear]', container);
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        modal({
          title: t('mistakes.clearAll'),
          text: t('mistakes.clearConfirm'),
          confirmText: t('modal.confirm'),
          cancelText: t('modal.cancel'),
          danger: true
        }).then(function (ok) {
          if (ok) {
            State.mistakes = [];
            saveState();
            toast(t('toast.resetDone'));
            renderApp();
          }
        });
      });
    }

    return container;
  }

  /* ============================================================
     19.0) LISTENING — Dinleme alıştırmaları
     ============================================================ */
  function renderListening(langCode, level) {
    var container = document.createElement('section');
    container.className = 'page';
    container.innerHTML = '<div class="quiz-loading"><div class="spinner"></div><p>Loading...</p></div>';

    if (!langCode) {
      var langs = getLanguageCodes();
      langCode = langs[0] || 'english';
    }

    ContentRegistry.load(langCode, 'listening').then(function () {
      if (level) {
        var data = ContentRegistry.getItem(langCode, 'listening', level);
        if (!data) {
          container.innerHTML = '<div class="empty-state"><div class="empty-emoji">😕</div><p>Level not found</p><a class="btn btn-primary" href="#/listening/' + langCode + '">← Listening</a></div>';
          return;
        }
        ListeningPractice(container, langCode, data);
      } else {
        renderListeningList(container, langCode);
      }
    }).catch(function (err) {
      console.error(err);
      container.innerHTML = '<div class="empty-state"><div class="empty-emoji">🎧</div><p>No listening for ' + esc(langCode) + '</p><a class="btn btn-primary" href="#/learn/' + langCode + '">← Back</a></div>';
    });

    return container;
  }

  function renderListeningList(container, langCode) {
    var info = langInfo(langCode);
    var levels = ContentRegistry.getList(langCode, 'listening');
    var totalEx = levels.reduce(function (s, lv) { return s + lv.exercises.length; }, 0);

    var html =
      '<div class="page-head">' +
      '<button class="btn-back" data-back type="button">←</button>' +
      '<div class="page-head-text">' +
      '<h1 class="page-title">🎧 ' + info.flag + ' Listening</h1>' +
      '<p class="page-sub">' + totalEx + ' dinleme alıştırması · ' + levels.length + ' seviye</p>' +
      '</div>' +
      '</div>' +
      '<div class="vocab-cat-grid">';

    levels.forEach(function (lv) {
      html +=
        '<button class="vocab-cat-card sent-lvl-card" data-level="' + lv.id + '" type="button">' +
        '<div class="vocab-cat-icon">' + lv.icon + '</div>' +
        '<div class="vocab-cat-info">' +
        '<b>' + lv.level + '</b>' +
        '<small>' + esc(lv.name) + ' · ' + lv.exercises.length + '</small>' +
        '</div>' +
        '</button>';
    });

    html += '</div>';
    container.innerHTML = html;

    $('[data-back]', container).addEventListener('click', function () {
      location.hash = '#/learn/' + langCode;
    });
    $$('.sent-lvl-card', container).forEach(function (b) {
      b.addEventListener('click', function () {
        location.hash = '#/listening/' + langCode + '/' + b.getAttribute('data-level');
      });
    });
  }

  function ListeningPractice(container, langCode, data) {
    var speechLang = langSpeech(langCode);
    var exercises = shuffle(data.exercises.slice());
    var total = Math.min(exercises.length, 10);
    var idx = 0;
    var correct = 0;
    var answered = false;
    var playCount = 0;
    var currentShuffled = null;

    function paint() {
      if (idx >= total) return finish();

      var q = exercises[idx];
      currentShuffled = shuffleOptions(q.options, q.answer);
      answered = false;
      playCount = 0;

      container.innerHTML =
        '<div class="page-head">' +
        '<button class="btn-back" data-back type="button">←</button>' +
        '<div class="page-head-text">' +
        '<h1 class="page-title">🎧 ' + data.level + ' Listening</h1>' +
        '<p class="page-sub">' + (idx + 1) + ' / ' + total + ' · ✅ ' + correct + '</p>' +
        '</div>' +
        '</div>' +
        '<div class="listening-game">' +
        '<div class="quiz-bar-progress"><div class="quiz-bar-fill" style="width:' + ((idx / total) * 100) + '%"></div></div>' +
        '<div class="listen-card">' +
        '<button class="listen-play" data-play type="button">' +
        '<span class="listen-play-icon">🔊</span>' +
        '<span class="listen-play-text">Tap to listen</span>' +
        '</button>' +
        '<button class="listen-replay" data-replay type="button">🔄</button>' +
        '</div>' +
        '<div class="listen-hint" data-hint>Tap → listen · choose the correct answer</div>' +
        '<div class="listen-options">' +
        currentShuffled.options.map(function (o, k) {
          return '<button class="listen-option" data-idx="' + k + '" type="button">' +
            '<span class="listen-option-key">' + String.fromCharCode(65 + k) + '</span>' +
            '<span class="listen-option-text">' + esc(o) + '</span>' +
            '</button>';
        }).join('') +
        '</div>' +
        '<div class="listen-feedback" hidden></div>' +
        '<button class="listen-next" type="button" disabled>' +
        (idx === total - 1 ? 'Finish' : 'Next →') +
        '</button>' +
        '</div>';

      $('[data-back]', container).addEventListener('click', function () {
        location.hash = '#/listening/' + langCode;
      });

      function playAudio() {
        speak(q.audio, { lang: speechLang, rate: 0.85 });
        playCount++;
        var playBtn = $('[data-play]', container);
        playBtn.classList.add('is-playing');
        setTimeout(function () { playBtn.classList.remove('is-playing'); }, 1400);

        var hint = $('[data-hint]', container);
        if (playCount >= 3 && q.tm) {
          hint.textContent = '💡 ' + q.tm;
          hint.classList.add('is-hint');
        } else if (playCount >= 2) {
          hint.textContent = 'Replay? ' + (3 - playCount) + ' more for hint';
        }
      }

      $('[data-play]', container).addEventListener('click', playAudio);
      $('[data-replay]', container).addEventListener('click', playAudio);

      $$('.listen-option', container).forEach(function (b) {
        b.addEventListener('click', function () {
          pick(parseInt(b.getAttribute('data-idx'), 10));
        });
      });

      $('.listen-next', container).addEventListener('click', next);

      setTimeout(function () {
        if (document.querySelector('[data-play]')) playAudio();
      }, 500);
    }

    function pick(k) {
      if (answered) return;
      answered = true;

      var q = exercises[idx];
      var ansIdx = currentShuffled.answer;
      var opts = currentShuffled.options;
      var ok = k === ansIdx;
      if (ok) correct++;

      $$('.listen-option', container).forEach(function (b, i) {
        b.disabled = true;
        if (i === ansIdx) b.classList.add('is-correct');
        else if (i === k) b.classList.add('is-wrong');
      });

      var fb = $('.listen-feedback', container);
      fb.hidden = false;
      fb.className = 'listen-feedback ' + (ok ? 'is-ok' : 'is-bad');
      fb.innerHTML =
        '<div class="listen-fb-title">' +
        (ok ? '✅ Correct!' : '❌ Wrong — correct: ' + esc(opts[ansIdx])) +
        '</div>' +
        (q.tm
          ? '<div class="listen-fb-desc">📖 ' + esc(q.tm) + '</div>'
          : '');

      $('.listen-next', container).disabled = false;
    }

    function next() {
      idx++;
      paint();
    }

    function finish() {
      var p = pct(correct, total);
      container.innerHTML =
        '<div class="result-screen">' +
        '<div class="result-big-emoji">' + (p === 100 ? '🏆' : p >= 60 ? '🎉' : '💪') + '</div>' +
        '<h2 class="result-heading">Result</h2>' +
        '<div class="result-ring" style="--p:' + p + '%"><div class="result-ring-val">' + p + '%</div></div>' +
        '<div class="result-tiles">' +
        '<div class="result-tile ok"><b>' + correct + '</b><small>Correct</small></div>' +
        '<div class="result-tile bad"><b>' + (total - correct) + '</b><small>Wrong</small></div>' +
        '</div>' +
        '<div class="result-btns">' +
        '<button class="btn btn-primary" data-retry type="button">🔄 Retry</button>' +
        '<button class="btn btn-ghost" data-list type="button">← Levels</button>' +
        '</div>' +
        '</div>';

      if (p === 100) confetti(30);

      $('[data-retry]', container).addEventListener('click', function () {
        idx = 0;
        correct = 0;
        exercises = shuffle(data.exercises.slice());
        paint();
      });
      $('[data-list]', container).addEventListener('click', function () {
        location.hash = '#/listening/' + langCode;
      });
    }

    paint();
  }

  /* ============================================================
     19.1) BLANKS — Boşluk doldurma
     ============================================================ */
  function renderBlanks(langCode, level) {
    var container = document.createElement('section');
    container.className = 'page';
    container.innerHTML = '<div class="quiz-loading"><div class="spinner"></div><p>Loading...</p></div>';

    if (!langCode) {
      var langs = getLanguageCodes();
      langCode = langs[0] || 'english';
    }

    ContentRegistry.load(langCode, 'blanks').then(function () {
      if (level) {
        var data = ContentRegistry.getItem(langCode, 'blanks', level);
        if (!data) {
          container.innerHTML = '<div class="empty-state"><div class="empty-emoji">😕</div><p>Level not found</p><a class="btn btn-primary" href="#/blanks/' + langCode + '">← Blanks</a></div>';
          return;
        }
        BlanksPractice(container, langCode, data);
      } else {
        renderBlanksList(container, langCode);
      }
    }).catch(function (err) {
      console.error(err);
      container.innerHTML = '<div class="empty-state"><div class="empty-emoji">📝</div><p>No exercises for ' + esc(langCode) + '</p><a class="btn btn-primary" href="#/learn/' + langCode + '">← Back</a></div>';
    });

    return container;
  }

  function renderBlanksList(container, langCode) {
    var info = langInfo(langCode);
    var levels = ContentRegistry.getList(langCode, 'blanks');
    var totalEx = levels.reduce(function (s, lv) { return s + lv.exercises.length; }, 0);

    var html =
      '<div class="page-head">' +
      '<button class="btn-back" data-back type="button">←</button>' +
      '<div class="page-head-text">' +
      '<h1 class="page-title">📝 ' + info.flag + ' Fill in Blanks</h1>' +
      '<p class="page-sub">' + totalEx + ' gramer alıştırması · ' + levels.length + ' seviye</p>' +
      '</div>' +
      '</div>' +
      '<div class="vocab-cat-grid">';

    levels.forEach(function (lv) {
      html +=
        '<button class="vocab-cat-card sent-lvl-card" data-level="' + lv.id + '" type="button">' +
        '<div class="vocab-cat-icon">' + lv.icon + '</div>' +
        '<div class="vocab-cat-info">' +
        '<b>' + lv.level + '</b>' +
        '<small>' + esc(lv.name) + ' · ' + lv.exercises.length + '</small>' +
        '</div>' +
        '</button>';
    });

    html += '</div>';
    container.innerHTML = html;

    $('[data-back]', container).addEventListener('click', function () {
      location.hash = '#/learn/' + langCode;
    });
    $$('.sent-lvl-card', container).forEach(function (b) {
      b.addEventListener('click', function () {
        location.hash = '#/blanks/' + langCode + '/' + b.getAttribute('data-level');
      });
    });
  }

  function BlanksPractice(container, langCode, data) {
    var speechLang = langSpeech(langCode);
    var exercises = shuffle(data.exercises.slice());
    var total = Math.min(exercises.length, 12);
    var idx = 0;
    var correct = 0;
    var answered = false;
    var currentShuffled = null;

    function paint() {
      if (idx >= total) return finish();

      var q = exercises[idx];
      currentShuffled = shuffleOptions(q.options, q.answer);
      answered = false;

      container.innerHTML =
        '<div class="page-head">' +
        '<button class="btn-back" data-back type="button">←</button>' +
        '<div class="page-head-text">' +
        '<h1 class="page-title">📝 ' + data.level + ' Blanks</h1>' +
        '<p class="page-sub">' + (idx + 1) + ' / ' + total + ' · ✅ ' + correct + '</p>' +
        '</div>' +
        '</div>' +
        '<div class="blanks-game">' +
        '<div class="quiz-bar-progress"><div class="quiz-bar-fill" style="width:' + ((idx / total) * 100) + '%"></div></div>' +
        '<div class="blanks-question">' + q.q.replace('___', '<span class="blanks-gap">___</span>') + '</div>' +
        '<div class="blanks-options">' +
        currentShuffled.options.map(function (o, k) {
          return '<button class="blanks-option" data-idx="' + k + '" type="button">' +
            '<span class="blanks-option-key">' + String.fromCharCode(65 + k) + '</span>' +
            '<span class="blanks-option-text">' + esc(o) + '</span>' +
            '</button>';
        }).join('') +
        '</div>' +
        '<div class="blanks-feedback" hidden></div>' +
        '<button class="blanks-next" type="button" disabled>' +
        (idx === total - 1 ? 'Finish' : 'Next →') +
        '</button>' +
        '</div>';

      $('[data-back]', container).addEventListener('click', function () {
        location.hash = '#/blanks/' + langCode;
      });

      $$('.blanks-option', container).forEach(function (b) {
        b.addEventListener('click', function () {
          pick(parseInt(b.getAttribute('data-idx'), 10));
        });
      });

      $('.blanks-next', container).addEventListener('click', next);
    }

    function pick(k) {
      if (answered) return;
      answered = true;

      var q = exercises[idx];
      var ansIdx = currentShuffled.answer;
      var opts = currentShuffled.options;
      var ok = k === ansIdx;
      if (ok) correct++;

      $$('.blanks-option', container).forEach(function (b, i) {
        b.disabled = true;
        if (i === ansIdx) b.classList.add('is-correct');
        else if (i === k) b.classList.add('is-wrong');
      });

      speak(opts[ansIdx], { lang: speechLang });

      var fb = $('.blanks-feedback', container);
      fb.hidden = false;
      fb.className = 'blanks-feedback ' + (ok ? 'is-ok' : 'is-bad');
      fb.innerHTML =
        '<div class="blanks-fb-title">' +
        (ok ? '✅ Correct!' : '❌ Wrong — correct: ' + esc(opts[ansIdx])) +
        '</div>' +
        (q.explanation
          ? '<div class="blanks-fb-desc">💡 ' + esc(q.explanation) + '</div>'
          : '');

      $('.blanks-next', container).disabled = false;
    }

    function next() {
      idx++;
      paint();
    }

    function finish() {
      var p = pct(correct, total);
      container.innerHTML =
        '<div class="result-screen">' +
        '<div class="result-big-emoji">' + (p === 100 ? '🏆' : p >= 60 ? '🎉' : '💪') + '</div>' +
        '<h2 class="result-heading">Result</h2>' +
        '<div class="result-ring" style="--p:' + p + '%"><div class="result-ring-val">' + p + '%</div></div>' +
        '<div class="result-tiles">' +
        '<div class="result-tile ok"><b>' + correct + '</b><small>Correct</small></div>' +
        '<div class="result-tile bad"><b>' + (total - correct) + '</b><small>Wrong</small></div>' +
        '</div>' +
        '<div class="result-btns">' +
        '<button class="btn btn-primary" data-retry type="button">🔄 Retry</button>' +
        '<button class="btn btn-ghost" data-list type="button">← Levels</button>' +
        '</div>' +
        '</div>';

      if (p === 100) confetti(30);

      $('[data-retry]', container).addEventListener('click', function () {
        idx = 0;
        correct = 0;
        exercises = shuffle(data.exercises.slice());
        paint();
      });
      $('[data-list]', container).addEventListener('click', function () {
        location.hash = '#/blanks/' + langCode;
      });
    }

    paint();
  }

  /* ============================================================
     19.2) SENTENCES — Cümle kurma
     ============================================================ */
  function renderSentences(langCode, level) {
    var container = document.createElement('section');
    container.className = 'page';
    container.innerHTML = '<div class="quiz-loading"><div class="spinner"></div><p>Loading...</p></div>';

    if (!langCode) {
      var langs = getLanguageCodes();
      langCode = langs[0] || 'english';
    }

    ContentRegistry.load(langCode, 'sentences').then(function () {
      if (level) {
        var data = ContentRegistry.getItem(langCode, 'sentences', level);
        if (!data) {
          container.innerHTML = '<div class="empty-state"><div class="empty-emoji">😕</div><p>Level not found</p><a class="btn btn-primary" href="#/sentences/' + langCode + '">← Sentences</a></div>';
          return;
        }
        SentenceBuilder(container, langCode, data);
      } else {
        renderSentencesList(container, langCode);
      }
    }).catch(function (err) {
      console.error(err);
      container.innerHTML = '<div class="empty-state"><div class="empty-emoji">📝</div><p>No sentences for ' + esc(langCode) + '</p><a class="btn btn-primary" href="#/learn/' + langCode + '">← Back</a></div>';
    });

    return container;
  }

  function renderSentencesList(container, langCode) {
    var info = langInfo(langCode);
    var levels = ContentRegistry.getList(langCode, 'sentences');

    var html =
      '<div class="page-head">' +
      '<button class="btn-back" data-back type="button">←</button>' +
      '<div class="page-head-text">' +
      '<h1 class="page-title">📝 ' + info.flag + ' Sentences</h1>' +
      '<p class="page-sub">Kelime sırasını düz — ' + levels.length + ' seviye</p>' +
      '</div>' +
      '</div>' +
      '<div class="vocab-cat-grid">';

    levels.forEach(function (lv) {
      html +=
        '<button class="vocab-cat-card sent-lvl-card" data-level="' + lv.id + '" type="button">' +
        '<div class="vocab-cat-icon">' + lv.icon + '</div>' +
        '<div class="vocab-cat-info">' +
        '<b>' + lv.level + '</b>' +
        '<small>' + esc(lv.name) + ' · ' + lv.sentences.length + '</small>' +
        '</div>' +
        '</button>';
    });

    html += '</div>';
    container.innerHTML = html;

    $('[data-back]', container).addEventListener('click', function () {
      location.hash = '#/learn/' + langCode;
    });
    $$('.sent-lvl-card', container).forEach(function (b) {
      b.addEventListener('click', function () {
        location.hash = '#/sentences/' + langCode + '/' + b.getAttribute('data-level');
      });
    });
  }

  function SentenceBuilder(container, langCode, data) {
    var speechLang = langSpeech(langCode);
    var sentences = shuffle(data.sentences.slice());
    var total = Math.min(sentences.length, 8);
    var idx = 0;
    var correctCount = 0;

    function isCorrectOrder(order) {
      for (var i = 0; i < order.length; i++) {
        if (order[i] !== i) return false;
      }
      return true;
    }

    function paint() {
      if (idx >= total) return finish();

      var item = sentences[idx];
      var words = item.words;
      var pool = words.map(function (w, i) { return i; });
      pool = shuffle(pool);
      var tries = 0;
      while (tries < 5 && isCorrectOrder(pool)) {
        pool = shuffle(pool);
        tries++;
      }
      var answer = [];

      container.innerHTML =
        '<div class="page-head">' +
        '<button class="btn-back" data-back type="button">←</button>' +
        '<div class="page-head-text">' +
        '<h1 class="page-title">📝 ' + data.level + ' Sentences</h1>' +
        '<p class="page-sub">' + (idx + 1) + ' / ' + total + ' · ✅ ' + correctCount + '</p>' +
        '</div>' +
        '</div>' +
        '<div class="sent-game">' +
        '<div class="sent-progress">' +
        '<div class="sent-progress-fill" style="width:' + ((idx / total) * 100) + '%"></div>' +
        '</div>' +
        '<div class="sent-translation">' +
        '<div class="sent-tm-label">Türkmençe</div>' +
        '<div class="sent-tm-text">' + esc(item.tm) + '</div>' +
        '</div>' +
        '<div class="sent-answer" data-answer></div>' +
        '<div class="sent-pool" data-pool></div>' +
        '<div class="sent-actions">' +
        '<button class="btn btn-ghost" data-skip type="button">⏭ Skip</button>' +
        '<button class="btn btn-ghost" data-hint type="button">💡 Hint</button>' +
        '</div>' +
        '</div>';

      $('[data-back]', container).addEventListener('click', function () {
        location.hash = '#/sentences/' + langCode;
      });

      var answerEl = $('[data-answer]', container);
      var poolEl = $('[data-pool]', container);
      var locked = false;

      function paintPool() {
        poolEl.innerHTML = '';
        pool.forEach(function (originalIdx, poolPos) {
          var w = words[originalIdx];
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'sent-word';
          btn.textContent = w;
          btn.setAttribute('data-original', originalIdx);
          btn.addEventListener('click', function () {
            if (locked) return;
            pool.splice(poolPos, 1);
            answer.push(originalIdx);
            paintPool();
            paintAnswer();
            if (pool.length === 0) setTimeout(check, 200);
          });
          poolEl.appendChild(btn);
        });
      }

      function paintAnswer() {
        answerEl.innerHTML = '';
        if (answer.length === 0) {
          answerEl.innerHTML = '<div class="sent-empty">Kelimelere bas → sıraya diz</div>';
          return;
        }
        answer.forEach(function (originalIdx, ansPos) {
          var w = words[originalIdx];
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'sent-word sent-word-answer';
          btn.textContent = w;
          btn.setAttribute('data-original', originalIdx);
          btn.addEventListener('click', function () {
            if (locked) return;
            answer.splice(ansPos, 1);
            pool.push(originalIdx);
            paintPool();
            paintAnswer();
          });
          answerEl.appendChild(btn);
        });
      }

      function check() {
        locked = true;
        var ok = isCorrectOrder(answer);

        if (ok) {
          correctCount++;
          answerEl.classList.add('is-correct');
          speak(words.join(' '), { lang: speechLang });
          var bubble = document.createElement('div');
          bubble.className = 'sent-correct-bubble';
          bubble.textContent = '✅ ' + words.join(' ') + '.';
          answerEl.after(bubble);
          setTimeout(function () {
            idx++;
            paint();
          }, 1400);
        } else {
          answerEl.classList.add('is-wrong');
          setTimeout(function () {
            answerEl.classList.remove('is-wrong');
            while (answer.length) pool.push(answer.pop());
            paintPool();
            paintAnswer();
            locked = false;
          }, 800);
        }
      }

      $('[data-skip]', container).addEventListener('click', function () {
        if (locked) return;
        locked = true;
        pool = [];
        answer = words.map(function (w, i) { return i; });
        paintPool();
        paintAnswer();
        answerEl.classList.add('is-skipped');
        var bubble = document.createElement('div');
        bubble.className = 'sent-correct-bubble';
        bubble.textContent = '💡 ' + words.join(' ') + '.';
        answerEl.after(bubble);
        setTimeout(function () {
          idx++;
          paint();
        }, 1600);
      });

      $('[data-hint]', container).addEventListener('click', function () {
        if (locked) return;
        var nextPos = answer.length;
        if (nextPos >= words.length) return;
        var neededIdx = nextPos;
        while (answer.length) pool.push(answer.pop());
        var pi = pool.indexOf(neededIdx);
        if (pi === -1) return;
        pool.splice(pi, 1);
        answer.push(neededIdx);
        paintPool();
        paintAnswer();
        var last = answerEl.querySelectorAll('.sent-word')[answer.length - 1];
        if (last) {
          last.classList.add('sent-hint-flash');
          setTimeout(function () { last.classList.remove('sent-hint-flash'); }, 600);
        }
      });

      paintPool();
      paintAnswer();
    }

    function finish() {
      var p = pct(correctCount, total);
      container.innerHTML =
        '<div class="result-screen">' +
        '<div class="result-big-emoji">' + (p === 100 ? '🏆' : p >= 60 ? '🎉' : '💪') + '</div>' +
        '<h2 class="result-heading">Result</h2>' +
        '<div class="result-ring" style="--p:' + p + '%"><div class="result-ring-val">' + p + '%</div></div>' +
        '<div class="result-tiles">' +
        '<div class="result-tile ok"><b>' + correctCount + '</b><small>Correct</small></div>' +
        '<div class="result-tile bad"><b>' + (total - correctCount) + '</b><small>Wrong</small></div>' +
        '</div>' +
        '<div class="result-btns">' +
        '<button class="btn btn-primary" data-retry type="button">🔄 Retry</button>' +
        '<button class="btn btn-ghost" data-list type="button">← Levels</button>' +
        '</div>' +
        '</div>';

      if (p === 100) confetti(30);

      $('[data-retry]', container).addEventListener('click', function () {
        idx = 0;
        correctCount = 0;
        sentences = shuffle(data.sentences.slice());
        paint();
      });
      $('[data-list]', container).addEventListener('click', function () {
        location.hash = '#/sentences/' + langCode;
      });
    }

    paint();
  }

  /* ============================================================
     19.3) DIALOGUES — İnteraktif diyalog pratiği
     ============================================================ */
  function isUserSpeaker(speaker) {
    var s = String(speaker || '').trim().toLowerCase();
    return s === 'you' || s === 'вы' || s === 'sen' || s === 'siz' || s === 'me' || s === 'я';
  }

  function renderDialogues(langCode, dialogueId) {
    var container = document.createElement('section');
    container.className = 'page';
    container.innerHTML = '<div class="quiz-loading"><div class="spinner"></div><p>Loading...</p></div>';

    if (!langCode) {
      var langs = getLanguageCodes();
      langCode = langs[0] || 'english';
    }

    ContentRegistry.load(langCode, 'dialogues').then(function () {
      if (dialogueId) {
        var d = ContentRegistry.getItem(langCode, 'dialogues', dialogueId);
        if (!d) {
          container.innerHTML = '<div class="empty-state"><div class="empty-emoji">😕</div><p>Dialogue not found</p><a class="btn btn-primary" href="#/dialogues/' + langCode + '">← Dialogues</a></div>';
          return;
        }
        DialogueRunner(container, langCode, d);
      } else {
        renderDialoguesList(container, langCode);
      }
    }).catch(function (err) {
      console.error(err);
      container.innerHTML = '<div class="empty-state"><div class="empty-emoji">💬</div><p>No dialogues for ' + esc(langCode) + '</p><a class="btn btn-primary" href="#/learn/' + langCode + '">← Back</a></div>';
    });

    return container;
  }

  function renderDialoguesList(container, langCode) {
    var info = langInfo(langCode);
    var list = ContentRegistry.getList(langCode, 'dialogues');

    var html =
      '<div class="page-head">' +
      '<button class="btn-back" data-back type="button">←</button>' +
      '<div class="page-head-text">' +
      '<h1 class="page-title">🗣️ ' + info.flag + ' Dialogues</h1>' +
      '<p class="page-sub">' + list.length + ' scenarios · Practice real conversations</p>' +
      '</div>' +
      '</div>' +
      '<div class="dlg-grid">';

    list.forEach(function (d) {
      html +=
        '<button class="dlg-card" data-id="' + d.id + '" type="button">' +
        '<div class="dlg-icon">' + d.icon + '</div>' +
        '<div class="dlg-info">' +
        '<div class="dlg-head">' +
        '<b>' + esc(d.name) + '</b>' +
        '<span class="dlg-level">' + d.level + '</span>' +
        '</div>' +
        '<small>' + esc(d.nameNative) + '</small>' +
        '<p class="dlg-desc">' + esc(d.description) + '</p>' +
        '</div>' +
        '</button>';
    });

    html += '</div>';
    container.innerHTML = html;

    $('[data-back]', container).addEventListener('click', function () {
      location.hash = '#/learn/' + langCode;
    });
    $$('.dlg-card', container).forEach(function (b) {
      b.addEventListener('click', function () {
        location.hash = '#/dialogues/' + langCode + '/' + b.getAttribute('data-id');
      });
    });
  }

  function DialogueRunner(container, langCode, dialogue) {
    var speechLang = langSpeech(langCode);
    var turns = dialogue.turns;
    var current = 0;
    var correct = 0;

    container.innerHTML =
      '<div class="page-head">' +
      '<button class="btn-back" data-back type="button">←</button>' +
      '<div class="page-head-text">' +
      '<h1 class="page-title">' + dialogue.icon + ' ' + esc(dialogue.name) + '</h1>' +
      '<p class="page-sub">' + dialogue.level + ' · ' + esc(dialogue.nameNative) + '</p>' +
      '</div>' +
      '</div>' +
      '<div class="dlg-runner" data-runner>' +
      '<div class="dlg-chat" data-chat></div>' +
      '<div class="dlg-options" data-options></div>' +
      '</div>';

    $('[data-back]', container).addEventListener('click', function () {
      location.hash = '#/dialogues/' + langCode;
    });

    var chat = $('[data-chat]', container);
    var optionsEl = $('[data-options]', container);

    function renderTurn(i) {
      if (i >= turns.length) return finish();

      var turn = turns[i];
      var isUser = isUserSpeaker(turn.speaker);

      if (!isUser) {
        appendBubble(turn, false);
        if (turn.text) {
          speak(turn.text.split(/[.!?]/)[0], { lang: speechLang });
        }
        if (turn.autoNext) {
          setTimeout(function () { renderTurn(i + 1); }, 900);
          return;
        }
        renderOptionsFor(i + 1);
        return;
      }

      if (turn.options) {
        showChoices(turn);
        return;
      }

      if (turn.text) {
        appendBubble(turn, true);
        setTimeout(function () { renderTurn(i + 1); }, 900);
      }
    }

    function appendBubble(turn, isUser) {
      var bubble = document.createElement('div');
      bubble.className = 'dlg-bubble ' + (isUser ? 'is-user' : 'is-other');
      bubble.innerHTML =
        '<div class="dlg-avatar">' + (turn.icon || '💬') + '</div>' +
        '<div class="dlg-content">' +
        '<div class="dlg-speaker">' + esc(turn.speaker) + '</div>' +
        '<div class="dlg-text">' + esc(turn.text || '') + '</div>' +
        (turn.tm ? '<div class="dlg-tm">' + esc(turn.tm) + '</div>' : '') +
        '</div>';
      chat.appendChild(bubble);
      scrollChat();
    }

    function showChoices(turn) {
      optionsEl.innerHTML = '';
      var shuffledOpts = shuffle(turn.options);
      shuffledOpts.forEach(function (opt) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'dlg-option';
        btn.innerHTML =
          '<span class="dlg-option-text">' + esc(opt.text) + '</span>' +
          '<span class="dlg-option-tm">' + esc(opt.tm) + '</span>';
        btn.addEventListener('click', function () {
          handleChoice(btn, opt, turn);
        });
        optionsEl.appendChild(btn);
      });
    }

    function handleChoice(btn, opt, turn) {
      if (opt.correct) {
        correct++;
        btn.classList.add('is-correct');
        disableAllOptions();

        appendBubble({
          speaker: turn.speaker || t('dialogues.you'),
          icon: turn.icon || '👤',
          text: opt.text,
          tm: opt.tm
        }, true);

        speak(opt.text.split(/[.!?]/)[0], { lang: speechLang });

        setTimeout(function () {
          current++;
          renderTurn(current);
        }, 900);
      } else {
        btn.classList.add('is-wrong');
        btn.disabled = true;
        speak(opt.text.split(/[.!?]/)[0], { lang: speechLang });

        var allBtns = optionsEl.querySelectorAll('.dlg-option');
        allBtns.forEach(function (b) {
          var txt = b.querySelector('.dlg-option-text');
          var matchedOpt = turn.options.find(function (o) { return txt && o.text === txt.textContent; });
          if (matchedOpt && matchedOpt.correct) {
            setTimeout(function () {
              b.classList.add('is-hint');
            }, 400);
          }
        });
      }
    }

    function disableAllOptions() {
      optionsEl.querySelectorAll('.dlg-option').forEach(function (b) {
        b.disabled = true;
      });
      optionsEl.innerHTML = '';
    }

    function renderOptionsFor(nextIdx) {
      setTimeout(function () {
        current = nextIdx;
        renderTurn(current);
      }, 600);
    }

    function scrollChat() {
      chat.scrollTop = chat.scrollHeight;
    }

    function finish() {
      var total = turns.filter(function (item) { return item.options; }).length;
      var p = total ? pct(correct, total) : 100;

      container.innerHTML =
        '<div class="result-screen">' +
        '<div class="result-big-emoji">' + (p === 100 ? '🏆' : p >= 70 ? '🎉' : '💪') + '</div>' +
        '<h2 class="result-heading">' + esc(dialogue.name) + ' completed!</h2>' +
        '<div class="result-ring" style="--p:' + p + '%"><div class="result-ring-val">' + p + '%</div></div>' +
        '<div class="result-tiles">' +
        '<div class="result-tile ok"><b>' + correct + '</b><small>Correct</small></div>' +
        '<div class="result-tile bad"><b>' + (total - correct) + '</b><small>Hints used</small></div>' +
        '</div>' +
        '<div class="result-btns">' +
        '<button class="btn btn-primary" data-retry type="button">🔄 Practice again</button>' +
        '<button class="btn btn-ghost" data-list type="button">← Dialogues</button>' +
        '</div>' +
        '</div>';

      if (p === 100) confetti(30);

      $('[data-retry]', container).addEventListener('click', function () {
        renderApp();
      });
      $('[data-list]', container).addEventListener('click', function () {
        location.hash = '#/dialogues/' + langCode;
      });
    }

    renderTurn(0);
  }

  /* ============================================================
     19.4) PHRASES — Günlük ifadeler
     ============================================================ */
  function renderPhrases(langCode, catId) {
    var container = document.createElement('section');
    container.className = 'page';
    container.innerHTML = '<div class="quiz-loading"><div class="spinner"></div><p>Loading...</p></div>';

    if (!langCode) {
      var langs = getLanguageCodes();
      langCode = langs[0] || 'english';
    }

    ContentRegistry.load(langCode, 'phrases').then(function () {
      if (catId) {
        var cat = ContentRegistry.getItem(langCode, 'phrases', catId);
        if (!cat) {
          container.innerHTML = '<div class="empty-state"><div class="empty-emoji">😕</div><p>Category not found</p><a class="btn btn-primary" href="#/phrases/' + langCode + '">← Phrases</a></div>';
          return;
        }
        renderPhrasesCategory(container, langCode, cat);
      } else {
        renderPhrasesList(container, langCode);
      }
    }).catch(function (err) {
      console.error(err);
      container.innerHTML = '<div class="empty-state"><div class="empty-emoji">💬</div><p>No phrases for ' + esc(langCode) + '</p><a class="btn btn-primary" href="#/learn/' + langCode + '">← Back</a></div>';
    });

    return container;
  }

  function renderPhrasesList(container, langCode) {
    var info = langInfo(langCode);
    var cats = ContentRegistry.getList(langCode, 'phrases');
    var total = cats.reduce(function (s, c) { return s + c.phrases.length; }, 0);

    var html =
      '<div class="page-head">' +
      '<button class="btn-back" data-back type="button">←</button>' +
      '<div class="page-head-text">' +
      '<h1 class="page-title">💬 ' + info.flag + ' Phrases</h1>' +
      '<p class="page-sub">' + cats.length + ' categories · ' + total + ' phrases</p>' +
      '</div>' +
      '</div>' +
      '<div class="vocab-cat-grid">';

    cats.forEach(function (cat) {
      html +=
        '<button class="vocab-cat-card" data-cat="' + cat.id + '" type="button">' +
        '<div class="vocab-cat-icon">' + cat.icon + '</div>' +
        '<div class="vocab-cat-info">' +
        '<b>' + esc(cat.name) + '</b>' +
        '<small>' + esc(cat.nameNative) + ' · ' + cat.phrases.length + '</small>' +
        '</div>' +
        '</button>';
    });

    html += '</div>';
    container.innerHTML = html;

    $('[data-back]', container).addEventListener('click', function () {
      location.hash = '#/learn/' + langCode;
    });
    $$('[data-cat]', container).forEach(function (b) {
      b.addEventListener('click', function () {
        location.hash = '#/phrases/' + langCode + '/' + b.getAttribute('data-cat');
      });
    });
  }

  function renderPhrasesCategory(container, langCode, cat) {
    var info = langInfo(langCode);
    var speechLang = langSpeech(langCode);

    var html =
      '<div class="page-head">' +
      '<button class="btn-back" data-back type="button">←</button>' +
      '<div class="page-head-text">' +
      '<h1 class="page-title">' + cat.icon + ' ' + esc(cat.name) + '</h1>' +
      '<p class="page-sub">' + info.flag + ' ' + esc(info.name) + ' · ' + cat.phrases.length + ' phrases</p>' +
      '</div>' +
      '</div>' +
      '<div class="phrases-list">';

    cat.phrases.forEach(function (p, i) {
      html +=
        '<div class="phrase-card">' +
        '<div class="phrase-body">' +
        '<div class="phrase-en">' + esc(p.en) + '</div>' +
        '<div class="phrase-tm">' + esc(p.tm) + '</div>' +
        '<div class="phrase-situation">' + esc(p.situation) + '</div>' +
        '</div>' +
        '<button class="phrase-say" data-say="' + i + '" type="button" aria-label="Listen">🔊</button>' +
        '</div>';
    });

    html +=
      '</div>' +
      '<div class="grammar-cta">' +
      '<button class="btn btn-primary" data-practice type="button">🎯 Practice</button>' +
      '<a class="btn btn-ghost" href="#/phrases/' + langCode + '">💬 Categories</a>' +
      '</div>';

    container.innerHTML = html;

    $('[data-back]', container).addEventListener('click', function () {
      location.hash = '#/phrases/' + langCode;
    });

    $$('[data-say]', container).forEach(function (b) {
      b.addEventListener('click', function () {
        var i = parseInt(b.getAttribute('data-say'), 10);
        speak(cat.phrases[i].en, { lang: speechLang });
        b.classList.add('is-playing');
        setTimeout(function () { b.classList.remove('is-playing'); }, 800);
      });
    });

    $('[data-practice]', container).addEventListener('click', function () {
      PhrasesPractice(container, langCode, cat);
    });
  }

  function PhrasesPractice(container, langCode, cat) {
    var speechLang = langSpeech(langCode);
    var phrases = shuffle(cat.phrases.slice());
    var total = Math.min(phrases.length, 8);
    var idx = 0;
    var correct = 0;
    var answered = false;

    function paint() {
      if (idx >= total) return finish();

      var q = phrases[idx];
      var options = [q];
      var pool = cat.phrases.filter(function (p) { return p.en !== q.en; });
      shuffle(pool).slice(0, 3).forEach(function (p) { options.push(p); });
      options = shuffle(options);

      container.innerHTML =
        '<div class="quiz-shell">' +
        '<div class="quiz-bar">' +
        '<button class="quiz-x" data-exit type="button">✕</button>' +
        '<div class="quiz-meta">' +
        '<span class="quiz-tag">' + esc(cat.name) + '</span>' +
        '<span class="quiz-count">' + (idx + 1) + ' / ' + total + '</span>' +
        '</div>' +
        '</div>' +
        '<div class="quiz-bar-progress"><div class="quiz-bar-fill" style="width:' + ((idx / total) * 100) + '%"></div></div>' +
        '<div class="quiz-body">' +
        '<div class="vq-emoji">' + cat.icon + '</div>' +
        '<h2 class="vq-q">' + esc(q.tm) + '</h2>' +
        '<p class="vq-hint">Iňlisçe nähili?</p>' +
        '<div class="vq-options">' +
        options.map(function (o) {
          return '<button class="vq-option" data-en="' + esc(o.en) + '" type="button">' + esc(o.en) + '</button>';
        }).join('') +
        '</div>' +
        '<div class="quiz-fb" hidden></div>' +
        '</div>' +
        '<div class="quiz-foot">' +
        '<button class="quiz-next" data-next type="button" disabled>' +
        (idx === total - 1 ? 'Finish' : 'Next') +
        '</button>' +
        '</div>' +
        '</div>';

      answered = false;

      $('[data-exit]', container).addEventListener('click', function () {
        location.hash = '#/phrases/' + langCode + '/' + cat.id;
      });

      $$('.vq-option', container).forEach(function (b) {
        b.addEventListener('click', function () { pick(b.getAttribute('data-en')); });
      });

      $('[data-next]', container).addEventListener('click', next);
    }

    function pick(en) {
      if (answered) return;
      answered = true;

      var q = phrases[idx];
      var ok = en === q.en;
      if (ok) correct++;

      $$('.vq-option', container).forEach(function (b) {
        b.disabled = true;
        if (b.getAttribute('data-en') === q.en) b.classList.add('is-correct');
        else if (b.getAttribute('data-en') === en) b.classList.add('is-wrong');
      });

      if (ok) speak(q.en, { lang: speechLang });

      var fb = $('.quiz-fb', container);
      fb.hidden = false;
      fb.className = 'quiz-fb ' + (ok ? 'ok' : 'bad');
      fb.textContent = ok ? '✅ Correct!' : '❌ Correct: ' + q.en;

      $('[data-next]', container).disabled = false;
    }

    function next() {
      idx++;
      paint();
    }

    function finish() {
      var p = pct(correct, total);
      container.innerHTML =
        '<div class="result-screen">' +
        '<div class="result-big-emoji">' + (p === 100 ? '🏆' : p >= 60 ? '🎉' : '💪') + '</div>' +
        '<h2 class="result-heading">Result</h2>' +
        '<div class="result-ring" style="--p:' + p + '%"><div class="result-ring-val">' + p + '%</div></div>' +
        '<div class="result-tiles">' +
        '<div class="result-tile ok"><b>' + correct + '</b><small>Correct</small></div>' +
        '<div class="result-tile bad"><b>' + (total - correct) + '</b><small>Wrong</small></div>' +
        '</div>' +
        '<div class="result-btns">' +
        '<button class="btn btn-primary" data-retry type="button">🔄 Retry</button>' +
        '<a class="btn btn-ghost" href="#/phrases/' + langCode + '/' + cat.id + '">← Phrases</a>' +
        '</div>' +
        '</div>';

      if (p === 100) confetti(30);
      $('[data-retry]', container).addEventListener('click', function () {
        PhrasesPractice(container, langCode, cat);
      });
    }

    paint();
  }

  /* ============================================================
     19.5) GRAMMAR — Dil bazlı gramer dersleri
     ============================================================ */
  function renderGrammar(langCode, lessonId) {
    var container = document.createElement('section');
    container.className = 'page';
    container.innerHTML = '<div class="quiz-loading"><div class="spinner"></div><p>Loading...</p></div>';

    if (!langCode) {
      var langs = getLanguageCodes();
      langCode = langs[0] || 'english';
    }

    ContentRegistry.load(langCode, 'grammar').then(function () {
      if (lessonId) {
        var lesson = ContentRegistry.getItem(langCode, 'grammar', lessonId);
        if (!lesson) {
          container.innerHTML = '<div class="empty-state"><div class="empty-emoji">😕</div><p>Lesson not found</p><a class="btn btn-primary" href="#/grammar/' + langCode + '">← Grammar</a></div>';
          return;
        }
        renderGrammarLesson(container, langCode, lesson);
      } else {
        renderGrammarList(container, langCode);
      }
    }).catch(function (err) {
      console.error(err);
      container.innerHTML = '<div class="empty-state"><div class="empty-emoji">📖</div><p>No grammar for ' + esc(langCode) + '</p><a class="btn btn-primary" href="#/learn/' + langCode + '">← Back</a></div>';
    });

    return container;
  }

  function renderGrammarList(container, langCode) {
    var info = langInfo(langCode);
    var all = ContentRegistry.getList(langCode, 'grammar');
    var byLevel = {};
    all.forEach(function (g) {
      if (!byLevel[g.level]) byLevel[g.level] = [];
      byLevel[g.level].push(g);
    });

    var levelOrder = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
    var html =
      '<div class="page-head">' +
      '<button class="btn-back" data-back type="button">←</button>' +
      '<div class="page-head-text">' +
      '<h1 class="page-title">📖 ' + info.flag + ' Grammar</h1>' +
      '<p class="page-sub">' + all.length + ' lessons</p>' +
      '</div>' +
      '</div>';

    levelOrder.forEach(function (lv) {
      if (!byLevel[lv]) return;
      html +=
        '<div class="grammar-level-head">' +
        '<span class="grammar-level-badge">' + lv + '</span>' +
        '<span class="grammar-level-count">' + byLevel[lv].length + ' lessons</span>' +
        '</div>' +
        '<div class="grammar-list">';
      byLevel[lv].forEach(function (g) {
        html +=
          '<button class="grammar-card" data-lesson="' + g.id + '" type="button">' +
          '<div class="grammar-icon">' + g.icon + '</div>' +
          '<div class="grammar-info">' +
          '<b>' + esc(g.title) + '</b>' +
          '<small>' + esc(g.explanation.slice(0, 70)) + '...</small>' +
          '</div>' +
          '<span class="grammar-arrow">→</span>' +
          '</button>';
      });
      html += '</div>';
    });

    container.innerHTML = html;
    $('[data-back]', container).addEventListener('click', function () { location.hash = '#/learn/' + langCode; });
    $$('[data-lesson]', container).forEach(function (b) {
      b.addEventListener('click', function () {
        location.hash = '#/grammar/' + langCode + '/' + b.getAttribute('data-lesson');
      });
    });
  }

  function renderGrammarLesson(container, langCode, lesson) {
    var speechLang = langSpeech(langCode);

    var html =
      '<div class="page-head">' +
      '<button class="btn-back" data-back type="button">←</button>' +
      '<div class="page-head-text">' +
      '<h1 class="page-title">' + lesson.icon + ' ' + esc(lesson.title) + '</h1>' +
      '<p class="page-sub">' + lesson.level + ' · ' + esc(langInfo(langCode).name) + '</p>' +
      '</div>' +
      '</div>' +

      '<div class="grammar-section">' +
      '<p class="grammar-explanation">' + esc(lesson.explanation) + '</p>' +
      '</div>' +

      '<div class="grammar-section">' +
      '<h3 class="grammar-h">📝 Formula</h3>' +
      '<div class="grammar-formula">' +
      lesson.formula.map(function (f) {
        return '<div class="grammar-formula-row">' +
          '<div class="grammar-formula-text">' + esc(f.text) + '</div>' +
          (f.note ? '<div class="grammar-formula-note">' + esc(f.note) + '</div>' : '') +
          '</div>';
      }).join('') +
      '</div>' +
      '</div>' +

      '<div class="grammar-section">' +
      '<h3 class="grammar-h">🌟 Examples</h3>' +
      '<div class="grammar-examples">' +
      lesson.examples.map(function (ex, i) {
        return '<button class="grammar-example" data-say="' + i + '" type="button">' +
          '<span class="grammar-example-icon">🔊</span>' +
          '<span>' + esc(ex) + '</span>' +
          '</button>';
      }).join('') +
      '</div>' +
      '</div>' +

      (lesson.notes && lesson.notes.length
        ? '<div class="grammar-section">' +
        '<h3 class="grammar-h">⚠️ Notes</h3>' +
        '<div class="grammar-notes">' +
        lesson.notes.map(function (n) {
          return '<div class="grammar-note">' + esc(n) + '</div>';
        }).join('') +
        '</div>' +
        '</div>'
        : '') +

      '<div class="grammar-cta">' +
      '<button class="btn btn-primary" data-start-quiz type="button">🎯 Test Et (' + lesson.quiz.length + ' sorag)</button>' +
      '<a class="btn btn-ghost" href="#/grammar/' + langCode + '">📖 Derslere dön</a>' +
      '</div>';

    container.innerHTML = html;

    $('[data-back]', container).addEventListener('click', function () {
      location.hash = '#/grammar/' + langCode;
    });

    $$('.grammar-example', container).forEach(function (b) {
      b.addEventListener('click', function () {
        var i = parseInt(b.getAttribute('data-say'), 10);
        var text = lesson.examples[i].split(' (')[0];
        speak(text, { lang: speechLang });
        b.classList.add('is-playing');
        setTimeout(function () { b.classList.remove('is-playing'); }, 800);
      });
    });

    $('[data-start-quiz]', container).addEventListener('click', function () {
      GrammarQuiz(container, langCode, lesson);
    });
  }

  function GrammarQuiz(container, langCode, lesson) {
    var questions = lesson.quiz;
    var total = questions.length;
    var idx = 0;
    var correct = 0;
    var answered = false;
    var currentShuffled = null;

    function paint() {
      if (idx >= total) return finish();

      var q = questions[idx];
      currentShuffled = shuffleOptions(q.options, q.answer);
      container.innerHTML =
        '<div class="quiz-shell">' +
        '<div class="quiz-bar">' +
        '<button class="quiz-x" data-exit type="button">✕</button>' +
        '<div class="quiz-meta">' +
        '<span class="quiz-tag">' + lesson.level + '</span>' +
        '<span class="quiz-count">' + (idx + 1) + ' / ' + total + '</span>' +
        '</div>' +
        '</div>' +
        '<div class="quiz-bar-progress"><div class="quiz-bar-fill" style="width:' + ((idx / total) * 100) + '%"></div></div>' +
        '<div class="quiz-body">' +
        '<h2 class="quiz-q">' + esc(q.q) + '</h2>' +
        '<div class="quiz-answers">' +
        currentShuffled.options.map(function (o, k) {
          return '<button class="answer" data-idx="' + k + '" type="button">' +
            '<span class="answer-key">' + String.fromCharCode(65 + k) + '</span>' +
            '<span class="answer-val">' + esc(o) + '</span>' +
            '</button>';
        }).join('') +
        '</div>' +
        '<div class="quiz-fb" hidden></div>' +
        '</div>' +
        '<div class="quiz-foot">' +
        '<button class="quiz-next" data-next type="button" disabled>' +
        (idx === total - 1 ? 'Finish' : 'Next') +
        '</button>' +
        '</div>' +
        '</div>';

      answered = false;

      $('[data-exit]', container).addEventListener('click', function () {
        location.hash = '#/grammar/' + langCode + '/' + lesson.id;
      });

      $$('.answer', container).forEach(function (b) {
        b.addEventListener('click', function () {
          pick(parseInt(b.getAttribute('data-idx'), 10));
        });
      });

      $('[data-next]', container).addEventListener('click', next);
    }

    function pick(k) {
      if (answered) return;
      answered = true;

      var ansIdx = currentShuffled.answer;
      var opts = currentShuffled.options;
      var ok = k === ansIdx;
      if (ok) correct++;

      $$('.answer', container).forEach(function (b, i) {
        b.disabled = true;
        if (i === ansIdx) b.classList.add('ok');
        else if (i === k) b.classList.add('bad');
      });

      var fb = $('.quiz-fb', container);
      fb.hidden = false;
      fb.className = 'quiz-fb ' + (ok ? 'ok' : 'bad');
      fb.textContent = ok ? '✅ Correct!' : '❌ Wrong — correct: ' + opts[ansIdx];

      $('[data-next]', container).disabled = false;
    }

    function next() {
      idx++;
      paint();
    }

    function finish() {
      var p = pct(correct, total);
      container.innerHTML =
        '<div class="result-screen">' +
        '<div class="result-big-emoji">' + (p === 100 ? '🏆' : p >= 60 ? '🎉' : '💪') + '</div>' +
        '<h2 class="result-heading">Result</h2>' +
        '<div class="result-ring" style="--p:' + p + '%">' +
        '<div class="result-ring-val">' + p + '%</div>' +
        '</div>' +
        '<div class="result-tiles">' +
        '<div class="result-tile ok"><b>' + correct + '</b><small>Correct</small></div>' +
        '<div class="result-tile bad"><b>' + (total - correct) + '</b><small>Wrong</small></div>' +
        '</div>' +
        '<div class="result-btns">' +
        '<button class="btn btn-primary" data-retry type="button">🔄 Retry</button>' +
        '<button class="btn btn-ghost" data-lesson-back type="button">📖 Lesson</button>' +
        '</div>' +
        '</div>';

      if (p === 100) confetti(30);

      $('[data-retry]', container).addEventListener('click', function () {
        GrammarQuiz(container, langCode, lesson);
      });
      $('[data-lesson-back]', container).addEventListener('click', function () {
        location.hash = '#/grammar/' + langCode + '/' + lesson.id;
      });
    }

    paint();
  }

  /* ============================================================
     20) VOCABULARY — Dil bazlı kategoriler + 3 mod (TEK TANIM)
     ============================================================ */
  function renderCards() {
    var container = document.createElement('section');
    container.className = 'page';
    container.innerHTML = '<div class="quiz-loading"><div class="spinner"></div><p>' + esc(t('quiz.loading') || 'Loading...') + '</p></div>';

    if (!window.ContentRegistry || !ContentRegistry.load) {
      container.innerHTML = '<div class="empty-state"><div class="empty-emoji">📚</div><p>ContentRegistry yüklenemedi.</p><a class="btn btn-primary" href="#/home">Back</a></div>';
      return container;
    }

    var langs = getLanguageCodes();
    if (!langs.length) {
      container.innerHTML = '<div class="empty-state"><div class="empty-emoji">📚</div><p>No languages loaded</p><a class="btn btn-primary" href="#/home">Back</a></div>';
      return container;
    }

    var promises = langs.map(function (lc) {
      return ContentRegistry.load(lc, 'vocabulary')
        .then(function () { return { code: lc, ok: true }; })
        .catch(function () { return { code: lc, ok: false }; });
    });

    Promise.all(promises).then(function (results) {
      var withVocab = results.filter(function (r) { return r.ok; }).map(function (r) { return r.code; });

      if (withVocab.length === 0) {
        container.innerHTML = '<div class="empty-state"><div class="empty-emoji">📚</div><p>No vocabulary available</p><a class="btn btn-primary" href="#/home">Back</a></div>';
        return;
      }

      if (withVocab.length === 1) {
        renderVocabCategoriesInto(container, withVocab[0]);
        return;
      }

      var html =
        '<div class="page-head">' +
        '<button class="btn-back" data-back type="button">←</button>' +
        '<div class="page-head-text">' +
        '<h1 class="page-title">📚 ' + esc(t('nav.flashcards') || 'Vocabulary') + '</h1>' +
        '<p class="page-sub">' + withVocab.length + ' languages · Choose one</p>' +
        '</div>' +
        '</div>' +
        '<div class="vocab-cat-grid">';

      withVocab.forEach(function (code) {
        var info = langInfo(code);
        html +=
          '<button class="vocab-cat-card" data-lang="' + code + '" type="button">' +
          '<div class="vocab-cat-icon">' + info.flag + '</div>' +
          '<div class="vocab-cat-info">' +
          '<b>' + esc(info.name) + '</b>' +
          '<small>' + esc(info.nameNative || info.name) + '</small>' +
          '</div>' +
          '</button>';
      });
      html += '</div>';

      container.innerHTML = html;
      $('[data-back]', container).addEventListener('click', function () { location.hash = '#/home'; });
      $$('[data-lang]', container).forEach(function (b) {
        b.addEventListener('click', function () {
          location.hash = '#/vocab/' + b.getAttribute('data-lang');
        });
      });
    });

    return container;
  }

  function renderVocab(langCode, catId) {
    var container = document.createElement('section');
    container.className = 'page';
    container.innerHTML = '<div class="quiz-loading"><div class="spinner"></div><p>' + esc(t('quiz.loading') || 'Loading...') + '</p></div>';

    if (!window.ContentRegistry || !ContentRegistry.load) {
      container.innerHTML = '<div class="empty-state"><div class="empty-emoji">📚</div><p>ContentRegistry yüklenemedi.</p><a class="btn btn-primary" href="#/cards">← Categories</a></div>';
      return container;
    }

    var validCodes = getLanguageCodes();
    var lc = langCode;
    if (!lc || (validCodes.length && validCodes.indexOf(lc) === -1)) {
      lc = validCodes[0] || 'english';
    }

    ContentRegistry.load(lc, 'vocabulary').then(function () {
      if (catId) {
        var cat = ContentRegistry.getItem(lc, 'vocabulary', catId);
        if (!cat) {
          container.innerHTML = '<div class="empty-state"><div class="empty-emoji">😕</div><p>Category not found</p><a class="btn btn-primary" href="#/vocab/' + lc + '">← Categories</a></div>';
          return;
        }
        renderVocabCategoryDetail(container, lc, cat);
      } else {
        renderVocabCategoriesInto(container, lc);
      }
    }).catch(function (err) {
      console.error(err);
      container.innerHTML = '<div class="empty-state"><div class="empty-emoji">😕</div><p>No vocabulary for ' + esc(lc) + '</p><a class="btn btn-primary" href="#/cards">← Back</a></div>';
    });

    return container;
  }

  function renderVocabCategoriesInto(container, langCode) {
    var info = langInfo(langCode);
    var cats = ContentRegistry.getList(langCode, 'vocabulary') || [];

    if (!cats.length) {
      container.innerHTML = '<div class="empty-state"><div class="empty-emoji">📚</div><p>No categories</p><a class="btn btn-primary" href="#/home">Back</a></div>';
      return;
    }

    var totalWords = cats.reduce(function (s, c) {
      return s + ((c && c.words && c.words.length) || 0);
    }, 0);

    var html =
      '<div class="page-head">' +
      '<button class="btn-back" data-back type="button">←</button>' +
      '<div class="page-head-text">' +
      '<h1 class="page-title">' + info.flag + ' ' + esc(info.name) + '</h1>' +
      '<p class="page-sub">' + cats.length + ' kategoriýa · ' + totalWords + ' söz</p>' +
      '</div>' +
      '</div>' +
      '<div class="vocab-cat-grid">';

    cats.forEach(function (cat) {
      var wCount = (cat.words && cat.words.length) || 0;
      html +=
        '<button class="vocab-cat-card" data-cat="' + esc(cat.id) + '" type="button">' +
        '<div class="vocab-cat-icon">' + (cat.icon || '📚') + '</div>' +
        '<div class="vocab-cat-info">' +
        '<b>' + esc(cat.name) + '</b>' +
        '<small>' + esc(cat.nameNative || '') + (cat.nameNative ? ' · ' : '') + wCount + '</small>' +
        '</div>' +
        '</button>';
    });

    html += '</div>';
    container.innerHTML = html;

    $('[data-back]', container).addEventListener('click', function () {
      location.hash = '#/learn/' + langCode;
    });
    $$('[data-cat]', container).forEach(function (b) {
      b.addEventListener('click', function () {
        location.hash = '#/vocab/' + langCode + '/' + b.getAttribute('data-cat');
      });
    });
  }

  function renderVocabCategoryDetail(container, langCode, cat) {
    var info = langInfo(langCode);
    var wordList = (cat && cat.words) || [];

    container.innerHTML =
      '<div class="page-head">' +
      '<button class="btn-back" data-back type="button">←</button>' +
      '<div class="page-head-text">' +
      '<h1 class="page-title">' + (cat.icon || '📚') + ' ' + esc(cat.name) + '</h1>' +
      '<p class="page-sub">' + info.flag + ' ' + esc(info.name) + ' · ' + wordList.length + ' söz</p>' +
      '</div>' +
      '</div>' +
      '<div class="vocab-mode-tabs">' +
      '<button class="vocab-mode-tab is-active" data-mode="flashcard" type="button">🎴 Kartlar</button>' +
      '<button class="vocab-mode-tab" data-mode="matching" type="button">🔗 Eşleşdir</button>' +
      '<button class="vocab-mode-tab" data-mode="quiz" type="button">🎯 Synag</button>' +
      '</div>' +
      '<div class="vocab-mode-content" data-content></div>';

    $('[data-back]', container).addEventListener('click', function () {
      location.hash = '#/vocab/' + langCode;
    });

    function switchMode(mode) {
      $$('.vocab-mode-tab', container).forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-mode') === mode);
      });
      var content = $('[data-content]', container);
      content.innerHTML = '';
      if (mode === 'flashcard') VocabFlashcards(langCode, cat, content);
      else if (mode === 'matching') VocabMatching(langCode, cat, content);
      else if (mode === 'quiz') VocabQuiz(langCode, cat, content);
    }

    $$('.vocab-mode-tab', container).forEach(function (b) {
      b.addEventListener('click', function () {
        switchMode(b.getAttribute('data-mode'));
      });
    });

    switchMode('flashcard');
  }

  function VocabFlashcards(langCode, cat, content) {
    if (!cat || !Array.isArray(cat.words) || !cat.words.length) {
      content.innerHTML = '<div class="empty-state"><div class="empty-emoji">📚</div><p>No words in this category</p></div>';
      return;
    }
    var words = shuffle(cat.words.slice());
    var speechLang = langSpeech(langCode);
    var info = langInfo(langCode);
    var idx = 0, known = 0, flipped = false;

    content.innerHTML =
      '<div class="cards-stage">' +
      '<div class="card-progress">' +
      '<span class="card-count">1/' + words.length + '</span>' +
      '<div class="card-bar"><div class="card-bar-fill"></div></div>' +
      '</div>' +
      '<div class="flash-card" data-flipped="0" role="button" tabindex="0">' +
      '<div class="fc-face fc-front">' +
      '<div class="fc-label">' + esc((info.name || 'WORD').toUpperCase()) + '</div>' +
      '<span class="fc-emoji"></span>' +
      '<span class="fc-word"></span>' +
      '<small class="fc-hint">' + esc(t('flashcards.flipHint') || 'Tap to flip') + '</small>' +
      '</div>' +
      '<div class="fc-face fc-back">' +
      '<div class="fc-label">TÜRKMENÇE</div>' +
      '<span class="fc-translation"></span>' +
      '</div>' +
      '</div>' +
      '<div class="card-actions">' +
      '<button class="btn btn-nope" data-nope type="button">' + esc(t('flashcards.dontKnow') || '❌ Bilmiyorum') + '</button>' +
      '<button class="btn btn-know" data-know type="button">' + esc(t('flashcards.know') || '✅ Biliyorum') + '</button>' +
      '</div>' +
      '</div>';

    var card = $('.flash-card', content);
    var wordEl = $('.fc-word', card);
    var emojiEl = $('.fc-emoji', card);
    var transEl = $('.fc-translation', card);
    var countEl = $('.card-count', content);
    var barFill = $('.card-bar-fill', content);

    function paint() {
      var w = words[idx];
      if (!w) return;
      wordEl.textContent = w.en;
      emojiEl.textContent = w.emoji || '📖';
      transEl.textContent = w.tm;
      countEl.textContent = (idx + 1) + '/' + words.length;
      barFill.style.width = (((idx + 1) / words.length) * 100) + '%';
      flipped = false;
      card.setAttribute('data-flipped', '0');
    }

    function flip() {
      flipped = !flipped;
      card.setAttribute('data-flipped', flipped ? '1' : '0');
      if (flipped && words[idx]) speak(words[idx].en, { lang: speechLang });
    }

    function next() {
      idx++;
      if (idx >= words.length) return finish();
      paint();
    }

    function finish() {
      var stage = $('.cards-stage', content);
      stage.innerHTML =
        '<div class="cards-done">' +
        '<div class="empty-emoji">🎉</div>' +
        '<h2>' + esc(t('flashcards.completeTitle') || 'Well done!') + '</h2>' +
        '<p><b>' + known + '</b> / ' + words.length + ' ' + esc(t('flashcards.known') || 'known') + '</p>' +
        '<div class="result-btns">' +
        '<button class="btn btn-primary" data-restart type="button">🔄 ' + esc(t('flashcards.restart') || 'Restart') + '</button>' +
        '<a class="btn btn-ghost" href="#/vocab/' + langCode + '">← Categories</a>' +
        '</div>' +
        '</div>';
      if (known === words.length) confetti(30);
      $('[data-restart]', stage).addEventListener('click', function () {
        VocabFlashcards(langCode, cat, content);
      });
    }

    card.addEventListener('click', flip);
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); }
    });
    $('[data-know]', content).addEventListener('click', function () { known++; next(); });
    $('[data-nope]', content).addEventListener('click', function () { next(); });

    paint();
  }

  function VocabMatching(langCode, cat, content) {
    if (!cat || !Array.isArray(cat.words) || !cat.words.length) {
      content.innerHTML = '<div class="empty-state"><div class="empty-emoji">📚</div><p>No words in this category</p></div>';
      return;
    }
    var speechLang = langSpeech(langCode);
    var allWords = cat.words;
    var pairCount = Math.min(6, allWords.length);
    var round = shuffle(allWords.slice()).slice(0, pairCount);
    var left = round.slice();
    var right = shuffle(round.slice());
    var matched = [];
    var selLeft = null;
    var selRight = null;
    var moves = 0;

    content.innerHTML =
      '<div class="match-wrap">' +
      '<div class="match-stats">' +
      '<span class="match-moves">Moves: 0</span>' +
      '<span class="match-progress">0 / ' + pairCount + '</span>' +
      '</div>' +
      '<div class="match-board">' +
      '<div class="match-col match-left"></div>' +
      '<div class="match-col match-right"></div>' +
      '</div>' +
      '<div class="match-done" hidden>' +
      '<div class="empty-emoji">🎉</div>' +
      '<h2>Completed!</h2>' +
      '<p><b>' + pairCount + '</b> pairs matched</p>' +
      '<div class="result-btns">' +
      '<button class="btn btn-primary" data-restart type="button">🔄 Retry</button>' +
      '<a class="btn btn-ghost" href="#/vocab/' + langCode + '">← Categories</a>' +
      '</div>' +
      '</div>' +
      '</div>';

    function paint() {
      var leftCol = $('.match-left', content);
      var rightCol = $('.match-right', content);
      leftCol.innerHTML = '';
      rightCol.innerHTML = '';

      left.forEach(function (w) {
        var isMatched = matched.indexOf(w.en) !== -1;
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'match-item match-left-item' + (isMatched ? ' is-matched' : '');
        btn.setAttribute('data-id', w.en);
        btn.textContent = w.en;
        btn.disabled = isMatched;
        btn.addEventListener('click', function () { selectLeft(w); });
        leftCol.appendChild(btn);
      });

      right.forEach(function (w) {
        var isMatched = matched.indexOf(w.en) !== -1;
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'match-item match-right-item' + (isMatched ? ' is-matched' : '');
        btn.setAttribute('data-id', w.en);
        btn.textContent = w.tm;
        btn.disabled = isMatched;
        btn.addEventListener('click', function () { selectRight(w); });
        rightCol.appendChild(btn);
      });
    }

    function selectLeft(word) {
      if (selLeft) {
        var prev = $('.match-left-item[data-id="' + CSS.escape(selLeft.en) + '"]', content);
        if (prev) prev.classList.remove('is-selected');
      }
      selLeft = word;
      var el = $('.match-left-item[data-id="' + CSS.escape(word.en) + '"]', content);
      if (el) el.classList.add('is-selected');
      if (selRight) checkMatch();
    }

    function selectRight(word) {
      if (selRight) {
        var prev = $('.match-right-item[data-id="' + CSS.escape(selRight.en) + '"]', content);
        if (prev) prev.classList.remove('is-selected');
      }
      selRight = word;
      var el = $('.match-right-item[data-id="' + CSS.escape(word.en) + '"]', content);
      if (el) el.classList.add('is-selected');
      if (selLeft) checkMatch();
    }

    function checkMatch() {
      moves++;
      $('.match-moves', content).textContent = 'Moves: ' + moves;

      if (selLeft.en === selRight.en) {
        matched.push(selLeft.en);
        speak(selLeft.en, { lang: speechLang });

        var lEl = $('.match-left-item[data-id="' + CSS.escape(selLeft.en) + '"]', content);
        var rEl = $('.match-right-item[data-id="' + CSS.escape(selLeft.en) + '"]', content);

        setTimeout(function () {
          if (lEl) {
            lEl.classList.add('is-matched');
            lEl.classList.remove('is-selected');
            lEl.disabled = true;
          }
          if (rEl) {
            rEl.classList.add('is-matched');
            rEl.classList.remove('is-selected');
            rEl.disabled = true;
          }
          $('.match-progress', content).textContent = matched.length + ' / ' + pairCount;

          selLeft = null;
          selRight = null;

          if (matched.length === pairCount) {
            setTimeout(function () {
              $('.match-board', content).hidden = true;
              $('.match-done', content).hidden = false;
              confetti(20);
            }, 400);
          }
        }, 350);
      } else {
        var lEl2 = $('.match-left-item[data-id="' + CSS.escape(selLeft.en) + '"]', content);
        var rEl2 = $('.match-right-item[data-id="' + CSS.escape(selRight.en) + '"]', content);
        if (lEl2) lEl2.classList.add('is-wrong');
        if (rEl2) rEl2.classList.add('is-wrong');

        setTimeout(function () {
          if (lEl2) lEl2.classList.remove('is-wrong', 'is-selected');
          if (rEl2) rEl2.classList.remove('is-wrong', 'is-selected');
          selLeft = null;
          selRight = null;
        }, 600);
      }
    }

    $('[data-restart]', content).addEventListener('click', function () {
      VocabMatching(langCode, cat, content);
    });

    paint();
  }

  function VocabQuiz(langCode, cat, content) {
    if (!cat || !Array.isArray(cat.words) || !cat.words.length) {
      content.innerHTML = '<div class="empty-state"><div class="empty-emoji">📚</div><p>No words in this category</p></div>';
      return;
    }
    var speechLang = langSpeech(langCode);
    var words = shuffle(cat.words.slice());
    var total = Math.min(words.length, 10);
    var idx = 0;
    var correct = 0;
    var answered = false;

    function paint() {
      if (idx >= total) return finish();

      var q = words[idx];
      var options = [q];
      var pool = cat.words.filter(function (w) { return w.en !== q.en; });
      shuffle(pool).slice(0, 3).forEach(function (w) { options.push(w); });
      options = shuffle(options);

      content.innerHTML =
        '<div class="vocab-quiz">' +
        '<div class="quiz-bar-progress"><div class="quiz-bar-fill" style="width:' + ((idx / total) * 100) + '%"></div></div>' +
        '<div class="quiz-count">' + (idx + 1) + ' / ' + total + '</div>' +
        '<div class="vq-emoji">' + (q.emoji || '📖') + '</div>' +
        '<h2 class="vq-q">' + esc(q.tm) + '</h2>' +
        '<p class="vq-hint">Türkmençesi / karşılığı nedir?</p>' +
        '<div class="vq-options">' +
        options.map(function (o) {
          return '<button class="vq-option" data-en="' + esc(o.en) + '" type="button">' + esc(o.en) + '</button>';
        }).join('') +
        '</div>' +
        '<div class="quiz-fb" hidden></div>' +
        '<button class="quiz-next" type="button" disabled>Next →</button>' +
        '</div>';

      answered = false;

      $$('.vq-option', content).forEach(function (b) {
        b.addEventListener('click', function () { pick(b.getAttribute('data-en')); });
      });

      $('.quiz-next', content).addEventListener('click', next);
    }

    function pick(en) {
      if (answered) return;
      answered = true;

      var q = words[idx];
      var ok = en === q.en;
      if (ok) correct++;

      $$('.vq-option', content).forEach(function (b) {
        b.disabled = true;
        if (b.getAttribute('data-en') === q.en) b.classList.add('is-correct');
        else if (b.getAttribute('data-en') === en) b.classList.add('is-wrong');
      });

      if (ok) speak(q.en, { lang: speechLang });

      var fb = $('.quiz-fb', content);
      fb.hidden = false;
      fb.className = 'quiz-fb ' + (ok ? 'is-ok' : 'is-bad');
      fb.textContent = ok ? '✅ Correct!' : '❌ Wrong — correct: ' + q.en;

      $('.quiz-next', content).disabled = false;
    }

    function next() {
      idx++;
      paint();
    }

    function finish() {
      var p = pct(correct, total);
      content.innerHTML =
        '<div class="result-wrap">' +
        '<div class="result-emoji">' + (p === 100 ? '🏆' : p >= 60 ? '🎉' : '💪') + '</div>' +
        '<h2 class="result-title">Result</h2>' +
        '<div class="result-circle" style="--p:' + p + '%">' +
        '<div class="result-pct">' + p + '%</div>' +
        '</div>' +
        '<div class="result-stats">' +
        '<div class="rs-card"><b class="rs-value ok">' + correct + '</b><small>Correct</small></div>' +
        '<div class="rs-card"><b class="rs-value bad">' + (total - correct) + '</b><small>Wrong</small></div>' +
        '</div>' +
        '<div class="result-btns">' +
        '<button class="btn btn-primary" data-restart type="button">🔄 Retry</button>' +
        '<a class="btn btn-ghost" href="#/vocab/' + langCode + '">← Categories</a>' +
        '</div>' +
        '</div>';

      if (p === 100) confetti(30);
      $('[data-restart]', content).addEventListener('click', function () {
        VocabQuiz(langCode, cat, content);
      });
    }

    paint();
  }

  /* ============================================================
     21) STATS — Dil sekmeleri
     ============================================================ */
  function renderStats() {
    var allLangs = getLanguages();
    if (!allLangs.length) {
      var empty = document.createElement('section');
      empty.className = 'page';
      empty.innerHTML = '<div class="empty-state"><div class="empty-emoji">📊</div><p>No languages loaded</p></div>';
      return empty;
    }

    var validCodes = allLangs.map(function (l) { return l.code; });
    var activeLang = store.get('dp.statsTab', validCodes[0]);
    if (validCodes.indexOf(activeLang) === -1) activeLang = validCodes[0];

    var container = document.createElement('section');
    container.className = 'page';

    var tabsHtml = '<div class="stats-tabs">';
    allLangs.forEach(function (l) {
      tabsHtml +=
        '<button class="stats-tab ' + (activeLang === l.code ? 'is-active' : '') + '" ' +
        'data-stat-tab="' + l.code + '" type="button">' +
        '<span class="stats-tab-flag">' + l.flag + '</span>' +
        '<span class="stats-tab-name">' + l.name + '</span>' +
        '</button>';
    });
    tabsHtml += '</div>';

    container.innerHTML =
      '<div class="page-head">' +
      '<button class="btn-back" data-back type="button">←</button>' +
      '<div class="page-head-text">' +
      '<h1 class="page-title">📊 ' + esc(t('dash.title')) + '</h1>' +
      '<p class="page-sub">' + esc(t('dash.subtitle')) + '</p>' +
      '</div>' +
      '</div>' +
      tabsHtml +
      '<div class="stats-content" data-stats-content></div>';

    $('[data-back]', container).addEventListener('click', function () { location.hash = '#/home'; });

    function paintContent(langCode) {
      var content = $('[data-stats-content]', container);
      content.innerHTML = buildStatsContent(langCode);
    }

    $$('[data-stat-tab]', container).forEach(function (b) {
      b.addEventListener('click', function () {
        var code = b.getAttribute('data-stat-tab');
        store.set('dp.statsTab', code);
        $$('[data-stat-tab]', container).forEach(function (x) {
          x.classList.toggle('is-active', x.getAttribute('data-stat-tab') === code);
        });
        paintContent(code);
      });
    });

    paintContent(activeLang);
    return container;
  }

  function buildStatsContent(langCode) {
    var info = langInfo(langCode);
    var byLevel = getLangStats(langCode);
    var history = langHistory(langCode);
    var avg = langAvg(langCode);
    var quizCount = history.length;

    var tc = 0, tw = 0;
    history.forEach(function (item) {
      tc += item.correct || 0;
      tw += (item.total - item.correct) || 0;
    });
    var tot = tc + tw;
    var pC = pct(tc, tot);
    var pW = pct(tw, tot);

    var html =
      '<div class="stats-lang-header">' +
      '<span class="stats-lang-flag">' + info.flag + '</span>' +
      '<span class="stats-lang-name">' + info.name + '</span>' +
      '</div>' +

      '<div class="stats-grid">' +
      '<div class="stat-box"><b>' + quizCount + '</b><small>' + esc(t('dash.totalQuizzes')) + '</small></div>' +
      '<div class="stat-box"><b>' + avg + '%</b><small>' + esc(t('dash.avgScore')) + '</small></div>' +
      '<div class="stat-box ok"><b>' + tc + '</b><small>' + esc(t('dash.correctAnswers')) + '</small></div>' +
      '<div class="stat-box bad"><b>' + tw + '</b><small>' + esc(t('dash.wrongAnswers')) + '</small></div>' +
      '</div>' +

      '<div class="panel">' +
      '<h3 class="panel-title">' + esc(t('dash.byLevel')) + '</h3>' +
      '<div class="bar-list">';

    LEVELS.forEach(function (lv) {
      var ls = byLevel[lv] || { best: 0 };
      html +=
        '<div class="bar-row">' +
        '<span class="bar-code">' + lv.toUpperCase() + '</span>' +
        '<div class="bar-track"><div class="bar-fill" style="width:' + (ls.best || 0) + '%"></div></div>' +
        '<span class="bar-val">' + (ls.best || 0) + '%</span>' +
        '</div>';
    });

    html +=
      '</div>' +
      '</div>' +

      '<div class="panel">' +
      '<h3 class="panel-title">' + esc(t('dash.distribution')) + '</h3>' +
      '<div class="dist-bar">' +
      '<div class="dist-ok" style="width:' + pC + '%"></div>' +
      '<div class="dist-bad" style="width:' + pW + '%"></div>' +
      '</div>' +
      '<div class="dist-legend">' +
      '<span><i class="dot ok"></i> ' + esc(t('dash.legend.correct')) + ' · ' + tc + '</span>' +
      '<span><i class="dot bad"></i> ' + esc(t('dash.legend.wrong')) + ' · ' + tw + '</span>' +
      '</div>' +
      '</div>';

    if (history.length) {
      html +=
        '<div class="panel">' +
        '<h3 class="panel-title">' + esc(t('history.title')) + '</h3>' +
        '<div class="history-list">';
      history.forEach(function (row) {
        var cls = row.pct >= 80 ? 'ok' : row.pct >= 50 ? 'mid' : 'bad';
        html +=
          '<div class="history-item">' +
          '<span class="history-lvl">' + info.flag + ' ' + (row.level || '—').toUpperCase() + '</span>' +
          '<span class="history-date">' + new Date(row.date).toLocaleDateString() + '</span>' +
          '<span class="history-score ' + cls + '">' + row.pct + '%</span>' +
          '</div>';
      });
      html += '</div></div>';
    } else {
      html +=
        '<div class="empty-state" style="padding: var(--s-5)">' +
        '<div class="empty-emoji">📭</div>' +
        '<p>' + esc(t('history.empty')) + '</p>' +
        '<a class="btn btn-primary" href="#/learn/' + langCode + '">' +
        esc(t('common.start') || 'Başla') + ' →' +
        '</a>' +
        '</div>';
    }

    return html;
  }

  /* ============================================================
     22) SETTINGS
     ============================================================ */
  function renderSettings() {
    var container = document.createElement('section');
    container.className = 'page';

    var accents = [
      { id: 'violet', color: '#6366f1' },
      { id: 'teal', color: '#06b6d4' },
      { id: 'rose', color: '#ec4899' },
      { id: 'amber', color: '#f59e0b' },
      { id: 'blue', color: '#3b82f6' }
    ];

    var uiLangs = [
      { code: 'tm', label: 'TM' }, { code: 'en', label: 'EN' },
      { code: 'ru', label: 'RU' }, { code: 'tr', label: 'TR' }
    ];

    var html =
      '<div class="page-head">' +
      '<button class="btn-back" data-back type="button">←</button>' +
      '<div class="page-head-text">' +
      '<h1 class="page-title">⚙️ ' + esc(t('settings.title')) + '</h1>' +
      '<p class="page-sub">' + esc(t('settings.subtitle')) + '</p>' +
      '</div>' +
      '</div>' +

      '<div class="panel">' +
      '<h3 class="panel-title">' + esc(t('settings.appearance')) + '</h3>' +

      '<div class="setting-row">' +
      '<div class="setting-label"><b>' + esc(t('settings.theme')) + '</b></div>' +
      '<div class="segmented" data-set="theme">' +
      '<button data-val="dark" class="' + (theme === 'dark' ? 'is-active' : '') + '">' + esc(t('settings.dark')) + '</button>' +
      '<button data-val="light" class="' + (theme === 'light' ? 'is-active' : '') + '">' + esc(t('settings.light')) + '</button>' +
      '</div>' +
      '</div>' +

      '<div class="setting-row">' +
      '<div class="setting-label"><b>' + esc(t('settings.accent')) + '</b></div>' +
      '<div class="accent-swatches">';

    accents.forEach(function (a) {
      html += '<button class="swatch ' + (accent === a.id ? 'is-active' : '') + '" ' +
        'data-accent-val="' + a.id + '" style="--sw:' + a.color + '"></button>';
    });

    html +=
      '</div>' +
      '</div>' +

      '<div class="setting-row">' +
      '<div class="setting-label"><b>' + esc(t('settings.language')) + '</b></div>' +
      '<div class="segmented" data-set="lang">';

    uiLangs.forEach(function (l) {
      html += '<button data-val="' + l.code + '" class="' + (lang === l.code ? 'is-active' : '') + '">' + l.label + '</button>';
    });

    html +=
      '</div>' +
      '</div>' +
      '</div>' +

      '<div class="panel">' +
      '<h3 class="panel-title">' + esc(t('settings.data')) + '</h3>' +
      '<div class="setting-row">' +
      '<div class="setting-label"><b>' + esc(t('settings.reset')) + '</b><small>' + esc(t('settings.resetDesc')) + '</small></div>' +
      '<button class="btn btn-danger" data-reset type="button">' + esc(t('settings.reset')) + '</button>' +
      '</div>' +
      '</div>';

    container.innerHTML = html;
    $('[data-back]', container).addEventListener('click', function () { location.hash = '#/home'; });

    $$('[data-set="theme"] button', container).forEach(function (b) {
      b.addEventListener('click', function () {
        theme = b.getAttribute('data-val');
        store.set('dp.theme', theme);
        document.documentElement.setAttribute('data-theme', theme);
        $$('[data-set="theme"] button', container).forEach(function (x) {
          x.classList.toggle('is-active', x.getAttribute('data-val') === theme);
        });
      });
    });

    $$('[data-accent-val]', container).forEach(function (b) {
      b.addEventListener('click', function () {
        accent = b.getAttribute('data-accent-val');
        store.set('dp.accent', accent);
        document.documentElement.setAttribute('data-accent', accent);
        $$('[data-accent-val]', container).forEach(function (x) {
          x.classList.toggle('is-active', x.getAttribute('data-accent-val') === accent);
        });
      });
    });

    $$('[data-set="lang"] button', container).forEach(function (b) {
      b.addEventListener('click', function () {
        lang = b.getAttribute('data-val');
        store.set('dp.lang', lang);
        document.documentElement.setAttribute('lang', lang);
        renderApp();
      });
    });

    $('[data-reset]', container).addEventListener('click', function () {
      modal({
        title: t('modal.reset.title'),
        text: t('modal.reset.text'),
        confirmText: t('modal.confirm'),
        cancelText: t('modal.cancel'),
        danger: true
      }).then(function (ok) {
        if (!ok) return;
        State = JSON.parse(JSON.stringify(DEFAULT_STATE));
        saveState();
        toast(t('toast.resetDone'));
        renderApp();
      });
    });

    return container;
  }

  /* ============================================================
     23) ROUTER
     ============================================================ */
  function parseRoute() {
    var raw = location.hash.replace(/^#\/?/, '') || 'home';
    var parts = raw.split('?')[0].split('/').filter(Boolean);
    return {
      name: parts[0] || 'home',
      param: parts[1] || null,
      param2: parts[2] || null
    };
  }

  function renderApp() {
    var route = parseRoute();
    var app = document.getElementById('app');
    if (!app) return;

    stopSpeech();
    app.innerHTML = '';
    app.appendChild(renderHeader());

    var main = document.createElement('main');
    main.className = 'app-main';

    var page;
    try {
      switch (route.name) {
        case 'learn': page = renderLearn(route.param); break;
        case 'quiz': page = renderQuiz(route.param || 'a1', route.param2); break;
        case 'alphabet': page = renderAlphabet(route.param); break;
        case 'cards': page = renderCards(); break;
        case 'vocab': page = renderVocab(route.param, route.param2); break;
        case 'listening': page = renderListening(route.param, route.param2); break;
        case 'blanks': page = renderBlanks(route.param, route.param2); break;
        case 'sentences': page = renderSentences(route.param, route.param2); break;
        case 'dialogues': page = renderDialogues(route.param, route.param2); break;
        case 'phrases': page = renderPhrases(route.param, route.param2); break;
        case 'grammar': page = renderGrammar(route.param, route.param2); break;
        case 'stats': page = renderStats(); break;
        case 'settings': page = renderSettings(); break;
        case 'mistakes': page = renderMistakes(); break;
        case 'quick': page = renderQuick(); break;
        default: page = renderHome();
      }
    } catch (e) {
      console.error('Render error:', e);
      page = document.createElement('div');
      page.innerHTML = '<p style="padding:20px;color:red">Error: ' + esc(e.message) + '</p>';
    }

    main.appendChild(page);
    app.appendChild(main);
    app.appendChild(renderNav(route.name));
    window.scrollTo(0, 0);
  }

  /* ============================================================
     24) INIT
     ============================================================ */
  function init() {
    console.log('🚀 APP.JS v5.1 LOADED');

    var ready = window.LANGUAGES_LOADED || Promise.resolve();
    var initialized = false;

    ready.then(function () {
      initialized = true;
      var count = window.LanguageRegistry ? LanguageRegistry.count() : 0;
      console.log('Diller yüklendi:', count);

      if (!location.hash || location.hash === '#') location.hash = '#/home';
      renderApp();

      var boot = document.getElementById('boot-screen');
      if (boot) {
        boot.classList.add('is-hidden');
        setTimeout(function () { if (boot.parentNode) boot.parentNode.removeChild(boot); }, 600);
      }
    });

    window.addEventListener('hashchange', function () {
      if (initialized) renderApp();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  /* ============================================================
     25) GLOBAL DEBUG
     ============================================================ */
  window.DP = {
    version: '5.1',
    state: function () { return State; },
    go: function (h) { location.hash = h; },
    reset: function () {
      State = JSON.parse(JSON.stringify(DEFAULT_STATE));
      saveState();
      renderApp();
    },
    langStats: function (code) { return getLangStats(code); },
    languages: function () { return getLanguages(); },
    render: renderApp
  };
})();