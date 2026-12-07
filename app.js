import * as maplibregl from './vendor/maplibre-gl.js?v=6.2.0';

/* global CATEGORIES, PLACES */
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mobileQuery = matchMedia('(max-width: 767px)');
const isMobile = () => mobileQuery.matches;

/* ───────────── Data ───────────── */
const ICONS = {
  museum:'<path d="M3 9h18L12 3 3 9ZM5 11v8m5-8v8m4-8v8m5-8v8M3 21h18"/>',
  shop:'<path d="M4 10v11h16V10M3 10l2-7h14l2 7M3 10c0 3 4 3 4 0 0 3 5 3 5 0 0 3 5 3 5 0 0 3 4 3 4 0M9 21v-7h6v7"/>',
  building:'<path d="M4 21V6l8-3v18M12 9h8v12M8 7v1m0 3v1m0 3v1m8-3v1m0 3v1M2 21h20"/>',
  coffee:'<path d="M4 8h13v9a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8Zm13 1h2a3 3 0 0 1 0 6h-2M7 2v3m4-3v3m4-3v3"/>',
  food:'<path d="M5 3v6c0 4 6 4 6 0V3M8 3v18M20 3c-5 1-6 9 0 10V3Zm0 10v8"/>',
  camera:'<path d="M8 6l2-3h4l2 3h5v14H3V6h5Z"/><circle cx="12" cy="13" r="4"/>',
  bed:'<path d="M3 18V6M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5M7 11.5a1.5 1.5 0 1 0 0-.01"/>',
};
const UI = {
  back:'<path d="M15 5l-7 7 7 7"/>',
  close:'<path d="M6 6l12 12M18 6 6 18"/>',
  pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
  route:'<path d="M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM18 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM6 15V9a3 3 0 0 1 3-3h4M18 9v6a3 3 0 0 1-3 3h-4"/>',
  copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/>',
  map:'<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2ZM9 4v14M15 6v14"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  zh:'<path d="M4 5h8M8 3v2M6 5c0 4 3 7 6 8M10 5c-1 4-4 7-6 8M13 21l4-9 4 9M14.5 18h5"/>',
};
const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const catOf = id => CATEGORIES.find(c => c.id === id);
const catIcon = c => svg(ICONS[c.icon]);
const nameOf = p => p.ko || p.name;
const photosOf = p => [p.photo, ...((typeof EXTRA_PHOTOS !== 'undefined' && EXTRA_PHOTOS[p.id]) || []), ...((typeof BLOG_PHOTOS !== 'undefined' && BLOG_PHOTOS[p.id]) || [])].filter(x => x && x.path);
const licText = l => !l ? '' : /^(CC|Public|GFDL)/i.test(l) ? l : 'CC ' + l.replace('/', ' ').toUpperCase();
const subOf = p => p.ko ? p.name : p.en;

// Amap coordinates are GCJ-02; convert to WGS84 so they line up with OSM tiles.
function gcjToWgs(lat, lng){
  const pi=Math.PI,a=6378245,ee=.006693421622965943;const x=lng-105,y=lat-35;
  let dlat=-100+2*x+3*y+.2*y*y+.1*x*y+.2*Math.sqrt(Math.abs(x));
  dlat+=(20*Math.sin(6*x*pi)+20*Math.sin(2*x*pi))*2/3;dlat+=(20*Math.sin(y*pi)+40*Math.sin(y/3*pi))*2/3;dlat+=(160*Math.sin(y/12*pi)+320*Math.sin(y*pi/30))*2/3;
  let dlng=300+x+2*y+.1*x*x+.1*x*y+.1*Math.sqrt(Math.abs(x));
  dlng+=(20*Math.sin(6*x*pi)+20*Math.sin(2*x*pi))*2/3;dlng+=(20*Math.sin(x*pi)+40*Math.sin(x/3*pi))*2/3;dlng+=(150*Math.sin(x/12*pi)+300*Math.sin(x/30*pi))*2/3;
  const rad=lat/180*pi,magic=1-ee*Math.sin(rad)**2,sq=Math.sqrt(magic);
  dlat=dlat*180/((a*(1-ee))/(magic*sq)*pi);dlng=dlng*180/(a/sq*Math.cos(rad)*pi);
  return [lat-dlat,lng-dlng];
}
PLACES.forEach((p, i) => { p.num = i + 1; if (p.gcj) [p.lat, p.lng] = gcjToWgs(p.lat, p.lng); });
const AREAS = [...new Set(PLACES.map(p => p.area))].filter(a => a && a !== '위치 확인 필요');

