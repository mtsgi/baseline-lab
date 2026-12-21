// Baseline Lab — SSG build script (GitHub Pages版)
// Generates real HTML pages from data.json (extracted from the Muse site's
// verified dataset: 185 releases / 187 features, 2023-01 to 2026-12).
// No content is invented here: every feature, release, date and note comes
// from data.json. Run: node build.js  ->  dist/
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = __dirname;
const DIST = path.join(ROOT, 'dist');
const SITE_URL = 'https://mtsgi.github.io/baseline-lab';
// data/ は 100KB 未満のチャンクに分割してある（GitHub への1ファイル書き込みの上限対策）。
// 内容は data.json と同一で、ここでマージする。
function loadJson(p) { return JSON.parse(fs.readFileSync(path.join(ROOT, 'data', p), 'utf8')); }
const DATA = {
  BROWSERS: loadJson('browsers.json'),
  CATEGORIES: loadJson('categories.json'),
  RELEASES: loadJson('releases.json'),
  FEATURES: [...loadJson('features-1.json'), ...loadJson('features-2.json'), ...loadJson('features-3.json')],
  CHANGELOG: loadJson('changelog.json'),
  REF_LINKS: loadJson('ref-links.json'),
  NOTE_FEATURE_KEYS: loadJson('note-feature-keys.json'),
};
const { BROWSERS, CATEGORIES, RELEASES, FEATURES, CHANGELOG, REF_LINKS, NOTE_FEATURE_KEYS } = DATA;
const FB = Object.fromEntries(FEATURES.map(f => [f.id, f]));
const RB = {};
for (const r of RELEASES) RB[r.browser + '-' + r.version] = r;

// Icon maps (reused verbatim from the Muse site)
function loadRaw(name) {
  const code = fs.readFileSync(path.join(ROOT, 'src/raw', name), 'utf8');
  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext(code, ctx);
  return ctx;
}
const LUCIDE = loadRaw('LUCIDE_ICONS.js').LUCIDE_ICONS;
const CAT_ICONS = loadRaw('CAT_ICONS.js').CAT_ICONS;
const FEATURE_ICONS = loadRaw('FEATURE_ICONS.js').FEATURE_ICONS;
const SIMPLE_ICONS = loadRaw('SIMPLE_ICONS.js').SIMPLE_ICONS;

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function icon(name, cls) {
  return '<i data-lucide="' + (LUCIDE[name] || 'info') + '" class="ic' + (cls ? ' ' + cls : '') + '" aria-hidden="true"></i>';
}
function browserIcon(b, small) {
  return '<span class="browser-ic' + (small ? ' sm' : '') + '" style="background:' + BROWSERS[b].color + '" aria-hidden="true">'
    + '<svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="' + SIMPLE_ICONS[b] + '"/></svg></span>';
}
function featureIcon(f) {
  return '<span class="ficon" data-cat="' + esc(f.cat) + '" aria-hidden="true">' + icon(FEATURE_ICONS[f.id] || CAT_ICONS[f.cat] || 'sparkle') + '</span>';
}
function statusBadge(f) {
  if (f.status === 'baseline') return '<span class="badge baseline">' + icon('checkCircle') + 'Baseline</span>';
  if (f.status === 'experimental') return '<span class="badge exp">' + icon('flask') + '実験的</span>';
  return '<span class="badge limited">' + icon('half') + '限定対応</span>';
}
function statusLabel(f) {
  return f.status === 'baseline' ? 'Baseline' : f.status === 'experimental' ? '実験的' : '限定対応';
}
function supportDots(f) {
  return '<div class="sup-dots">' + Object.keys(BROWSERS).map(b => {
    const v = f.support[b];
    const unknown = v === '未確認';
    return '<span class="' + (v && !unknown ? '' : 'no') + '"><i style="background:' + BROWSERS[b].color + '"></i>' + BROWSERS[b].short + ' ' + (v ? esc(v) : '—')
      + '<span class="' + (v && !unknown ? 'yes-ic' : 'no-ic') + '">' + icon(unknown ? 'half' : (v ? 'check' : 'x')) + '</span></span>';
  }).join('') + '</div>';
}
function fmtDate(d) {
  if (!d) return '';
  const p = d.split('-');
  return p.length === 3 ? p[0] + '年' + (+p[1]) + '月' + (+p[2]) + '日' : d;
}
function relFor(depth) { return depth === 0 ? '' : '../'.repeat(depth); }

