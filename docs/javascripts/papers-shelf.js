/* AI 论文索引 · 站点脚本 */
(function () {
  function init() {

const jsonEl = document.getElementById('papers-json');
if (!jsonEl) return;
const grid = document.getElementById('grid');
if (!grid) return;

const DATA = JSON.parse(jsonEl.textContent);
const BY = Object.fromEntries(DATA.map(p => [p.id, p]));
/** 旧时间线/书签编号 → WB id（勿用 number 字段直查，B01≠WB-B01） */
const LEGACY_QUERY_ID = {
  B01: 'WB-A01', B02: 'WB-B01', B03: 'WB-B02', B04: 'WB-E01',
  B06: 'WB-D02', B08: 'WB-B05', B09: 'WB-A09', B11: 'WB-A12',
  B14: 'WB-A22', B15: 'WB-A26', F12: 'WB-E03',
};
function resolvePaperId(raw) {
  if (!raw) return null;
  const u = String(raw).trim().toUpperCase();
  if (BY[u]) return u;
  const legacy = LEGACY_QUERY_ID[u];
  if (legacy && BY[legacy]) return legacy;
  const wb = u.startsWith('WB-') ? u : 'WB-' + u;
  if (BY[wb]) return wb;
  return null;
}
/* 来源页（如 ai-timeline）：从时间线深链进入时，关闭介绍后自动返回该页。 */
const FROM = new URLSearchParams(location.search).get('from');
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g,
  c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const cards = [...grid.querySelectorAll('.card')];
const countEl = document.getElementById('count');
const emptyEl = document.getElementById('empty');
const SHOT = {};
cards.forEach(c => { SHOT[c.dataset.id] = c.querySelector('.shot').innerHTML; });

function svgEsc(s) {
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function chunkText(text, size, maxLines) {
  text = String(text || '').trim();
  if (!text) return [''];
  const out = [];
  for (let i = 0; i < Math.min(text.length, size * maxLines); i += size) out.push(text.slice(i, i + size));
  return out.length ? out : [''];
}
function buildThumbSvg(p) {
  const accent = svgEsc(p.color || '#546E7A');
  const venue = svgEsc((p.venue || 'Paper').slice(0, 38));
  const yr = svgEsc(String(p.year || ''));
  let titleSrc = (p.en || p.zh || '').trim();
  const lines = chunkText(titleSrc, 34, 2);
  let yTitle = 72;
  let titleNodes = '';
  lines.forEach(line => {
    titleNodes += `<text class="p-title" x="24" y="${yTitle}">${svgEsc(line)}</text>`;
    yTitle += 15;
  });
  const zh = svgEsc((p.zh || '').slice(0, 22));
  let authors = (p.authors || '').trim();
  if (authors.indexOf('作者信息见原论文') >= 0) authors = (p.org || '').slice(0, 48);
  const au = svgEsc(authors.slice(0, 58));
  const yMeta = yTitle + 4;
  const figY = yMeta + 22;
  const bars = [210, 235, 185, 220, 165].map((w, i) =>
    `<rect class="p-bar" x="24" y="${figY + 128 + i * 9}" width="${w}" height="5" rx="1"/>`
  ).join('');
  return `<svg class="thumb-svg" viewBox="0 0 300 424" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">` +
    `<rect class="p-bg" width="300" height="424"/>` +
    `<line class="p-rule" x1="24" y1="44" x2="276" y2="44"/>` +
    `<text class="p-venue" x="24" y="34" fill="${accent}">${venue}</text>` +
    `<text class="p-yr" x="276" y="34" text-anchor="end">${yr}</text>` +
    titleNodes +
    `<text class="p-zh" x="24" y="${yMeta}">${zh}</text>` +
    `<text class="p-au" x="24" y="${yMeta + 14}">${au}</text>` +
    `<rect class="p-fig" x="24" y="${figY}" width="252" height="112" rx="3"/>` +
    bars + `</svg>`;
}
function citeHtml(p) {
  const cls = (p.crank || 0) >= 4 ? 'cite hot' : 'cite';
  return `<span class="${cls}">${esc(p.citations || '')}</span>`;
}
function upgradePlaceholderShots() {
  cards.forEach(c => {
    const shot = c.querySelector('.shot');
    if (!shot || !shot.classList.contains('paper-placeholder')) return;
    const p = BY[c.dataset.id];
    if (!p) return;
    shot.classList.remove('paper-placeholder');
    shot.innerHTML = buildThumbSvg(p) + citeHtml(p);
    SHOT[c.dataset.id] = shot.innerHTML;
  });
}
upgradePlaceholderShots();

let state = { field: 'all', kind: 'all', country: 'all', org: 'all', q: '' };
let ORDER = [], NAV = { prev: null, next: null };

function apply() {
  const q = state.q.trim().toLowerCase();
  let list = cards.filter(c => {
    const d = c.dataset;
    if (state.field !== 'all' && d.field !== state.field) return false;
    if (state.kind !== 'all' && d.kind !== state.kind) return false;
    if (state.country !== 'all' && d.country !== state.country) return false;
    if (state.org !== 'all' && d.org !== state.org) return false;
    if (!q) return true;
    const p = BY[d.id];
    return (p.id + ' ' + p.zh + ' ' + p.en + ' ' + p.venue + ' ' + p.org + ' ' + p.country + ' ' +
            p.field + ' ' + p.kind + ' ' + p.authors).toLowerCase().includes(q);
  });
  list.sort((a, b) => {
    const pa = BY[a.dataset.id], pb = BY[b.dataset.id];
    if (sortKey === 'cite') return (pb.crank || 0) - (pa.crank || 0) || pb.year - pa.year;
    if (sortKey === 'id') return pa.id.localeCompare(pb.id);
    return pa.year - pb.year || pa.id.localeCompare(pb.id);
  });
  /* 不再重建 DOM：原来每次筛选都 grid.innerHTML='' 再全量 appendChild，
     285 张卡会触发整页重排。改成直接切 display + 用 order 控制排序。 */
  const visible = new Set(list.map(c => c.dataset.id));
  list.forEach((c, i) => { c.style.order = i; });
  cards.forEach(c => { c.style.display = visible.has(c.dataset.id) ? '' : 'none'; });
  countEl.innerHTML = '<b>' + list.length + '</b> / ' + DATA.length + ' 篇';
  if (emptyEl) emptyEl.style.display = list.length ? 'none' : 'block';
  ORDER = list.map(c => BY[c.dataset.id]);
  const on = new Set(list.map(c => c.dataset.id));
  document.querySelectorAll('.tl-dot').forEach(d => {
    d.style.opacity = on.has(d.dataset.id) ? '' : '.18';
  });
}

function bindGroup(group, key) {
  document.querySelectorAll('.sitem[data-group="' + group + '"]').forEach(b => {
    b.addEventListener('click', () => {
      document.querySelectorAll('.sitem[data-group="' + group + '"]').forEach(x => x.classList.remove('on'));
      b.classList.add('on');
      state[key] = b.dataset.value;
      apply();
    });
  });
}
['field', 'kind', 'country', 'org'].forEach(g => bindGroup(g, g));

const qEl = document.getElementById('q');
/* 输入防抖 120ms：原来每敲一个字都全量重排一次 */
let qTimer = 0;
qEl.addEventListener('input', e => {
  const v = e.target.value;
  clearTimeout(qTimer);
  qTimer = setTimeout(() => { state.q = v; apply(); }, 120);
});
document.addEventListener('keydown', e => {
  if (e.key === '/' && document.activeElement !== qEl) { e.preventDefault(); qEl.focus(); }
});
const sortEl = document.getElementById('sort');
let sortKey = 'year';
sortEl.addEventListener('change', e => { sortKey = e.target.value; apply(); });

/* ---------- 弹窗 ---------- */
const scrim = document.getElementById('scrim'), sheet = document.getElementById('sheet');
const enc = encodeURIComponent;
function linkRow(cls, k, label, url) {
  return '<a class="ln ' + cls + '" href="' + url + '" target="_blank" rel="noopener"><b>' + k + '</b>' + label + '</a>';
}
function open(id) {
  const p = BY[id]; if (!p) return;
  const byYear = (a, b) => a.year - b.year || a.id.localeCompare(b.id);
  let list = ORDER.length ? ORDER : DATA.slice().sort(byYear);
  let i = list.findIndex(x => x.id === id);
  if (i < 0) { list = DATA.slice().sort(byYear); i = list.findIndex(x => x.id === id); }
  const prevP = i > 0 ? list[i - 1] : null, nextP = i < list.length - 1 ? list[i + 1] : null;
  NAV = { prev: prevP && prevP.id, next: nextP && nextP.id };

  const qs = enc(p.en);
  const isArx = /arxiv/i.test(p.link);
  const links = [
    linkRow('primary', '原文', isArx ? 'arXiv 预印本' : '出版方官方页', p.link),
    linkRow('', '检索', 'Google Scholar', 'https://scholar.google.com/scholar?q=' + qs),
    linkRow('', '脉络', 'Semantic Scholar 被引', 'https://www.semanticscholar.org/search?q=' + qs),
    linkRow('', '国内', '知网检索', 'https://kns.cnki.net/kns8s/defaultresult/index?kw=' + qs),
    linkRow('', '预印本', 'arXiv 搜索', 'https://arxiv.org/search/?query=' + qs + '&searchtype=all')
  ].join('');

  const rels = (p.rel || []).map(([tid, label]) => {
    const t = BY[tid]; if (!t) return '';
    return '<button class="relrow" data-go="' + tid + '"><span class="rid">' + tid + '</span>' +
      '<span class="rnm">' + esc(t.zh) + '</span><span class="rlb">' + esc(label) + '</span></button>';
  }).join('');

  sheet.innerHTML = `
    <button class="sheet-close" id="closeX" aria-label="关闭">×</button>
    <div class="sheet-in">
      <div class="sheet-shot">${(SHOT[id] || '').replace(/<span class="cite[^>]*>[^<]*<\/span>/g, '')}
        <div class="shot-cap">首页版式预览<br>非原文截图</div></div>
      <div class="sheet-body">
        <div class="stags">
          <span class="tag t-field" style="background:${p.tint};color:${p.color}">${esc(p.field)}</span>
          <span class="tag">${esc(p.kind)}</span>
          <span class="tag">${esc(p.country)}</span>
          <span class="tag tag-y">${p.year}</span>
        </div>
        <h2>${esc(p.zh)}</h2>
        <p class="hook">${esc(p.hook)}</p>
        <p class="sen">${esc(p.en)}</p>
        <div class="metarow">
          <span>${esc(p.org)}</span><span>${esc(p.venue)}</span>
          <span>被引 <b>${esc(p.citations || '—')}</b></span>
        </div>
        <div class="kv" style="margin-top:-6px"><h4>作者</h4><p style="font-size:12.5px">${esc(p.authors)}</p></div>
        <div class="kv"><h4>解决的问题</h4><p>${esc(p.solve).replace(/\n\n/g, '</p><p>')}</p></div>
        <div class="kv"><h4>核心方法</h4><p>${esc(p.method).replace(/\n\n/g, '</p><p>')}</p></div>
        <div class="kv"><h4>带来的影响</h4><p>${esc(p.impact).replace(/\n\n/g, '</p><p>')}</p></div>
        <div class="kv"><h4>相关论文索引</h4><div class="relbox">${rels}</div></div>
        <div class="kv"><h4>检索与原文</h4><div class="links">${links}</div></div>
        <div class="snav">
          <button class="snav-btn" data-id="${prevP ? prevP.id : ''}" ${prevP ? '' : 'disabled'}>‹ ${prevP ? esc(prevP.zh) : '已是第一篇'}</button>
          <span class="snav-n">${i + 1} / ${list.length}</span>
          <button class="snav-btn" data-id="${nextP ? nextP.id : ''}" ${nextP ? '' : 'disabled'}>${nextP ? esc(nextP.zh) : '已是最后一篇'} ›</button>
        </div>
      </div>
    </div>`;
  scrim.classList.add('on'); sheet.classList.add('on');
  document.body.style.overflow = 'hidden';
  document.getElementById('closeX').addEventListener('click', close);
  sheet.querySelectorAll('.snav-btn').forEach(b => b.addEventListener('click', () => {
    if (!b.disabled && b.dataset.id) open(b.dataset.id);
  }));
  sheet.querySelectorAll('.relrow').forEach(b => b.addEventListener('click', () => open(b.dataset.go)));
  sheet.scrollTop = 0;
}
function close() {
  scrim.classList.remove('on'); sheet.classList.remove('on');
  document.body.style.overflow = '';
  /* 从其它页面深链进入时，关闭介绍后回到原页（history 可保留滚动位置）。 */
  if (FROM && history.length > 1) history.back();
}
scrim.addEventListener('click', close);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { close(); return; }
  if (!sheet.classList.contains('on')) return;
  if (e.key === 'ArrowLeft' && NAV.prev) { e.preventDefault(); open(NAV.prev); }
  if (e.key === 'ArrowRight' && NAV.next) { e.preventDefault(); open(NAV.next); }
});
grid.addEventListener('click', e => {
  const c = e.target.closest('.card'); if (c) open(c.dataset.id);
});
grid.addEventListener('keydown', e => {
  if (e.key === 'Enter' || e.key === ' ') {
    const c = e.target.closest('.card'); if (c) { e.preventDefault(); open(c.dataset.id); }
  }
});
document.querySelectorAll('.tl-dot').forEach(d => d.addEventListener('click', () => open(d.dataset.id)));

/* 深链 */
const q0 = new URLSearchParams(location.search).get('q');
if (q0) { qEl.value = q0; state.q = q0; }
apply();
const deep = new URLSearchParams(location.search).get('id');
const deepId = resolvePaperId(deep);
if (deepId) open(deepId);

  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