/* ───────────── State ───────────── */
const SAVE_KEY = 'shanghai-saved-v1';
let saved = new Set();
try { const d = JSON.parse(localStorage.getItem(SAVE_KEY) || '[]'); if (Array.isArray(d)) saved = new Set(d); } catch {}
const state = { cat:'all', area:'all', q:'', onlySaved:false, selected:null, day:null };
const byId = id => PLACES.find(p => p.id === id);

function persist(){ try { localStorage.setItem(SAVE_KEY, JSON.stringify([...saved])); } catch {} }
function filtered(){
  if (state.day != null) return TRIP[state.day].stops.filter(s => s.id).map(s => byId(s.id)).filter(Boolean);
  const q = state.q;
  return PLACES.filter(p =>
    (state.cat === 'all' || p.cat === state.cat) &&
    (state.area === 'all' || p.area === state.area) &&
    (!state.onlySaved || saved.has(p.id)) &&
    (!q || `${p.name} ${p.ko||''} ${p.en} ${p.cn} ${p.area} ${p.desc} ${p.address}`.toLowerCase().includes(q)));
}
let toastTimer;
function toast(msg){ const t=$('#toast'); t.textContent=msg; t.classList.add('show'); clearTimeout(toastTimer); toastTimer=setTimeout(()=>t.classList.remove('show'),2000); }

/* ───────────── Bottom sheet ───────────── */
// 두 단계만: peek(살짝) / half(화면 절반). 시트 안의 목록은 스크롤되고,
// 끌어서 높이 조절은 손잡이·제목 부분에서만 한다.
const sheet = $('#sheet'), body = $('#sheetBody'), root = document.documentElement;
let snap = 'peek';
const DRAG_ZONE = '.grip, .list-head, .day-memo, .detail-top, .detail-head';
function snapHeights(){
  const vh = window.innerHeight;
  const detail = !$('#detailView').hidden;
  const peek = detail ? Math.min(300, Math.round(vh * .4)) : 110;
  return { peek, half: Math.max(peek, Math.round(vh * .5)) };
}
function setVisible(px, animate = true){
  sheet.classList.toggle('dragging', !animate);
  root.style.setProperty('--sheet-visible', isMobile() ? px + 'px' : '0px');
}
function setSnap(name){
  if (!isMobile()) { setVisible(0); return; }
  snap = name;
  setVisible(snapHeights()[name]);
}
(() => {
  let startY = 0, startH = 0, lastY = 0, lastT = 0, vel = 0, active = false, dragging = false;
  sheet.addEventListener('pointerdown', e => {
    if (!isMobile() || e.button > 0 || !e.target.closest(DRAG_ZONE)) return;
    active = true; dragging = false;
    startY = lastY = e.clientY; lastT = e.timeStamp; vel = 0;
    startH = snapHeights()[snap];
  });
  window.addEventListener('pointermove', e => {
    if (!active) return;
    const dy = e.clientY - startY;
    if (!dragging) { if (Math.abs(dy) < 6) return; dragging = true; }
    const h = snapHeights();
    setVisible(Math.max(h.peek - 40, Math.min(h.half + 20, startH - dy)), false);
    const dt = e.timeStamp - lastT; if (dt > 0) vel = (e.clientY - lastY) / dt;
    lastY = e.clientY; lastT = e.timeStamp;
  });
  const end = () => {
    if (!active) return;
    active = false;
    if (!dragging) return;
    const h = snapHeights();
    const cur = parseFloat(getComputedStyle(root).getPropertyValue('--sheet-visible'));
    const target = vel < -0.3 ? 'half' : vel > 0.3 ? 'peek' : (cur - h.peek < h.half - cur ? 'peek' : 'half');
    setSnap(target);
    suppressClick = true; setTimeout(() => suppressClick = false, 60);
  };
  window.addEventListener('pointerup', end);
  window.addEventListener('pointercancel', end);
})();
let suppressClick = false;
$('#grip').addEventListener('click', () => setSnap(snap === 'peek' ? 'half' : 'peek'));