function layout(opts) {
  // opts: {title, desc, rel, nav, body, extraHead, path, ogType, isHome}
  // path: canonical path relative to SITE_URL ('' = top page)
  const rel = opts.rel;
  const desc = opts.desc || 'Baseline Lab — Chrome・Edge・Firefox・Safariの新機能を、実際にブラウザで試せるインタラクティブデモとソースコードで学べるカタログ。';
  const titleFull = opts.title + ' | Baseline Lab';
  const canonical = SITE_URL + '/' + (opts.path || '');
  const ogType = opts.ogType || 'article';
  const ld = opts.isHome
    ? { '@context': 'https://schema.org', '@graph': [
        { '@type': 'WebSite', name: 'Baseline Lab', url: SITE_URL + '/' },
        { '@type': 'WebPage', name: titleFull, url: canonical, description: desc, inLanguage: 'ja' } ] }
    : { '@context': 'https://schema.org', '@type': 'WebPage', name: titleFull, url: canonical, description: desc, inLanguage: 'ja' };
  const ldJson = JSON.stringify(ld).replace(/</g, '\u003c');
  return '<!doctype html>\n<html lang="ja">\n<head>\n<meta charset="utf-8">\n'
    + '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
    + '<meta name="color-scheme" content="light dark">\n'
    + '<meta name="description" content="' + esc(desc) + '">\n'
    + '<link rel="canonical" href="' + esc(canonical) + '">\n'
    + '<meta property="og:title" content="' + esc(titleFull) + '">\n'
    + '<meta property="og:description" content="' + esc(desc) + '">\n'
    + '<meta property="og:url" content="' + esc(canonical) + '">\n'
    + '<meta property="og:type" content="' + ogType + '">\n'
    + '<meta property="og:site_name" content="Baseline Lab">\n'
    + '<meta name="twitter:card" content="summary">\n'
    + '<meta name="twitter:title" content="' + esc(titleFull) + '">\n'
    + '<meta name="twitter:description" content="' + esc(desc) + '">\n'
    + '<script type="application/ld+json">' + ldJson + '</script>\n'
    + '<link rel="icon" href="data:,">\n<title>' + esc(titleFull) + '</title>\n'
    + '<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link rel="preconnect" href="https://unpkg.com">\n'
    + '<link href="https://fonts.googleapis.com/css2?family=Zen+Kaku+Gothic+New:wght@500;700;900&family=JetBrains+Mono:wght@400;600;700&display=swap" rel="stylesheet">\n'
    + '<link rel="stylesheet" href="' + rel + 'assets/style.css">\n'
    + (opts.extraHead || '')
    + '</head>\n<body>\n<div class="scroll-progress" aria-hidden="true"></div>\n'
    + '<header class="site"><div class="wrap header-in">\n'
    + '<a class="brand" href="' + rel + 'index.html">' + icon('globe') + '<span class="dots" aria-hidden="true"><i style="background:var(--chrome)"></i><i style="background:var(--edge)"></i><i style="background:var(--firefox)"></i><i style="background:var(--safari)"></i></span>Baseline Lab</a>\n'
    + '<nav class="main" id="main-nav" aria-label="メインナビゲーション">\n'
    + '<a href="' + rel + 'index.html"' + (opts.nav === 'home' ? ' aria-current="page"' : '') + '>' + icon('home') + 'トップ</a>\n'
    + '<a href="' + rel + 'features/index.html"' + (opts.nav === 'features' ? ' aria-current="page"' : '') + '>' + icon('grid') + '機能一覧</a>\n'
    + '<a href="' + rel + 'library/index.html"' + (opts.nav === 'library' ? ' aria-current="page"' : '') + '>' + icon('bookmark') + 'ライブラリ<span class="nav-count" id="fav-count" hidden>0</span></a>\n'
    + '<a href="' + rel + 'browsers/index.html"' + (opts.nav === 'browsers' ? ' aria-current="page"' : '') + '>' + icon('globe') + 'ブラウザ別</a>\n'
    + '<a href="' + rel + 'timeline/index.html"' + (opts.nav === 'timeline' ? ' aria-current="page"' : '') + '>' + icon('milestone') + 'タイムライン</a>\n'
    + '<a href="' + rel + 'matrix/index.html"' + (opts.nav === 'matrix' ? ' aria-current="page"' : '') + '>' + icon('table') + '対応マトリクス</a>\n'
    + '<a href="' + rel + 'history/index.html"' + (opts.nav === 'history' ? ' aria-current="page"' : '') + '>' + icon('history') + '更新履歴</a>\n'
    + '</nav>\n</div></header>\n<main class="wrap main" id="main">\n'
    + opts.body
    + '\n</main>\n<footer class="wrap"><p>Baseline Lab — Chrome・Edge・Firefox・Safariの新機能デモカタログ。掲載内容は各ブラウザの公式リリースノートに基づきます。</p>\n'
    + '<p>アイコン: <a href="https://lucide.dev/">Lucide</a>（ISC License）／ブラウザロゴ: <a href="https://simpleicons.org/">Simple Icons</a>（CC0 1.0）</p>\n'
    + '<p><a href="' + rel + 'history/index.html">更新履歴</a> ・ <a href="' + rel + 'features/index.html">機能一覧</a> ・ <a href="' + rel + 'matrix/index.html">対応マトリクス</a></p></footer>\n'
    + '<script src="https://unpkg.com/lucide@1.94.0/dist/umd/lucide.min.js"></script>\n'
    + '<script src="' + rel + 'assets/app.js" defer></script>\n'
    + '</body>\n</html>\n';
}
function writeFile(relPath, content) {
  const p = path.join(DIST, relPath);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, content, 'utf8');
}
function featureUrl(id, rel) { return rel + 'features/' + id + '/index.html'; }
function releaseUrl(r, rel) { return rel + 'releases/' + r.browser + '-' + r.version + '/index.html'; }
function releaseSlug(r) { return r.browser + '-' + r.version; }
function releasesForFeature(id) {
  return RELEASES.filter(r => (r.features || []).includes(id));
}
// notes内のキーワードから個別ページへリンク（notesの文言は削らず残す）
function noteHtml(note) {
  let out = esc(note);
  const links = [];
  for (const [fid, keys] of Object.entries(NOTE_FEATURE_KEYS)) {
    for (const k of keys) {
      if (note.includes(k) && FB[fid]) { links.push(fid); break; }
    }
  }
  if (links.length) {
    out += ' <span class="rel-note-links">' + links.map(fid =>
      '<a href="{REL}features/' + fid + '/index.html">' + esc(FB[fid].name) + 'のページへ</a>').join(' ') + '</span>';
  }
  return out;
}
function favButton(id, big) {
  return '<button type="button" class="fav-btn' + (big ? ' fav-btn-lg' : '') + '" data-fav="' + esc(id) + '" aria-label="お気に入りに追加／解除">' + icon('star') + '<span class="fav-label">お気に入り</span></button>';
}
function shareButton(title, text) {
  return '<button type="button" class="share-btn" data-share data-title="' + esc(title) + '" data-text="' + esc(text) + '">' + icon('external') + '共有する</button>';
}
function featureCard(f, rel) {
  return '<a class="fcard" href="' + featureUrl(f.id, rel) + '" data-id="' + esc(f.id) + '" data-cat="' + esc(f.cat) + '" data-status="' + esc(f.status) + '" data-name="' + esc(f.name) + '">'
    + '<div class="fcard-top">' + featureIcon(f) + '<div><div class="fname">' + esc(f.name) + '</div>'
    + '<div class="fmeta">' + esc(f.cat) + ' ・ ' + esc(f.period || '') + '</div></div>'
    + '<span class="fav-wrap">' + favButton(f.id, false) + '</span></div>'
    + '<p class="fdesc">' + esc(f.tagline || f.summary) + '</p>'
    + '<div class="fcard-foot">' + statusBadge(f) + supportDots(f) + '</div></a>';
}

