/* Baseline Lab (GitHub Pages版) — client JS
 * お気に入り・履歴は IndexedDB に保存（この端末・ブラウザのみ、サーバー同期なし）。
 * デモ・対応判定の関数は Muse 版サイトから再利用したもの。
 */
(function () {
  'use strict';
  var FEATURE_MIN = window.__FEATURE_MIN__ || {};

  /* ---------- IndexedDB: library ---------- */
  var DB_NAME = 'baseline-lab';
  var DB_VERSION = 1;
  var dbPromise = null;
  function openDb() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise(function (resolve, reject) {
      var req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = function () {
        if (!req.result.objectStoreNames.contains('kv')) req.result.createObjectStore('kv');
      };
      req.onsuccess = function () { resolve(req.result); };
      req.onerror = function () { reject(req.error); };
    });
    return dbPromise;
  }
  function kvGet(key) {
    return openDb().then(function (db) {
      return new Promise(function (resolve) {
        var tx = db.transaction('kv', 'readonly');
        var r = tx.objectStore('kv').get(key);
        r.onsuccess = function () { resolve(r.result == null ? null : r.result); };
        r.onerror = function () { resolve(null); };
      });
    }).catch(function () { return null; });
  }
  function kvSet(key, value) {
    return openDb().then(function (db) {
      return new Promise(function (resolve) {
        var tx = db.transaction('kv', 'readwrite');
        tx.objectStore('kv').put(value, key);
        tx.oncomplete = function () { resolve(true); };
        tx.onerror = function () { resolve(false); };
      });
    }).catch(function () { return false; });
  }
  var favs = {};       // id -> timestamp
  var history = [];    // [{type:'feature'|'release', id, title, ts}]
  var libReady = kvGet('favorites').then(function (v) { favs = v || {}; return kvGet('history'); })
    .then(function (v) { history = Array.isArray(v) ? v : []; updateFavUI(); renderLibrary(); applyFeatureFilter(); })
    .catch(function () {});

  function saveFavs() { return kvSet('favorites', favs); }
  function saveHistory() { return kvSet('history', history); }

  function updateFavUI() {
    var n = Object.keys(favs).length;
    var badge = document.getElementById('fav-count');
    if (badge) { badge.hidden = n === 0; badge.textContent = String(n); }
    document.querySelectorAll('[data-fav]').forEach(function (btn) {
      var on = !!favs[btn.getAttribute('data-fav')];
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      var label = btn.querySelector('.fav-label');
      if (label) label.textContent = on ? 'お気に入り済み' : 'お気に入り';
    });
  }
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-fav]');
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    var id = btn.getAttribute('data-fav');
    if (favs[id]) delete favs[id]; else favs[id] = Date.now();
    saveFavs().then(updateFavUI).then(renderLibrary).then(applyFeatureFilter);
  });

  function recordHistory(type, id, title) {
    history = history.filter(function (h) { return !(h.type === type && h.id === id); });
    history.unshift({ type: type, id: id, title: title, ts: Date.now() });
    history = history.slice(0, 50);
    saveHistory().then(renderLibrary);
  }
  // 履歴を記録（機能ページ・リリースページ）
  document.addEventListener('DOMContentLoaded', function () {
    var feat = document.querySelector('article[data-feature-id]');
    if (feat) {
      var id = feat.getAttribute('data-feature-id');
      recordHistory('feature', id, (FEATURE_MIN[id] && FEATURE_MIN[id].name) || document.title);
    } else {
      var m = location.pathname.match(/\/releases\/([^/]+)\//);
      if (m) {
        var h1 = document.querySelector('h1');
        recordHistory('release', m[1], h1 ? h1.textContent.trim() : m[1]);
      }
    }
  });

  function renderLibrary() {
    var favWrap = document.getElementById('lib-favs');
    if (favWrap) {
      var ids = Object.keys(favs).sort(function (a, b) { return favs[b] - favs[a]; });
      if (!ids.length) {
        favWrap.innerHTML = '<p class="lib-empty">お気に入りはまだありません。機能ページや機能一覧の星ボタンから追加できます。</p>';
      } else {
        favWrap.innerHTML = ids.map(function (id) {
          var f = FEATURE_MIN[id];
          if (!f) return '';
          var base = location.pathname.replace(/\/library\/index\.html$/, '/');
          return '<a class="fcard" href="' + base + 'features/' + id + '/index.html"><div class="fcard-top"><div><div class="fname">'
            + escHtml(f.name) + '</div><div class="fmeta">' + escHtml(f.cat) + ' ・ ' + escHtml(f.period || '') + '</div></div></div>'
            + '<p class="fdesc">' + escHtml(f.tagline || '') + '</p></a>';
        }).join('');
      }
    }
    var histWrap = document.getElementById('lib-history');
    if (histWrap) {
      if (!history.length) {
        histWrap.innerHTML = '<p class="lib-empty">最近見たページはまだありません。</p>';
      } else {
        var base = location.pathname.replace(/\/library\/index\.html$/, '/');
        histWrap.innerHTML = history.map(function (h, i) {
          var href = h.type === 'feature' ? base + 'features/' + h.id + '/index.html' : base + 'releases/' + h.id + '/index.html';
          return '<div class="hist-row"><a href="' + href + '">' + escHtml(h.title) + '</a>'
            + '<span class="hist-meta">' + new Date(h.ts).toLocaleString('ja-JP') + '</span>'
            + '<button type="button" class="icon-btn" data-hist-del="' + i + '" aria-label="履歴を削除">×</button></div>';
        }).join('');
      }
    }
    if (window.lucide && typeof lucide.createIcons === 'function') lucide.createIcons();
  }
  function escHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  document.addEventListener('click', function (e) {
    var del = e.target.closest('[data-hist-del]');
    if (del) {
      history.splice(+del.getAttribute('data-hist-del'), 1);
      saveHistory().then(renderLibrary);
    }
    if (e.target.closest('#lib-clear-history')) {
      history = [];
      saveHistory().then(renderLibrary);
    }
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('#lib-export')) return;
    var blob = new Blob([JSON.stringify({ favorites: favs, history: history }, null, 2)], { type: 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'baseline-lab-library.json';
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  });
  document.addEventListener('change', function (e) {
    if (e.target.id !== 'lib-import') return;
    var file = e.target.files && e.target.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var data = JSON.parse(reader.result);
        if (data.favorites) favs = data.favorites;
        if (Array.isArray(data.history)) history = data.history;
        Promise.all([saveFavs(), saveHistory()]).then(function () { updateFavUI(); renderLibrary(); applyFeatureFilter(); });
      } catch (err) { alert('JSONの読み込みに失敗しました。'); }
    };
    reader.readAsText(file);
  });

  /* ---------- 共有（URLを含む） ---------- */
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-share]');
    if (!btn) return;
    var title = btn.getAttribute('data-title') || document.title;
    var text = btn.getAttribute('data-text') || '';
    var url = location.href;
    var orig = btn.innerHTML;
    function done(label) {
      btn.innerHTML = label;
      setTimeout(function () { btn.innerHTML = orig; if (window.lucide) lucide.createIcons(); }, 2000);
    }
    if (navigator.share) {
      navigator.share({ title: title, text: text, url: url }).catch(function () { /* キャンセル時は無視 */ });
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(title + '\n' + text + '\n' + url).then(function () { done('コピーしました'); }, function () { legacyCopy(title, text, url, done); });
    } else {
      legacyCopy(title, text, url, done);
    }
  });
  function legacyCopy(title, text, url, done) {
    var ta = document.createElement('textarea');
    ta.value = title + '\n' + text + '\n' + url;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); done('コピーしました'); } catch (err) { done('コピーできませんでした'); }
    ta.remove();
  }

  /* ---------- コピー（ソースコード） ---------- */
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-copy]');
    if (!btn) return;
    var pre = document.getElementById('code-' + btn.getAttribute('data-copy'));
    if (!pre) return;
    var text = pre.textContent;
    var orig = btn.innerHTML;
    function done(label) {
      btn.innerHTML = label;
      setTimeout(function () { btn.innerHTML = orig; if (window.lucide) lucide.createIcons(); }, 1500);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done('コピーしました'); }, function () { done('コピーできませんでした'); });
    }
  });

  /* ---------- 対応判定・デモ ---------- */
  function mountAll() {
    document.querySelectorAll('[data-live-badge]').forEach(function (el) {
      var id = el.getAttribute('data-feature-id');
      var ok = false;
      try { ok = detect(id); } catch (err) { ok = false; }
      el.textContent = ok ? 'このブラウザ: 対応' : 'このブラウザ: 未対応';
      el.classList.add(ok ? 'live-ok' : 'live-no');
    });
    document.querySelectorAll('[data-live-detail]').forEach(function (el) {
      var id = el.getAttribute('data-feature-id');
      var ok = false;
      try { ok = detect(id); } catch (err) { ok = false; }
      el.textContent = ok ? 'このブラウザでは利用できます。' : 'このブラウザではまだ利用できません。';
    });
    document.querySelectorAll('[data-detect-method]').forEach(function (el) {
      var id = el.getAttribute('data-feature-id');
      if (typeof DETECT_METHOD !== 'undefined' && DETECT_METHOD[id]) {
        el.textContent = '判定方法: ' + DETECT_METHOD[id];
      }
    });
    document.querySelectorAll('[data-demo]').forEach(function (stage) {
      var id = stage.getAttribute('data-demo');
      var ok = false;
      try { ok = detect(id); } catch (err) { ok = false; }
      try { mountDemo({ id: id }, stage, ok); } catch (err) {
        stage.innerHTML = '<p style="color:var(--muted)">デモの表示中にエラーが発生しました。</p>';
      }
    });
    if (window.lucide && typeof lucide.createIcons === 'function') lucide.createIcons();
  }

  /* ---------- フィルタ ---------- */
  function applyFeatureFilter() {
    var grid = document.getElementById('feature-grid');
    if (!grid) return;
    var q = (document.getElementById('filter-q') || {}).value || '';
    var cat = (document.getElementById('filter-cat') || {}).value || '';
    var st = (document.getElementById('filter-status') || {}).value || '';
    var br = (document.getElementById('filter-browser') || {}).value || '';
    var favOnly = document.getElementById('filter-fav') && document.getElementById('filter-fav').checked;
    var n = 0;
    grid.querySelectorAll('.fcard').forEach(function (card) {
      var ok = true;
      if (q && card.getAttribute('data-name').toLowerCase().indexOf(q.toLowerCase()) < 0 && card.textContent.toLowerCase().indexOf(q.toLowerCase()) < 0) ok = false;
      if (cat && card.getAttribute('data-cat') !== cat) ok = false;
      if (st && card.getAttribute('data-status') !== st) ok = false;
      if (favOnly && !favs[card.getAttribute('data-id')]) ok = false;
      // ブラウザ絞り込みは対応ドット（support）では判定できないため、カード内の表示から判定しない。
      // ここではブラウザ選択時は全件表示（将来の拡張用に値を保持）。
      void br;
      card.style.display = ok ? '' : 'none';
      if (ok) n++;
    });
    var rc = document.getElementById('result-count');
    if (rc) rc.textContent = n + '件';
  }
  ['filter-q', 'filter-cat', 'filter-status', 'filter-browser', 'filter-fav'].forEach(function (id) {
    document.addEventListener('input', function (e) { if (e.target.id === id) applyFeatureFilter(); });
    document.addEventListener('change', function (e) { if (e.target.id === id) applyFeatureFilter(); });
  });
  document.addEventListener('input', function (e) {
    if (e.target.id === 'matrix-q') {
      var q = e.target.value.toLowerCase();
      document.querySelectorAll('#matrix-body tr').forEach(function (tr) {
        tr.style.display = tr.getAttribute('data-name').toLowerCase().indexOf(q) >= 0 ? '' : 'none';
      });
    }
    if (e.target.id === 'matrix-status') {
      var st = e.target.value;
      document.querySelectorAll('#matrix-body tr').forEach(function (tr) {
        tr.style.display = !st || tr.getAttribute('data-status') === st ? '' : 'none';
      });
    }
  });
  document.addEventListener('change', function (e) {
    if (e.target.classList && e.target.classList.contains('tl-filter')) {
      var on = {};
      document.querySelectorAll('.tl-filter').forEach(function (cb) { on[cb.value] = cb.checked; });
      document.querySelectorAll('.rtl-item').forEach(function (it) {
        it.style.display = on[it.getAttribute('data-browser')] ? '' : 'none';
      });
    }
  });

  /* ---------- スクロール進捗 ---------- */
  window.addEventListener('scroll', function () {
    var bar = document.querySelector('.scroll-progress');
    if (!bar) return;
    var h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + '%';
  }, { passive: true });

  document.addEventListener('DOMContentLoaded', function () {
    mountAll();
    applyFeatureFilter();
    if (window.lucide && typeof lucide.createIcons === 'function') lucide.createIcons();
  });
  if (document.readyState !== 'loading') { mountAll(); applyFeatureFilter(); }
})();