/* ───────────── Chips ───────────── */
function renderChips(){
  const chip = (attrs, label, pressed, color) =>
    `<button class="chip" type="button" ${attrs} aria-pressed="${pressed}" ${color ? `style="--c:${color}"` : ''}>${label}</button>`;
  $('#chips').innerHTML =
    chip('data-cat="all"', '전체', state.day == null && state.cat === 'all' && !state.onlySaved) +
    TRIP.map((d, i) => `<button class="chip day" type="button" data-day="${i}" aria-pressed="${state.day === i}">${d.date.split('/')[1]}일 ${d.dow}</button>`).join('') +
    chip('data-saved', `${svg(UI.heart)}저장 ${saved.size || ''}`, state.onlySaved, 'var(--heart)') +
    CATEGORIES.filter(c => PLACES.some(p => p.cat === c.id))
      .map(c => chip(`data-cat="${c.id}"`, `${catIcon(c)}${c.name}`, state.cat === c.id, c.color)).join('') +
    `<select class="chip ${state.area !== 'all' ? 'on' : ''}" id="area" aria-label="동네 선택">
       <option value="all">동네 전체</option>
       ${AREAS.map(a => `<option ${a === state.area ? 'selected' : ''}>${esc(a)}</option>`).join('')}
     </select>`;
}
$('#chips').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if ('day' in b.dataset) { const d = Number(b.dataset.day); state.day = state.day === d ? null : d; if (state.day != null) { Object.assign(state, {cat:'all', area:'all', q:'', onlySaved:false}); $('#q').value=''; $('#clearQ').hidden=true; } update(true); return; }
  state.day = null;
  if ('saved' in b.dataset) { state.onlySaved = !state.onlySaved; if (state.onlySaved) state.cat = 'all'; }
  else { state.cat = b.dataset.cat === state.cat ? 'all' : b.dataset.cat; if (b.dataset.cat === 'all') { state.onlySaved = false; state.area = 'all'; } }
  update(true);
});
$('#chips').addEventListener('change', e => { if (e.target.id === 'area') { state.day = null; state.area = e.target.value; update(true); } });

/* ───────────── List ───────────── */
function thumb(p){
  const c = catOf(p.cat);
  const first = photosOf(p)[0];
  return first
    ? `<img class="thumb" src="${esc(first.path)}" alt="" loading="lazy" referrerpolicy="no-referrer" style="--c:${c.color}" onerror="this.outerHTML='<div class=&quot;thumb&quot; style=&quot;--c:${c.color}&quot;>${catIcon(c).replace(/"/g,'&quot;')}</div>'">`
    : `<div class="thumb" style="--c:${c.color}">${catIcon(c)}</div>`;
}
function renderList(items){
  const day = state.day != null ? TRIP[state.day] : null;
  $('#listTitle').textContent = day ? `${day.date} (${day.dow}) ${day.title}` : '상하이 취향 지도';
  $('#count').textContent = `${new Set(items.filter(p => p.id !== 'hotel').map(p => p.id)).size}곳`;
  $('#dayMemo').hidden = !day; $('#dayMemo').textContent = day ? day.memo : '';
  if (day) {
    let n = 0, k = -1;
    $('#list').innerHTML = day.stops.map(s => {
      const p = s.id && byId(s.id);
      if (!p) return `<li class="item free"><div class="time">${s.t}</div><div class="item-text"><h2>${esc(s.label)}</h2>${s.tip ? `<p>${esc(s.tip)}</p>` : ''}</div></li>`;
      const c = catOf(p.cat); k++;
      const on = state.focusK === k ? ' active' : '';
      if (p.id === 'hotel') return `<li class="item stay${on}" data-id="${p.id}" data-k="${k}" style="--c:${c.color}"><div class="time">${s.t}</div><div class="item-text"><div class="item-meta"><span class="stay-ico">${catIcon(c)}</span><b>${esc(s.label || '숙소')}</b></div><h2>${esc(nameOf(p))}${VISITED.includes(p.id) ? '<span class="done-tag">다녀옴</span>' : ''}</h2>${s.tip ? `<p class="tip">${esc(s.tip)}</p>` : ''}</div></li>`;
      n++;
      return `<li class="item${on}${VISITED.includes(p.id) ? ' done' : ''}" data-id="${p.id}" data-k="${k}" style="--c:${c.color}">
        <div class="time">${s.t}</div>
        <div class="item-text">
          <div class="item-meta"><em class="step">${n}</em><b>${c.name}</b>·<span>${esc(p.area)}</span></div>
          <h2>${esc(nameOf(p))}${VISITED.includes(p.id) ? '<span class="done-tag">다녀옴</span>' : ''}</h2>
          ${s.tip ? `<p class="tip">${esc(s.tip)}</p>` : `<p>${esc(p.desc)}</p>`}
        </div>
        ${thumb(p)}
      </li>`;
    }).join('');
    return;
  }
  $('#list').innerHTML = items.length ? items.map((p, i) => {
    const c = catOf(p.cat), on = saved.has(p.id);
    return `<li class="item ${(state.selected || state.focus) === p.id ? 'active' : ''}${VISITED.includes(p.id) ? ' done' : ''}" data-id="${p.id}" style="--c:${c.color}">
      <div class="item-text">
        <div class="item-meta">${day ? `<em class="step">${i + 1}</em>` : ''}<b>${c.name}</b>·<span>${esc(p.area)}</span></div>
        <h2>${esc(nameOf(p))}${VISITED.includes(p.id) ? '<span class="done-tag">다녀옴</span>' : ''}</h2>
        <p>${esc(p.desc)}</p>
        ${p.status ? `<span class="badge">${esc(p.status)}</span>` : ''}
      </div>
      ${thumb(p)}
    </li>`;
  }).join('') : `<li class="empty">조건에 맞는 장소가 없어요.<br><button type="button" id="resetAll">필터 초기화</button></li>`;
}
$('#list').addEventListener('click', e => {
  if (suppressClick) return;
  if (e.target.closest('#resetAll')) { Object.assign(state, {cat:'all', area:'all', q:'', onlySaved:false}); $('#q').value=''; $('#clearQ').hidden=true; update(true); return; }
  const li = e.target.closest('.item[data-id]'); if (!li) return;
  const id = li.dataset.id;
  // 일차 목록: 처음 누르면 지도만 이동(목록 유지), 선택된 걸 다시 누르면 상세.
  const k = li.dataset.k != null ? +li.dataset.k : null;
  if (state.day != null && (state.focus !== id || state.focusK !== k)) { focusPlace(id, k); return; }
  select(id);
});