// ---- feature page ----
function featurePage(f, rel) {
  const rels = releasesForFeature(f.id);
  const refs = REF_LINKS[f.id] || {};
  const refRows = [];
  (f.links || []).forEach(([label, url]) => {
    refRows.push('<div class="ref-row"><span class="ref-src">' + icon('external') + '</span><a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(label) + '</a></div>');
  });
  if (refs.mdn) refRows.push('<div class="ref-row"><span class="ref-src mdn">MDN</span><a href="' + esc(refs.mdn[1]) + '" target="_blank" rel="noopener">' + esc(refs.mdn[0]) + '</a></div>');
  if (refs.webdev) refRows.push('<div class="ref-row"><span class="ref-src webdev">web.dev</span><a href="' + esc(refs.webdev[1]) + '" target="_blank" rel="noopener">' + esc(refs.webdev[0]) + '</a></div>');
  if (!refRows.length) refRows.push('<p class="ref-unknown">参考リンクは未確認です。</p>');
  const supportRows = Object.keys(BROWSERS).map(b =>
    '<tr><th>' + browserIcon(b, true) + ' ' + esc(BROWSERS[b].name) + '</th><td>' + (f.support[b] ? esc(f.support[b]) : '—') + '</td></tr>').join('');
  const body =
    '<nav class="crumbs"><a href="' + rel + 'index.html">トップ</a> / <a href="' + rel + 'features/index.html">機能一覧</a> / ' + esc(f.name) + '</nav>\n'
    + '<article class="detail" data-feature-id="' + esc(f.id) + '">\n'
    + '<div class="detail-top">' + featureIcon(f) + '<div><h1>' + esc(f.name) + '</h1><p class="lead">' + esc(f.tagline || '') + '</p>'
    + '<div class="badges">' + statusBadge(f) + ' <span class="badge live-box" data-live-badge data-feature-id="' + esc(f.id) + '">対応判定中…</span></div></div>'
    + '<div class="detail-actions">' + favButton(f.id, true) + ' ' + shareButton(f.name + ' — Baseline Lab', f.tagline || f.summary) + '</div></div>\n'
    + '<div class="detail-grid"><div>\n'
    + '<section class="panel"><h2>' + icon('info') + '概要</h2><p>' + esc(f.summary) + '</p></section>\n'
    + '<section class="panel"><h2>' + icon('lightbulb') + '何が便利になるのか</h2><ul>' + (f.benefit || []).map(b => '<li>' + esc(b) + '</li>').join('') + '</ul></section>\n'
    + '<section class="panel"><h2>' + icon('swap') + '従来の方法との違い</h2><p>' + esc(f.vs || '') + '</p></section>\n'
    + '<section class="panel"><h2>' + icon('play') + 'ライブデモ</h2><div class="stage" id="demo-stage" data-demo="' + esc(f.id) + '"><p style="color:var(--muted)">デモを読み込んでいます…</p></div></section>\n'
    + '<section class="panel"><h2>' + icon('code') + 'ソースコード</h2><div class="codeblock"><button type="button" class="copy-btn" data-copy="' + esc(f.id) + '">' + icon('copy') + 'コピー</button><pre id="code-' + esc(f.id) + '"><code>' + esc(f.code || '') + '</code></pre></div></section>\n'
    + '</div><div class="side">\n'
    + '<section class="panel"><h2>' + icon('globe') + 'ブラウザ対応</h2><table class="support-table">' + supportRows + '</table>'
    + (f.baseline ? '<p class="note-box">' + esc(f.baseline) + '</p>' : '') + '</section>\n'
    + '<section class="panel"><h2>' + icon('check') + 'このブラウザでの対応判定</h2><p class="live-box" data-live-detail data-feature-id="' + esc(f.id) + '">判定中…</p>'
    + '<p class="hint" data-detect-method data-feature-id="' + esc(f.id) + '"></p></section>\n'
    + '<section class="panel"><h2>' + icon('book') + '参考リンク（MDN / web.dev）</h2><div class="ref-list">' + refRows.join('') + '</div></section>\n'
    + '<section class="panel"><h2>' + icon('milestone') + '関連リリース</h2><ul class="rel-list">' + rels.map(r =>
        '<li><a href="' + releaseUrl(r, rel) + '">' + esc(BROWSERS[r.browser].short) + ' ' + esc(r.version) + '（' + fmtDate(r.date) + '）</a></li>').join('') + '</ul></section>\n'
    + '</div></div></article>\n';
  return layout({ title: f.name, desc: f.tagline || f.summary, rel, nav: 'features', body, path: 'features/' + f.id + '/' });
}

// ---- release page ----
function releasePage(r, rel) {
  const B = BROWSERS[r.browser];
  const sib = RELEASES.filter(x => x.browser === r.browser);
  const idx = sib.findIndex(x => x.version === r.version);
  const prev = idx > 0 ? sib[idx - 1] : null;
  const next = idx >= 0 && idx < sib.length - 1 ? sib[idx + 1] : null;
  const samePeriod = RELEASES.filter(x => x.date === r.date && !(x.browser === r.browser && x.version === r.version));
  const feats = (r.features || []).map(id => FB[id]).filter(Boolean);
  const notes = (r.notes || []).map(n => '<li>' + noteHtml(n).replaceAll('{REL}', rel) + '</li>').join('');
  const featCards = feats.map(f =>
    '<div class="rel-feat"><div class="rel-feat-top">' + featureIcon(f) + '<div><a class="rel-feat-tag" href="' + featureUrl(f.id, rel) + '">' + esc(f.name) + '</a>'
    + '<p>' + esc(f.tagline || f.summary) + '</p></div>' + statusBadge(f) + '</div>'
    + '<div class="rel-feat-actions"><a class="btn" href="' + featureUrl(f.id, rel) + '">' + icon('play') + 'デモを見る</a></div></div>').join('');
  const body =
    '<nav class="crumbs"><a href="' + rel + 'index.html">トップ</a> / <a href="' + rel + 'browsers/index.html">ブラウザ別</a> / <a href="' + rel + 'browsers/' + r.browser + '/index.html">' + esc(B.name) + '</a> / ' + esc(r.version) + '</nav>\n'
    + '<article class="detail">\n'
    + '<div class="detail-top">' + browserIcon(r.browser) + '<div><h1>' + esc(B.name) + ' ' + esc(r.version) + '</h1>'
    + '<p class="lead">' + fmtDate(r.date) + ' リリース' + (r.build ? ' ・ ビルド ' + esc(r.build) : '') + '</p>'
    + '<p>' + esc(B.highlight) + '</p></div>'
    + '<div class="detail-actions">' + shareButton(B.name + ' ' + r.version + ' — Baseline Lab', B.name + ' ' + r.version + '（' + fmtDate(r.date) + '）の新機能') + '</div></div>\n'
    + '<div class="rel-stats"><span class="rel-stat">' + icon('sparkles') + '個別ページのある機能 ' + feats.length + '件</span>'
    + '<span class="rel-stat">' + icon('list') + '変更点 ' + (r.notes || []).length + '件</span>'
    + '<span class="rel-stat">' + icon('calendar') + fmtDate(r.date) + '</span></div>\n'
    + '<section class="panel"><h2>' + icon('sparkles') + '注目ポイント</h2>'
    + (feats.length ? '<div class="rel-feat-list">' + featCards + '</div>' : '<p>このリリースで個別ページのある機能はありません。変更点の一覧をご覧ください。</p>') + '</section>\n'
    + '<section class="panel"><h2>' + icon('list') + '変更点（公式リリースノートより、省略なし）</h2><ul class="rel-notes">' + notes + '</ul></section>\n'
    + '<section class="panel"><h2>' + icon('globe') + '公式リリースノート</h2><p><a href="' + esc(r.url) + '" target="_blank" rel="noopener">' + icon('external') + esc(r.urlLabel || r.url) + '</a></p></section>\n'
    + (samePeriod.length ? '<section class="panel"><h2>' + icon('calendar') + '同時期の他ブラウザリリース</h2><ul class="rel-list">' + samePeriod.map(x =>
        '<li><a href="' + releaseUrl(x, rel) + '">' + esc(BROWSERS[x.browser].short) + ' ' + esc(x.version) + '（' + fmtDate(x.date) + '）</a></li>').join('') + '</ul></section>' : '')
    + '<nav class="rel-nav">'
    + (prev ? '<a class="rel-nav-card" href="' + releaseUrl(prev, rel) + '"><span class="rel-nav-label">← 前のリリース</span><span class="rel-nav-title">' + esc(B.short) + ' ' + esc(prev.version) + '</span><span class="rel-nav-meta">' + fmtDate(prev.date) + '</span></a>' : '<span></span>')
    + (next ? '<a class="rel-nav-card" href="' + releaseUrl(next, rel) + '"><span class="rel-nav-label">次のリリース →</span><span class="rel-nav-title">' + esc(B.short) + ' ' + esc(next.version) + '</span><span class="rel-nav-meta">' + fmtDate(next.date) + '</span></a>' : '<span></span>')
    + '</nav></article>\n';
  return layout({ title: B.name + ' ' + r.version, desc: B.name + ' ' + r.version + '（' + fmtDate(r.date) + '）の新機能と変更点', rel, nav: 'browsers', body, path: 'releases/' + releaseSlug(r) + '/' });
}

// ---- home ----
function homePage(rel) {
  const byDate = [...RELEASES].sort((a, b) => b.date.localeCompare(a.date));
  const latest = byDate.slice(0, 8);
  const recent = [...FEATURES].sort((a, b) => (b.added || '').localeCompare(a.added || '')).slice(0, 12);
  const counts = { baseline: FEATURES.filter(f => f.status === 'baseline').length, limited: FEATURES.filter(f => f.status === 'limited').length, experimental: FEATURES.filter(f => f.status === 'experimental').length };
  const body =
    '<section class="hero"><h1>Baseline Lab</h1><p class="lead">Chrome・Edge・Firefox・Safariの新機能を、実際にブラウザで試せるインタラクティブデモとソースコードで学べるカタログ。2023年1月から2026年12月までの安定版リリースに基づく。</p>'
    + '<div class="stats">'
    + '<div class="stat"><span class="stat-ic">' + icon('sparkles') + '</span><b>' + FEATURES.length + '</b><span>機能</span></div>'
    + '<div class="stat"><span class="stat-ic">' + icon('milestone') + '</span><b>' + RELEASES.length + '</b><span>リリース</span></div>'
    + '<div class="stat"><span class="stat-ic">' + icon('checkCircle') + '</span><b>' + counts.baseline + '</b><span>Baseline</span></div>'
    + '<div class="stat"><span class="stat-ic">' + icon('half') + '</span><b>' + counts.limited + '</b><span>限定対応</span></div>'
    + '</div></section>\n'
    + '<section><div class="sec-head">' + icon('globe') + '<h2>ブラウザ別 最新版</h2></div><div class="browser-grid">'
    + Object.keys(BROWSERS).map(b => {
        const B = BROWSERS[b];
        return '<a class="bcard" href="' + rel + 'browsers/' + b + '/index.html"><div class="btop">' + browserIcon(b) + '<div><div class="bname">' + esc(B.name) + '</div><div class="bdate">' + icon('calendar', 'sm') + fmtDate(B.latestDate) + ' リリース</div></div></div><div class="bver">' + esc(B.latest) + '</div><p class="bhigh">' + esc(B.highlight) + '</p></a>';
      }).join('') + '</div></section>\n'
    + '<section><div class="sec-head">' + icon('milestone') + '<h2>最新のリリース</h2><a href="' + rel + 'timeline/index.html">タイムラインを見る →</a></div><div class="fgrid">'
    + latest.map(r => '<a class="fcard" href="' + releaseUrl(r, rel) + '"><div class="fcard-top">' + browserIcon(r.browser) + '<div><div class="fname">' + esc(BROWSERS[r.browser].short) + ' ' + esc(r.version) + '</div><div class="fmeta">' + fmtDate(r.date) + '</div></div></div><p class="fdesc">' + esc((r.notes || [])[0] || '') + '</p></a>').join('')
    + '</div></section>\n'
    + '<section><div class="sec-head">' + icon('sparkles') + '<h2>最近追加された機能</h2><a href="' + rel + 'features/index.html">機能一覧を見る →</a></div><div class="fgrid">'
    + recent.map(f => featureCard(f, rel)).join('') + '</div></section>\n'
    + '<section><div class="sec-head">' + icon('bookmark') + '<h2>ライブラリ</h2></div><p>お気に入りにした機能と、最近見たページはこの端末・ブラウザに保存されます（IndexedDB）。<a href="' + rel + 'library/index.html">ライブラリを開く →</a></p></section>\n';
  return layout({ title: 'Webブラウザ新機能デモ', desc: 'Chrome・Edge・Firefox・Safariの新機能を、実際にブラウザで試せるインタラクティブデモとソースコードで学べるカタログ。2023年1月から2026年12月までの安定版リリースに基づく。', rel, nav: 'home', body, path: '', ogType: 'website', isHome: true });
}

// ---- features list ----
function featuresListPage(rel) {
  const body =
    '<h1>機能一覧</h1><p class="lead">全' + FEATURES.length + '件。検索・カテゴリ・対応状況で絞り込めます。星ボタンでお気に入りに追加できます。</p>\n'
    + '<div class="filters" id="feature-filters"><input type="search" id="filter-q" placeholder="機能名・キーワードで検索" aria-label="機能名で検索">\n'
    + '<select id="filter-cat" aria-label="カテゴリ"><option value="">すべてのカテゴリ</option>' + CATEGORIES.map(c => '<option>' + esc(c) + '</option>').join('') + '</select>\n'
    + '<select id="filter-status" aria-label="対応状況"><option value="">すべての対応状況</option><option value="baseline">Baseline</option><option value="limited">限定対応</option><option value="experimental">実験的</option></select>\n'
    + '<select id="filter-browser" aria-label="対応ブラウザ"><option value="">すべてのブラウザ</option>' + Object.keys(BROWSERS).map(b => '<option value="' + b + '">' + esc(BROWSERS[b].short) + '</option>').join('') + '</select>\n'
    + '<label class="chip"><input type="checkbox" id="filter-fav"> お気に入りのみ</label></div>\n'
    + '<p class="result-count" id="result-count"></p>\n'
    + '<div class="fgrid" id="feature-grid">' + FEATURES.map(f => featureCard(f, rel)).join('') + '</div>\n';
  return layout({ title: '機能一覧', desc: 'Baseline Labの全' + FEATURES.length + '件のWebプラットフォーム機能。カテゴリ・対応状況・ブラウザで絞り込めます。', rel, nav: 'features', body, path: 'features/' });
}

// ---- browsers ----
function browsersPage(rel) {
  const body = '<h1>ブラウザ別</h1><p class="lead">各ブラウザのリリース履歴です。</p><div class="browser-grid">'
    + Object.keys(BROWSERS).map(b => {
        const B = BROWSERS[b];
        const n = RELEASES.filter(r => r.browser === b).length;
        return '<a class="bcard" href="' + rel + 'browsers/' + b + '/index.html"><div class="btop">' + browserIcon(b) + '<div><div class="bname">' + esc(B.name) + '</div><div class="bdate">' + icon('calendar', 'sm') + '最新 ' + esc(B.latest) + '（' + fmtDate(B.latestDate) + '）</div></div></div><p class="bhigh">' + esc(B.highlight) + '</p><p>' + n + 'リリース</p></a>';
      }).join('') + '</div>';
  return layout({ title: 'ブラウザ別', desc: 'Chrome・Edge・Firefox・Safariのリリース履歴。', rel, nav: 'browsers', body, path: 'browsers/' });
}
function browserPage(b, rel) {
  const B = BROWSERS[b];
  const list = RELEASES.filter(r => r.browser === b).sort((x, y) => y.date.localeCompare(x.date));
  const body = '<nav class="crumbs"><a href="' + rel + 'index.html">トップ</a> / <a href="' + rel + 'browsers/index.html">ブラウザ別</a> / ' + esc(B.name) + '</nav>\n'
    + '<h1>' + browserIcon(b) + ' ' + esc(B.name) + '</h1><p class="lead">最新安定版 ' + esc(B.latest) + '（' + fmtDate(B.latestDate) + '）。全' + list.length + 'リリース。</p><p>' + esc(B.highlight) + '</p>\n'
    + '<div class="fgrid">' + list.map(r =>
        '<a class="fcard" href="' + releaseUrl(r, rel) + '"><div class="fcard-top"><div><div class="fname">' + esc(B.short) + ' ' + esc(r.version) + '</div><div class="fmeta">' + fmtDate(r.date) + '</div></div></div><p class="fdesc">' + esc((r.notes || [])[0] || '') + '</p><p class="fmeta">個別ページのある機能 ' + (r.features || []).length + '件 ・ 変更点 ' + (r.notes || []).length + '件</p></a>').join('') + '</div>';
  return layout({ title: B.name, desc: B.name + 'のリリース履歴（最新 ' + B.latest + '）。', rel, nav: 'browsers', body, path: 'browsers/' + b + '/' });
}

// ---- matrix ----
function matrixPage(rel) {
  const rows = FEATURES.map(f =>
    '<tr data-cat="' + esc(f.cat) + '" data-status="' + esc(f.status) + '" data-name="' + esc(f.name) + '"><th><a href="' + featureUrl(f.id, rel) + '">' + esc(f.name) + '</a><br><small>' + esc(f.cat) + ' ・ ' + statusLabel(f) + '</small></th>'
    + Object.keys(BROWSERS).map(b => '<td class="mcell">' + (f.support[b] ? esc(f.support[b]) : '—') + '</td>').join('') + '</tr>').join('');
  const body = '<h1>対応マトリクス</h1><p class="lead">全' + FEATURES.length + '件のブラウザ別対応状況です。セルは各ブラウザで対応した最初のバージョンです。</p>\n'
    + '<div class="filters"><input type="search" id="matrix-q" placeholder="機能名で検索" aria-label="機能名で検索">'
    + '<select id="matrix-status" aria-label="対応状況"><option value="">すべての対応状況</option><option value="baseline">Baseline</option><option value="limited">限定対応</option><option value="experimental">実験的</option></select></div>\n'
    + '<div class="panel matrix-wrap"><table class="matrix"><thead><tr><th>機能</th>' + Object.keys(BROWSERS).map(b => '<th>' + browserIcon(b, true) + ' ' + esc(BROWSERS[b].short) + '</th>').join('') + '</tr></thead><tbody id="matrix-body">' + rows + '</tbody></table></div>';
  return layout({ title: '対応マトリクス', desc: '全' + FEATURES.length + '件のブラウザ別対応状況を比較できます。', rel, nav: 'matrix', body, path: 'matrix/' });
}

// ---- timeline ----
function timelinePage(rel) {
  const byMonth = {};
  [...RELEASES].sort((a, b) => b.date.localeCompare(a.date)).forEach(r => {
    const m = r.date.slice(0, 7);
    (byMonth[m] = byMonth[m] || []).push(r);
  });
  const months = Object.keys(byMonth).sort().reverse();
  const body = '<h1>リリースタイムライン</h1><p class="lead">全' + RELEASES.length + 'リリースを日付順に並べました。</p>\n'
    + '<div class="filters">' + Object.keys(BROWSERS).map(b => '<label class="chip"><input type="checkbox" class="tl-filter" value="' + b + '" checked> ' + esc(BROWSERS[b].short) + '</label>').join('') + '</div>\n'
    + months.map(m => '<section><div class="tl-month"><h2>' + m.replace('-', '年') + '月</h2></div><div class="rtimeline">' + byMonth[m].map(r =>
        '<div class="rtl-item" data-browser="' + r.browser + '"><a class="rtl-card" href="' + releaseUrl(r, rel) + '"><span class="rtl-dot" style="background:' + BROWSERS[r.browser].color + '"></span><span class="rtl-ver" style="background:' + BROWSERS[r.browser].color + '">' + esc(BROWSERS[r.browser].short) + ' ' + esc(r.version) + '</span><span class="rtl-date">' + fmtDate(r.date) + '</span><span class="rtl-feats">' + esc(((r.notes || [])[0]) || '') + '</span></a></div>').join('') + '</div></section>').join('');
  return layout({ title: 'リリースタイムライン', desc: 'Chrome・Edge・Firefox・Safariの全' + RELEASES.length + 'リリースを日付順に並べたタイムライン。', rel, nav: 'timeline', body, path: 'timeline/' });
}

// ---- history ----
function historyPage(rel) {
  const body = '<h1>更新履歴</h1><p class="lead">サイトの更新履歴です。量産分は2026年の更新としてではなく、もとのリリース月の過去エントリとして入れています。</p>\n'
    + CHANGELOG.map(c => '<section class="panel"><h2>' + fmtDate(c.date) + ' — ' + esc(c.title) + '</h2><ul>' + (c.items || []).map(i => '<li>' + esc(i) + '</li>').join('') + '</ul></section>').join('');
  return layout({ title: '更新履歴', desc: 'Baseline Labの更新履歴。', rel, nav: 'history', body, path: 'history/' });
}

// ---- library ----
function libraryPage(rel) {
  const body = '<h1>ライブラリ</h1><p class="lead">お気に入りと最近見たページは、この端末・ブラウザのIndexedDBに保存されます。他の端末とは共有されません。</p>\n'
    + '<div class="lib-tools"><button type="button" class="btn" id="lib-export">' + icon('download') + 'JSONで書き出す</button> '
    + '<label class="btn file-btn">' + icon('upload') + 'JSONから読み込む<input type="file" id="lib-import" accept="application/json" hidden></label> '
    + '<button type="button" class="btn" id="lib-clear-history">' + icon('trash') + '履歴をすべて消去</button></div>\n'
    + '<section><div class="sec-head">' + icon('star') + '<h2>お気に入り</h2></div><div class="fgrid" id="lib-favs"><p class="lib-empty">お気に入りはまだありません。機能ページや機能一覧の星ボタンから追加できます。</p></div></section>\n'
    + '<section><div class="sec-head">' + icon('history') + '<h2>最近見たページ</h2></div><div class="hist-list" id="lib-history"><p class="lib-empty">最近見たページはまだありません。</p></div></section>\n';
  return layout({ title: 'ライブラリ', desc: 'お気に入りと最近見たページ。この端末・ブラウザに保存されます。', rel, nav: 'library', body, path: 'library/' });
}

// ---- build ----
function main() {
  fs.rmSync(DIST, { recursive: true, force: true });
  fs.mkdirSync(DIST, { recursive: true });
  let pages = 0;
  const today = new Date().toISOString().slice(0, 10);
  const sitemap = [];
  const put = (p, html, lastmod) => { writeFile(p, html); pages++; if (lastmod) sitemap.push({ loc: p.replace(/\/index\.html$/, '/').replace(/^index\.html$/, ''), lastmod }); };

  put('index.html', homePage(''), today);
  put('features/index.html', featuresListPage('../'), today);
  put('browsers/index.html', browsersPage('../'), today);
  put('matrix/index.html', matrixPage('../'), today);
  put('timeline/index.html', timelinePage('../'), today);
  put('history/index.html', historyPage('../'), today);
  put('library/index.html', libraryPage('../'), today);
  for (const b of Object.keys(BROWSERS)) put('browsers/' + b + '/index.html', browserPage(b, '../../'), BROWSERS[b].latestDate || today);
  for (const f of FEATURES) put('features/' + f.id + '/index.html', featurePage(f, '../../'), f.added || today);
  for (const r of RELEASES) put('releases/' + releaseSlug(r) + '/index.html', releasePage(r, '../../'), r.date || today);
  put('404.html', layout({ title: 'ページが見つかりません', desc: 'Baseline Lab', rel: '', nav: '', body: '<h1>ページが見つかりません</h1><p>お探しのページは存在しません。<a href="index.html">トップへ戻る</a></p>', path: '404.html' }));

  // assets: CSS (verbatim from the Muse site + small SSG additions)
  const css = fs.readFileSync(path.join(ROOT, 'src/raw/style.css'), 'utf8')
    + '\n/* SSG additions */\n@view-transition { navigation: auto; }\n.hist-meta{margin-left:auto;color:var(--muted);font-size:.85rem}\n.file-btn input{display:none}\n';
  writeFile('assets/style.css', css);

  // assets: data (for reference / future use)
  writeFile('assets/data.json', JSON.stringify({ browsers: BROWSERS, categories: CATEGORIES, releases: RELEASES, features: FEATURES, changelog: CHANGELOG }, null, 1));

  // assets: app.js = reused demo/detect helpers + FEATURE_MIN + client app
  const rawParts = ['fn_esc.js', 'fn_icon.js', 'fn_refreshIcons.js', 'fn_probeStyle.js', 'fn_unsupportedNote.js', 'fn_mountDemo.js', 'fn_featureIcon.js', 'fn_browserIcon.js',
    'LUCIDE_ICONS.js', 'CAT_ICONS.js', 'FEATURE_ICONS.js', 'SIMPLE_ICONS.js', 'DETECT.js', 'DETECT_METHOD.js', 'demos-a.js', 'demos-b.js', 'demos-c.js']
    .map(f => fs.readFileSync(path.join(ROOT, 'src/raw', f), 'utf8')).join('\n')
    + '\nvar DEMOS = Object.assign({}, DEMOS_A, DEMOS_B, DEMOS_C);\n';
  const detectFn = 'var detectCache={};\nfunction detect(id){ if(!(id in detectCache)){ try{ detectCache[id]=!!DETECT[id](); }catch(e){ detectCache[id]=false; } } return detectCache[id]; }\n';
  const featureMin = 'window.__FEATURE_MIN__=' + JSON.stringify(Object.fromEntries(FEATURES.map(f => [f.id, { name: f.name, cat: f.cat, status: f.status, period: f.period, tagline: f.tagline }])), null, 0) + ';\n';
  const clientApp = fs.readFileSync(path.join(ROOT, 'src/app.js'), 'utf8');
  writeFile('assets/app.js', rawParts + '\n' + detectFn + featureMin + clientApp);

  // GitHub Actions workflow (build -> Pages; Pages itself is NOT enabled yet)
  // NOTE: workflow + README live at the repo root, NOT in dist/.
  const workflow = 'name: Deploy to GitHub Pages\n\n'
    + 'on:\n  push:\n    branches: [master]\n  workflow_dispatch:\n\n'
    + 'permissions:\n  contents: read\n  pages: write\n  id-token: write\n\n'
    + 'concurrency:\n  group: pages\n  cancel-in-progress: false\n\n'
    + 'jobs:\n  deploy:\n    environment:\n      name: github-pages\n      url: ${{ steps.deployment.outputs.page_url }}\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: "20"\n      - name: Build SSG site\n        run: node build.js\n      - uses: actions/configure-pages@v5\n      - uses: actions/upload-pages-artifact@v3\n        with:\n          path: dist\n      - id: deployment\n        uses: actions/deploy-pages@v4\n';
  fs.mkdirSync(path.join(ROOT, '.github/workflows'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, '.github/workflows/deploy.yml'), workflow);

  // sitemap.xml (404.html is excluded) + robots.txt
  const sitemapXml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + sitemap.map(u => '  <url><loc>' + SITE_URL + '/' + u.loc + '</loc><lastmod>' + u.lastmod + '</lastmod></url>').join('\n')
    + '\n</urlset>\n';
  writeFile('sitemap.xml', sitemapXml);
  writeFile('robots.txt', 'User-agent: *\nAllow: /\n\nSitemap: ' + SITE_URL + '/sitemap.xml\n');

  writeFile('.nojekyll', '');
  fs.writeFileSync(path.join(ROOT, 'README.md'), '# Baseline Lab (GitHub Pages版)\n\n'
    + 'Chrome・Edge・Firefox・Safariの新機能を、実際にブラウザで試せるインタラクティブデモとソースコードで学べるカタログ。\n\n'
    + '- 掲載範囲: 2023年1月〜2026年12月の安定版リリース（' + RELEASES.length + 'リリース / ' + FEATURES.length + '機能）\n'
    + '- SSG: `node build.js` で `dist/` に実在のHTMLを生成します（`/features/<id>/`、`/releases/<browser>-<version>/`）。\n'
    + '- お気に入り・履歴はIndexedDBに保存（この端末・ブラウザのみ、サーバー同期なし）。JSONの書き出し／読み込みもできます。\n'
    + '- 共有ボタンはWeb Share APIを使い、未対応時はURLを含めてコピーします。\n'
    + '- UIアイコン: Lucide（ISC License）／ブラウザロゴ: Simple Icons（CC0 1.0）\n'
    + '- デプロイ: `.github/workflows/deploy.yml` がpush時にビルドしてGitHub Pagesへデプロイします。\n'
    + '  ※ このリポジトリは非公開のため、Pagesの有効化はまだ行っていません。有効化するまでは公開されません。\n'
    + '- 内容の出典: 各ブラウザの公式リリースノート。公式リリースノートの変更点（notes）は省略せず掲載しています。\n');

  console.log(JSON.stringify({
    pages,
    features: FEATURES.length,
    releases: RELEASES.length,
    featurePages: FEATURES.length,
    releasePages: RELEASES.length,
    changelogEntries: CHANGELOG.length,
    totalNotes: RELEASES.reduce((n, r) => n + (r.notes || []).length, 0)
  }, null, 2));
}
main();