/* ───────────── Detail ───────────── */
function amapUrl(p){ return p.amap || `https://uri.amap.com/search?keyword=${encodeURIComponent(p.cn + ' ' + p.address.replace(/（.*?）/g, ''))}&city=上海&view=map&src=shanghaiwalkbook`; }
function routeUrl(p){ return `https://www.google.com/maps/dir/?api=1&destination=${p.lat ? `${p.lat},${p.lng}` : encodeURIComponent(p.cn + ' ' + p.address)}`; }
function gallery(p){
  const list = photosOf(p);
  if (!list.length) return '';
  const fig = (x, i) => {
    const src = x.source || (x.file ? 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(x.file) : '');
    const cap = (src ? `<a href="${esc(src)}" target="_blank" rel="noopener">${esc(x.credit || '사진 출처')}</a>` : esc(x.credit || '')) + (x.license ? ` · ${esc(licText(x.license))}` : '');
    return `<figure><img src="${esc(x.path)}" alt="${esc(nameOf(p))} 사진 ${i + 1}" loading="${i ? 'lazy' : 'eager'}" referrerpolicy="no-referrer" onerror="this.closest('figure').remove()"><figcaption>${cap}</figcaption></figure>`;
  };
  return `<div class="gallery ${list.length > 1 ? 'multi' : ''}">${list.map(fig).join('')}</div>${list.length > 1 ? `<div class="gallery-count">사진 ${list.length}장 · 옆으로 넘겨 보세요</div>` : ''}`;
}
function morePhotos(p){
  const ko = `상하이 ${nameOf(p)}`;
  const insta = /instagram\.com/.test(p.source || '') ? p.source : null;
  const links = [
    ['네이버 이미지', `https://search.naver.com/search.naver?where=image&query=${encodeURIComponent(ko)}`],
    ['샤오훙수', `https://www.xiaohongshu.com/search_result?keyword=${encodeURIComponent(p.cn)}`],
    ['구글 이미지', `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(p.cn + ' ' + (p.en || ''))}`],
    insta && ['인스타그램', insta],
  ].filter(Boolean);
  return `<div class="more-photos"><span>사진 더 보기</span>${links.map(([t, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${t}</a>`).join('')}</div>`;
}
function renderDetail(p){
  const c = catOf(p.cat), on = saved.has(p.id);
  $('#detailView').innerHTML = `
    <div class="detail-top">
      <button class="icon-btn" type="button" data-act="back" aria-label="목록으로">${svg(UI.back)}</button>
      <span class="grow"></span>
      <button class="icon-btn" type="button" data-act="back" aria-label="닫기">${svg(UI.close)}</button>
    </div>
    <div class="detail-head" style="--c:${c.color}">
      <div class="detail-cat">${c.name} <span>· ${esc(p.area)}</span></div>
      <h2>${esc(nameOf(p))}${VISITED.includes(p.id) ? '<span class="done-tag">다녀옴</span>' : ''}</h2>
      <p class="detail-sub">${esc(subOf(p))}</p>
    </div>
    <div class="actions">
      ${p.lat ? `<a class="action primary" href="${esc(routeUrl(p))}" target="_blank" rel="noopener"><i>${svg(UI.route)}</i>길찾기</a>
      <a class="action" href="${esc(amapUrl(p))}" target="_blank" rel="noopener"><i>${svg(UI.map)}</i>고덕지도</a>`
      : `<a class="action primary" href="${esc(p.source)}" target="_blank" rel="noopener"><i>${svg(UI.link)}</i>문의하기</a><span></span>`}
      <button class="action ${on ? 'on' : ''}" type="button" data-act="save"><i>${svg(on ? UI.heart.replace('<path', '<path fill="currentColor"') : UI.heart)}</i>${on ? '저장됨' : '저장'}</button>
      <button class="action" type="button" data-act="copy"><i>${svg(UI.copy)}</i>주소 복사</button>
    </div>
    ${gallery(p)}
    ${morePhotos(p)}
    ${p.status ? `<div class="warn">${esc(p.status)}</div>` : ''}
    <p class="desc">${esc(p.desc)}</p>
    ${p.note ? `<p class="note">${esc(p.note)}</p>` : ''}
    <div class="info">
      <div class="row">${svg(UI.pin)}<div><span class="k">주소</span>${esc(p.address)}</div></div>
      <div class="row">${svg(UI.zh)}<div><span class="k">중국어 이름 (택시·검색용)</span>${esc(p.cn)}</div></div>
      ${p.precision ? `<div class="row">${svg(UI.info)}<div><span class="k">핀 정확도</span>${esc(p.precision)}${p.approx ? ' · 실제 입구는 고덕지도에서 확인하세요' : ''}</div></div>` : ''}
      ${p.verify || p.source ? `<div class="row">${svg(UI.link)}<div><span class="k">참고 링크</span>${[p.source, p.verify].filter((v, i, a) => v && a.indexOf(v) === i).map(u => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(u.replace(/^https?:\/\/(www\.)?/, '').slice(0, 48))}</a>`).join('<br>')}</div></div>` : ''}
    </div>`;
}
$('#detailView').addEventListener('click', async e => {
  const b = e.target.closest('[data-act]'); if (!b || suppressClick) return;
  const p = PLACES.find(x => x.id === state.selected);
  if (b.dataset.act === 'back') { history.state?.place ? history.back() : deselect(); }
  if (b.dataset.act === 'save') { saved.has(p.id) ? saved.delete(p.id) : saved.add(p.id); persist(); renderDetail(p); renderChips(); toast(saved.has(p.id) ? '저장했어요' : '저장을 취소했어요'); }
  if (b.dataset.act === 'copy') {
    try { await navigator.clipboard.writeText(`${p.cn} ${p.address}`); toast('중국어 이름과 주소를 복사했어요'); }
    catch { toast('주소를 길게 눌러 복사해 주세요'); }
  }
});

function select(id, { push = true, fly = true } = {}){
  const p = PLACES.find(x => x.id === id); if (!p) return;
  state.selected = id;
  renderDetail(p);
  $('#listView').hidden = true; $('#detailView').hidden = false; body.scrollTop = 0;
  sheet.setAttribute('aria-label', nameOf(p));
  if (push) history.pushState({ place: id }, '', '#' + id);
  if (isMobile()) setSnap('peek');
  highlightMarkers();
  if (fly && p.lat) { const b = legBounds(activeLeg()); if (b) fitLeg(b); else flyToPlace(p); }
}
function deselect(){
  state.selected = null;
  $('#detailView').hidden = true; $('#listView').hidden = false;
  sheet.setAttribute('aria-label', '장소 목록');
  if (location.hash) history.replaceState(null, '', location.pathname);
  highlightMarkers();
  renderList(filtered());
  setSnap(snap);
}
window.addEventListener('popstate', e => {
  const id = e.state?.place || decodeURIComponent(location.hash.slice(1));
  PLACES.some(p => p.id === id) ? select(id, { push:false }) : deselect();
});

/* ───────────── Map ───────────── */
const SH_BOUNDS = [[121.15, 31.0], [121.75, 31.45]];
const map = new maplibregl.Map({
  container: 'map',
  style: 'https://tiles.openfreemap.org/styles/liberty',
  center: [121.455, 31.222], zoom: 12, minZoom: 9, maxZoom: 19,
  maxBounds: SH_BOUNDS, attributionControl: { compact: true },
  pitchWithRotate: true, dragRotate: true,
  localIdeographFontFamily: "'Noto Sans KR','Apple SD Gothic Neo',sans-serif",
});
map.touchZoomRotate.enableRotation();

function padding(){
  const top = $('#topbar').getBoundingClientRect().bottom + 16;
  if (!isMobile()) return { top: 60, bottom: 60, left: 60, right: 80 };
  const sheetH = parseFloat(getComputedStyle(root).getPropertyValue('--sheet-visible')) || 0;
  return { top, bottom: Math.min(sheetH, window.innerHeight * .55) + 24, left: 32, right: 60 };
}
function flyToPlace(p){
  map.flyTo({ center: [p.lng, p.lat], zoom: Math.max(map.getZoom(), 15.5), padding: padding(), duration: 900, essential: true });
}
function fitAll(items, animate = true){
  const pts = items.filter(p => p.lat);
  if (!pts.length) return;
  if (pts.length === 1) { flyToPlace(pts[0]); return; }
  const b = new maplibregl.LngLatBounds();
  pts.forEach(p => b.extend([p.lng, p.lat]));
  map.fitBounds(b, { padding: padding(), maxZoom: 15, duration: animate ? 800 : 0 });
}

// Korean labels where OSM has them, otherwise the local name.
function localizeLabels(){
  for (const layer of map.getStyle().layers) {
    if (layer.type !== 'symbol' || !map.getLayoutProperty(layer.id, 'text-field')) continue;
    if (/shield|housenumber/.test(layer.id)) continue;
    map.setLayoutProperty(layer.id, 'text-field', ['coalesce', ['get', 'name:ko'], ['get', 'name:en'], ['get', 'name_en'], ['get', 'name']]);
  }
}

// 3D buildings toggle
let is3D = false;
function set3D(on){
  is3D = on;
  $('#btn3d').setAttribute('aria-pressed', String(on));
  if (map.getLayer('building-3d')) {
    map.setLayoutProperty('building-3d', 'visibility', on ? 'visible' : 'none');
  }
  map.easeTo({ pitch: on ? 55 : 0, bearing: on ? map.getBearing() || -15 : 0, zoom: on ? Math.max(map.getZoom(), 15) : map.getZoom(), duration: 700 });
}
$('#btn3d').onclick = () => set3D(!is3D);
$('#btnFit').onclick = () => fitAll(filtered());

// My location
let meMarker;
$('#btnLocate').onclick = () => {
  if (!navigator.geolocation) { toast('위치를 사용할 수 없어요'); return; }
  navigator.geolocation.getCurrentPosition(pos => {
    const ll = [pos.coords.longitude, pos.coords.latitude];
    if (ll[0] < SH_BOUNDS[0][0] || ll[0] > SH_BOUNDS[1][0] || ll[1] < SH_BOUNDS[0][1] || ll[1] > SH_BOUNDS[1][1]) { toast('지금은 상하이 밖에 있어요'); return; }
    if (!meMarker) { const el = document.createElement('div'); el.className = 'me-dot'; meMarker = new maplibregl.Marker({ element: el }); }
    meMarker.setLngLat(ll).addTo(map);
    map.flyTo({ center: ll, zoom: 16, padding: padding() });
  }, () => toast('위치 권한을 허용해 주세요'), { enableHighAccuracy: true, timeout: 8000 });
};

// Markers
const markers = new Map();
for (const p of PLACES) {
  if (!p.lat) continue;
  const c = catOf(p.cat);
  const el = document.createElement('button');
  el.type = 'button';
  el.className = 'pin' + (VISITED.includes(p.id) ? ' done' : '');
  el.style.setProperty('--c', c.color);
  el.setAttribute('aria-label', nameOf(p));
  el.innerHTML = `<span class="pin-dot">${catIcon(c)}</span><span class="pin-label">${esc(nameOf(p))}</span>`;
  el.addEventListener('click', e => { e.stopPropagation(); select(p.id); });
  markers.set(p.id, new maplibregl.Marker({ element: el, anchor: 'left', offset: [-14, 0] }).setLngLat([p.lng, p.lat]).addTo(map));
}
function focusPlace(id, k = null){
  const p = byId(id); if (!p) return;
  state.focus = id; state.focusK = k;
  document.querySelectorAll('#list .item').forEach(el => el.classList.toggle('active', k != null ? el.dataset.k == k : el.dataset.id === id));
  highlightMarkers();
  const b = legBounds(activeLeg());
  if (b) fitLeg(b);
  else if (p.lat) flyToPlace(p);
}
function highlightMarkers(){
  for (const [id, m] of markers) {
    const el = m.getElement();
    el.classList.toggle('active', id === (state.selected || state.focus));
  }
  highlightLeg();
}
function showMarkers(items){
  const ids = new Set(items.map(p => p.id));
  const order = state.day != null ? TRIP[state.day].stops.filter(s => s.id && s.id !== 'hotel').map(s => s.id) : null;
  for (const [id, m] of markers) {
    const el = m.getElement();
    el.style.display = ids.has(id) || id === state.selected ? '' : 'none';
    const n = order ? order.indexOf(id) : -1;
    el.querySelector('.pin-dot').innerHTML = n >= 0 ? `<b>${n + 1}</b>` : catIcon(catOf(byId(id).cat));
    el.classList.toggle('pin-stay', id === 'hotel');
  }
  drawRoute(order ? items.filter(p => p.lat) : []);
}
// 도로 경로: 구간마다 OSRM으로 받아 브라우저에 저장. 실패한 구간은 직선.
// 구간마다 색을 바꾸고(순서대로 연한→진한) 진행 방향 화살표를 그린다.
// 미리 계산해 둔 도로 경로(중국에서 길찾기 서버가 막혀도 동작)
const ROUTES = fetch('routes.json?v=' + (document.querySelector('script[type=module]').src.split('v=')[1] || '')).then(r => r.ok ? r.json() : {}).catch(() => ({}));
let routeSeq = 0, routeLegs = [], legEnds = [], legOfStop = [];
const LEG_COLORS = ['#4fc3f7','#29b6f6','#1e88e5','#3949ab','#5e35b1','#8e24aa','#d81b60','#e53935','#f4511e','#fb8c00','#7cb342','#00897b'];
function setRoute(legs){
  routeLegs = legs;
  if (!map.getSource('route')) return;
  map.getSource('route').setData({ type:'FeatureCollection', features: legs.map((c, i) => ({ type:'Feature', properties:{ color: LEG_COLORS[i % LEG_COLORS.length], n: i + 1 }, geometry:{ type:'LineString', coordinates: c } })) });
}
async function legCoords(a, b){
  const pts = [[+a.lng.toFixed(5), +a.lat.toFixed(5)], [+b.lng.toFixed(5), +b.lat.toFixed(5)]];
  if (pts[0].join() === pts[1].join()) return null;
  const raw = pts.map(c => c.join(',')).join(';'), key = 'leg:' + raw;
  const pre = (await ROUTES)[raw]; if (pre) return pre;
  try { const hit = localStorage.getItem(key); if (hit) return JSON.parse(hit); } catch {}
  const ctrl = new AbortController(); const timer = setTimeout(() => ctrl.abort(), 8000);
  try {
    const r = await fetch('https://router.project-osrm.org/route/v1/driving/' + pts.map(c => c.join(',')).join(';') + '?overview=full&geometries=geojson', { signal: ctrl.signal });
    const j = await r.json();
    if (j.code !== 'Ok') return pts;
    const coords = j.routes[0].geometry.coordinates;
    try { localStorage.setItem(key, JSON.stringify(coords)); } catch {}
    return coords;
  } catch { return pts; } finally { clearTimeout(timer); }
}
function drawRoute(stops){
  if (!map.getSource('route')) { pendingRoute = stops; return; }
  const seq = ++routeSeq;
  const pairs = [];
  legOfStop = stops.map(() => -1);
  for (let i = 1; i < stops.length; i++) if (stops[i].id !== stops[i-1].id) { pairs.push([stops[i-1], stops[i]]); legOfStop[i] = pairs.length - 1; }
  legEnds = pairs.map(p => p[1].id);
  setRoute(pairs.map(([a, b]) => [[a.lng, a.lat], [b.lng, b.lat]]));
  if (!pairs.length) return;
  Promise.all(pairs.map(([a, b]) => legCoords(a, b))).then(legs => {
    if (seq === routeSeq) { setRoute(legs.map((c, i) => c || [[pairs[i][0].lng, pairs[i][0].lat], [pairs[i][1].lng, pairs[i][1].lat]])); highlightLeg(); }
  });
}
// 장소를 누르면 그 장소로 들어오는 구간(이전 장소 → 이 장소)만 진하게.
function activeLeg(){
  if (state.day != null && state.focusK != null) return legOfStop[state.focusK] ?? -1;
  const id = state.selected || state.focus;
  return id && id !== 'hotel' ? legEnds.indexOf(id) : -1;
}
function highlightLeg(){
  if (!map.getLayer || !map.getLayer('route')) return;
  const k = activeLeg();
  const op = (on, off) => k < 0 ? on : ['case', ['==', ['get', 'n'], k + 1], on, off];
  map.setPaintProperty('route', 'line-opacity', op(.9, .18));
  map.setPaintProperty('route-casing', 'line-opacity', op(.9, .25));
  map.setPaintProperty('route', 'line-width', k < 0 ? 5 : ['case', ['==', ['get', 'n'], k + 1], 7, 4]);
  map.setPaintProperty('route-arrows', 'icon-opacity', op(1, 0));
}
// 구간 전체가 보이게 이동. 여백이 화면보다 크면 MapLibre가 이동을 포기하므로 여백을 줄여서라도 맞춘다.
function fitLeg(b){
  const el = map.getContainer(), W = el.clientWidth, H = el.clientHeight;
  const pad = padding();
  const fitV = Math.max(0, H - 120), fitH = Math.max(0, W - 80);
  if (pad.top + pad.bottom > fitV) { const s = fitV / (pad.top + pad.bottom); pad.top *= s; pad.bottom *= s; }
  if (pad.left + pad.right > fitH) { const s = fitH / (pad.left + pad.right); pad.left *= s; pad.right *= s; }
  map.stop();
  if (map.cameraForBounds(b, { padding: pad, maxZoom: 16 })) map.fitBounds(b, { padding: pad, maxZoom: 16, duration: 900, essential: true });
  else map.flyTo({ center: b.getCenter(), zoom: Math.min(map.getZoom(), 14), padding: { top: 0, bottom: 0, left: 0, right: 0 }, duration: 900, essential: true });
}
function legBounds(k){
  const c = routeLegs[k]; if (!c || c.length < 2) return null;
  const b = new maplibregl.LngLatBounds(c[0], c[0]); c.forEach(x => b.extend(x)); return b;
}
function arrowImage(){
  const s = 32, c = document.createElement('canvas'); c.width = c.height = s;
  const g = c.getContext('2d');
  g.fillStyle = '#fff'; g.strokeStyle = 'rgba(0,0,0,.55)'; g.lineWidth = 2;
  g.beginPath(); g.moveTo(9, 7); g.lineTo(25, 16); g.lineTo(9, 25); g.lineTo(13, 16); g.closePath(); g.fill(); g.stroke();
  return g.getImageData(0, 0, s, s);
}
let pendingRoute = [];
const updateZoomClass = () => $('#map').classList.toggle('map-far', map.getZoom() < 13.3);
map.on('zoom', updateZoomClass); updateZoomClass();
map.on('click', () => { if (isMobile()) setSnap('peek'); });
map.on('dragstart', () => { if (isMobile() && snap === 'half') setSnap('peek'); });

// 출처 표시는 라이선스상 필요해서 지우지 않고 ⓘ 아이콘으로 접어 둔다.
function collapseAttribution(){
  document.querySelectorAll('.maplibregl-ctrl-attrib').forEach(el => {
    el.classList.remove('maplibregl-compact-show');
    el.removeAttribute('open');
  });
}
map.on('styledata', collapseAttribution);
map.on('load', () => {
  collapseAttribution();
  localizeLabels();
  map.addSource('route', { type:'geojson', data:{ type:'FeatureCollection', features:[] } });
  map.addLayer({ id:'route-casing', type:'line', source:'route', layout:{ 'line-cap':'round', 'line-join':'round' },
    paint:{ 'line-color':'#fff', 'line-width':8, 'line-opacity':.9 } });
  map.addLayer({ id:'route', type:'line', source:'route', layout:{ 'line-cap':'round', 'line-join':'round' },
    paint:{ 'line-color':['get','color'], 'line-width':5, 'line-opacity':.9 } });
  map.addImage('route-arrow', arrowImage(), { pixelRatio: 2 });
  map.addLayer({ id:'route-arrows', type:'symbol', source:'route',
    layout:{ 'symbol-placement':'line', 'symbol-spacing':90, 'icon-image':'route-arrow', 'icon-size':1.7, 'icon-allow-overlap':true, 'icon-ignore-placement':true, 'icon-rotation-alignment':'map' } });
  drawRoute(pendingRoute);
  if (map.getLayer('building-3d')) map.setLayoutProperty('building-3d', 'visibility', 'none');
});
map.on('error', e => console.warn('map error', e?.error?.message || e));

/* ───────────── Search ───────────── */
let searchTimer;
$('#q').addEventListener('input', e => {
  $('#clearQ').hidden = !e.target.value;
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => { state.day = null; state.q = e.target.value.trim().toLowerCase(); update(true); }, 150);
});
$('#q').addEventListener('focus', () => { if (isMobile() && state.selected == null) setSnap('half'); });
$('#q').addEventListener('keydown', e => { if (e.key === 'Enter') { e.target.blur(); const f = filtered(); if (f.length === 1) select(f[0].id); } });
$('#clearQ').onclick = () => { $('#q').value = ''; $('#clearQ').hidden = true; state.q = ''; update(true); };

/* ───────────── Update ───────────── */
function update(fit = false){
  state.focus = null; state.focusK = null;
  const items = filtered();
  renderChips();
  if (state.selected) { $('#detailView').hidden = true; $('#listView').hidden = false; state.selected = null; if (history.state?.place) history.replaceState(null, '', location.pathname); highlightMarkers(); }
  renderList(items);
  showMarkers(items);
  if (fit) fitAll(items);
}

function layout(){
  root.style.setProperty('--top-h', $('#topbar').offsetHeight + 'px');
  setSnap(isMobile() ? snap : 'peek');
}
window.addEventListener('resize', layout);
mobileQuery.addEventListener('change', layout);

/* ───────────── Boot ───────────── */
renderChips();
renderList(filtered());
layout();
fitAll(PLACES, false);
const initial = decodeURIComponent(location.hash.slice(1));
if (PLACES.some(p => p.id === initial)) { history.replaceState({ place: initial }, '', '#' + initial); select(initial, { push:false }); }
