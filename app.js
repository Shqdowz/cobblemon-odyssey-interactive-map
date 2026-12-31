(() => {
  // size of the map picture the tiles were cut from (tools/tiles.py prints this)
  const MAP = { width: 6268, height: 5402, tileSize: 512, levels: 4 };

  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // lowercase, strip accents and punctuation, so "poke ball" finds "Poké Ball"
  const fold = s => String(s || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
  const DATA = window.POKELOOT_DATA || {};

  // ---------- world <-> map pixel ----------
  const cal = DATA.map?.calibration || [];
  let toPixel = (x, z) => [x, z], toWorld = (px, py) => [px, py];
  if (cal.length >= 2) {
    const [a, b] = cal;
    let sx = (b.pixel[0] - a.pixel[0]) / (b.world[0] - a.world[0]);
    let sz = (b.pixel[1] - a.pixel[1]) / (b.world[1] - a.world[1]);
    if (!isFinite(sx) || !sx) sx = sz;            // both spots on one line: assume square blocks
    if (!isFinite(sz) || !sz) sz = sx;
    if (!isFinite(sx) || !sx) sx = sz = 1;
    toPixel = (x, z) => [a.pixel[0] + (x - a.world[0]) * sx, a.pixel[1] + (z - a.world[1]) * sz];
    toWorld = (px, py) => [a.world[0] + (px - a.pixel[0]) / sx, a.world[1] + (py - a.pixel[1]) / sz];
  }
  // Leaflet's flat map: latLng(-y, x) in picture pixels
  const pxToLL = (px, py) => L.latLng(-py, px);
  const llToPx = ll => [ll.lng, -ll.lat];

  // ---------- data ----------
  const entries = (DATA.pokeloot || []).map((p, i) => ({
    area: p.area || '',
    coords: Array.isArray(p.coords) ? p.coords : [],
    note: p.note || '',
    id: Array.isArray(p.coords) ? p.coords.join('_') : `n${i}`,   // what "collected" is saved under
    loot: String(p.loot || ''),
    amount: Math.max(1, Number(p.amount) || 1),
    ball: p.ball === 'gold' ? 'gold' : 'red',
    // picture, if any, is images/<area>/<x>_<y>_<z>.jpg
    image: Array.isArray(p.coords) ? `images/${encodeURIComponent(p.area || '')}/${p.coords.join('_')}.jpg` : '',
    hay: fold(p.loot),
    n: i,
  })).filter(e => e.loot);

  // item categories from categories.js; items in no list go under "Other"
  const CATS = window.POKELOOT_CATEGORIES || {};
  const catOf = new Map();
  for (const [c, list] of Object.entries(CATS)) for (const item of list) catOf.set(fold(item), c);
  for (const e of entries) e.cat = catOf.get(fold(e.loot)) || 'Other';
  const catNames = [...Object.keys(CATS), ...(entries.some(e => e.cat === 'Other') ? ['Other'] : [])];

  // areas in the order they first appear in data.js
  const areaNames = [...new Set(entries.map(e => e.area))];
  const pct = (n, total) => total ? Math.floor(n / total * 100) : 0;

  // ---------- map ----------
  const map = L.map('map', {
    crs: L.CRS.Simple, minZoom: -MAP.levels, maxZoom: 2, zoomSnap: 0.25, zoomDelta: 0.5,
    attributionControl: false, zoomControl: false,
  });
  L.control.zoom({ position: 'bottomright' }).addTo(map);
  const bounds = L.latLngBounds(pxToLL(0, MAP.height), pxToLL(MAP.width, 0));
  L.tileLayer('tiles/{z}/{x}/{y}.webp', {
    tileSize: MAP.tileSize, zoomOffset: MAP.levels, noWrap: true, bounds,
    minNativeZoom: -MAP.levels, maxNativeZoom: 0, minZoom: -MAP.levels, maxZoom: 2,
  }).addTo(map);
  const wide = () => !matchMedia('(max-width: 620px)').matches;
  map.fitBounds(bounds, wide() ? { paddingTopLeft: [380, 0] } : { paddingTopLeft: [0, 120] });
  map.setMaxBounds(bounds.pad(0.3));
  // zoomed in past the picture's full detail: keep blocks sharp instead of blurry
  const crisp = () => $('#map').classList.toggle('crisp', map.getZoom() > 0);
  map.on('zoomend', crisp);

  const xyzHtml = c => ['X', 'Y', 'Z'].map((k, i) => c[i] != null ? `<span><i>${k}</i>${esc(c[i])}</span>` : '').join('');
  // A note with coordinates in it ("Entrance at -1482 76 253") gets those
  // coordinates as click-to-copy links. In the results list they can't be buttons
  // (the whole row is one), so there they're focusable spans.
  const noteHtml = (note, inList) => esc(note).replace(/(^|[^\w.-])(-?\d+ -?\d+ -?\d+)(?!\w|\.\d)/g, (m, pre, c) =>
    `${pre}${inList
      ? `<span class="ncoord" role="button" tabindex="0" data-copy-text="${c}" title="Copy coordinates">${c}</span>`
      : `<button class="ncoord" type="button" data-copy-text="${c}" title="Copy coordinates">${c}</button>`}`);
  const lootHtml = e => `<span class="pill">${esc(e.loot)}${e.amount > 1 ? ` <b>×${e.amount}</b>` : ''}</span>`;

  // ---------- collected (saved in this browser) ----------
  const KEY = 'odyssey-pokeloot-collected';
  const collected = (() => { try { return new Set(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch { return new Set(); } })();
  const isDone = e => collected.has(e.id);
  function toggleCollected(e) {
    isDone(e) ? collected.delete(e.id) : collected.add(e.id);
    try { localStorage.setItem(KEY, JSON.stringify([...collected])); } catch {}
    const b = e.secEl?.querySelector('[data-collect]');
    if (b) setCollectBtn(b, e);
    refreshIcon(e.group);
    render(false);
  }
  function setCollectBtn(b, e) {
    b.textContent = isDone(e) ? '✓ Collected' : 'Mark as collected';
    b.setAttribute('aria-pressed', isDone(e));
    b.title = isDone(e) ? 'Click to unmark' : '';
  }

  // ---------- pins: one per X/Z spot ----------
  // Pokeloot with the same X and Z (stacked at different heights) share one pin.
  const groups = new Map();
  for (const e of entries) {
    const [x, , z] = e.coords;
    if (x == null || z == null) continue;
    const key = `${x},${z}`;
    let g = groups.get(key);
    if (!g) groups.set(key, g = { ll: pxToLL(...toPixel(+x, +z)), all: [], shown: [] });
    g.all.push(e);
    e.group = g;
    e.ll = g.ll;
  }
  for (const g of groups.values()) g.all.sort((a, b) => +b.coords[1] - +a.coords[1]);   // highest first

  let q = '', cat = '', selected = null, fitTimer;
  // chosen area, remembered in this browser
  const AREA_KEY = 'odyssey-pokeloot-area';
  let area = (() => { try { return localStorage.getItem(AREA_KEY) || ''; } catch { return ''; } })();
  if (!areaNames.includes(area)) area = '';

  // The pin shows only the pokeloot that match the search: a number when there are
  // several, split red/gold when they differ, faded once all of them are collected.
  function icon(g) {
    const s = g.shown;
    const balls = new Set(s.map(e => e.ball));
    const cls = ['pin', balls.size > 1 ? 'mixed' : [...balls][0] || 'red'];
    if (selected === g) cls.push('on');
    if (s.length && s.every(isDone)) cls.push('done');
    return L.divIcon({
      className: cls.join(' '), html: `<i></i>${s.length > 1 ? `<b>${s.length}</b>` : ''}`,
      iconSize: [22, 22], iconAnchor: [11, 11], popupAnchor: [0, -10],
    });
  }
  const refreshIcon = g => g?.marker?.setIcon(icon(g));

  // One block per pokeloot, built once and reused, so its picture keeps loading/showing
  // when Leaflet redraws the popup.
  function sectionEl(e) {
    if (e.secEl) return e.secEl;
    const d = document.createElement('section');
    d.className = 'pl';
    d.innerHTML = `
      <div class="row">${lootHtml(e)}</div>
      <div class="row xyz">${xyzHtml(e.coords)}</div>
      <p class="lnote">${noteHtml(e.note, false)}</p>
      ${e.image ? `<button class="shot" type="button" data-img="${esc(e.image)}" title="View larger" hidden><img alt="Screenshot of this pokeloot"></button>` : ''}
      <div class="row">
        <button class="btn small collect" type="button" data-collect="${e.n}"></button>
        <button class="btn small" type="button" data-copy="${e.n}">Copy coords</button>
      </div>`;
    setCollectBtn(d.querySelector('[data-collect]'), e);
    // look for images/x_y_z.jpg: show it if it exists, drop the slot if it doesn't
    const shot = d.querySelector('.shot');
    if (shot) {
      const img = shot.querySelector('img');
      const refit = () => { if (e.group.marker?.isPopupOpen()) e.group.marker.getPopup().update(); };
      img.onload = () => { shot.hidden = false; refit(); };
      img.onerror = () => { shot.remove(); refit(); };
      img.src = e.image;
    }
    return (e.secEl = d);
  }

  function popupEl(g) {
    const s = g.shown;
    if (!g.popEl) g.popEl = document.createElement('div');
    g.popEl.className = s.length > 1 ? 'pop stacked' : 'pop';
    const head = document.createElement('h3');
    head.textContent = s[0]?.area || '';
    const parts = [head];
    if (s.length > 1) {
      const p = document.createElement('p');
      p.className = 'stack-note';
      p.textContent = `${s.length} pokeloot stacked here, highest first`;
      parts.push(p);
    }
    g.popEl.replaceChildren(...parts, ...s.map(sectionEl));
    return g.popEl;
  }

  for (const g of groups.values()) {
    g.shown = g.all;
    g.marker = L.marker(g.ll, { icon: icon(g), title: g.all.map(e => e.loot).join(' · '), riseOnHover: true })
      .bindPopup(() => popupEl(g), { maxWidth: 320, minWidth: 240, maxHeight: 520 })
      .on('popupopen', () => select(g))
      .on('popupclose', () => select(null));
  }

  // ---------- area names on the map ----------
  // Each area's name sits in the middle of its pins (the centre of the box around them).
  // Labels sit above the pins but never catch clicks, so pins underneath stay clickable.
  // Areas listed in hideLabels in data.js get no name on the map.
  map.createPane('labels').style.zIndex = 650;
  map.getPane('labels').style.pointerEvents = 'none';
  const noLabel = new Set(DATA.hideLabels || []);
  const areaLabels = areaNames.filter(name => !noLabel.has(name)).map(name => {
    const pts = entries.filter(e => e.area === name && e.ll).map(e => e.ll);
    if (!pts.length) return null;
    const marker = L.marker(L.latLngBounds(pts).getCenter(), {
      icon: L.divIcon({ className: 'area-label', html: `<span>${esc(name)}</span>`, iconSize: null }),
      interactive: false, keyboard: false, pane: 'labels', zIndexOffset: pts.length,   // bigger areas on top
    });
    return { name, marker, size: pts.length };
  }).filter(Boolean);

  // Show the names of areas that have pins showing. Names may overlap; the area with
  // more pokeloot is drawn on top.
  function layoutLabels() {
    const shownAreas = new Set();
    for (const g of groups.values()) for (const e of g.shown) shownAreas.add(e.area);
    for (const l of areaLabels) {
      const want = shownAreas.has(l.name);
      if (want && !map.hasLayer(l.marker)) l.marker.addTo(map);
      if (!want && map.hasLayer(l.marker)) map.removeLayer(l.marker);
    }
  }
  map.on('zoomend', () => { $('#map').classList.toggle('near', map.getZoom() >= -1); layoutLabels(); });

  // ---------- search ----------
  function select(g) {
    const prev = selected;
    selected = g;
    refreshIcon(prev);
    refreshIcon(g);
    for (const b of document.querySelectorAll('.res')) b.classList.toggle('on', g != null && entries[+b.dataset.i]?.group === g);
  }

  // area picker + progress (x/y, %) for the chosen area, or for everything
  function renderArea() {
    const stat = list => ({ c: list.filter(isDone).length, n: list.length });
    const opt = (value, label, st) => {
      const on = value === area, p = st.n ? st.c / st.n * 100 : 0;
      return `<li role="option" aria-selected="${on}"><button class="opt${on ? ' on' : ''}${st.n && st.c === st.n ? ' full' : ''}" type="button" data-area="${esc(value)}" style="--p:${p}%">
        <span class="o-name">${esc(label)}</span><span class="o-n">${st.c}/${st.n} · ${pct(st.c, st.n)}%</span></button></li>`;
    };
    $('#area-list').innerHTML = opt('', 'All areas', stat(entries)) +
      areaNames.map(a => opt(a, a, stat(entries.filter(e => e.area === a)))).join('');
    $('#area-label').textContent = area || 'All areas';

    const list = area ? entries.filter(e => e.area === area) : entries;
    const st = stat(list);
    $('#prog').innerHTML = `
      <span class="a-top"><span class="a-name">${area ? esc(area) : 'All areas'}</span><span class="a-pct">${pct(st.c, st.n)}%</span></span>
      <span class="a-bot">${area
        ? `<span class="segs">${list.map(e => `<i class="${e.ball}${isDone(e) ? ' on' : ''}"></i>`).join('')}</span>`
        : `<span class="bar"><i style="width:${st.n ? st.c / st.n * 100 : 0}%"></i></span>`}<span class="a-n">${st.c}/${st.n}</span></span>`;
    $('#prog').setAttribute('aria-label', `${area || 'All areas'}: ${st.c} of ${st.n} pokeloot collected, ${pct(st.c, st.n)}%`);
  }

  function render(fit) {
    const nq = fold(q);
    const inArea = e => !area || e.area === area;
    const match = e => inArea(e) && (!cat || e.cat === cat) && (!nq || e.hay.includes(nq));
    const rows = entries.filter(match);

    for (const g of groups.values()) {
      const before = g.shown;
      g.shown = g.all.filter(match);
      if (!g.shown.length) { if (map.hasLayer(g.marker)) map.removeLayer(g.marker); continue; }
      if (!map.hasLayer(g.marker)) g.marker.addTo(map);
      refreshIcon(g);
      if (g.marker.isPopupOpen() && before.length !== g.shown.length) g.marker.getPopup().update();
    }

    renderArea();
    layoutLabels();

    // category buttons, counted within the chosen area
    $('#cats').innerHTML = catNames.map(c => {
      const n = entries.filter(e => e.cat === c && inArea(e)).length;
      return `<button class="cat" type="button" data-cat="${esc(c)}" aria-pressed="${c === cat}"${n || c === cat ? '' : ' disabled'}><span>${esc(c)}</span><b>${n}</b></button>`;
    }).join('');

    const filtered = nq || area || cat;
    const done = rows.filter(isDone).length;
    const parts = [cat && esc(cat), nq && `“${esc(q)}”`, area && esc(area)].filter(Boolean);
    $('#info').innerHTML = filtered
      ? `<strong>${rows.length}</strong> pokeloot · ${parts.join(' · ')} · ${done} collected`
      : `<strong>${entries.length}</strong> pokeloot on the map. Search an item or pick a category to filter.`;

    $('#list').innerHTML = !filtered ? '' : rows.length ? rows.map(e => `
      <li><button class="res${isDone(e) ? ' done' : ''}${selected && selected === e.group ? ' on' : ''}" type="button" data-i="${entries.indexOf(e)}">
        <span class="top-line"><h3>${esc(e.area)}${isDone(e) ? ' <small>✓ Collected</small>' : ''}</h3>${lootHtml(e)}</span>
        <span class="xyz">${xyzHtml(e.coords)}</span>
        <span class="lnote">${noteHtml(e.note, true)}</span>
      </button></li>`).join('')
      : `<li class="empty"><strong>Nothing found</strong>No pokeloot matches ${parts.join(' · ')}.</li>`;

    clearTimeout(fitTimer);
    if (fit) fitTimer = setTimeout(() => { if (filtered) fitTo(rows.filter(e => e.ll).map(e => e.ll)); }, 350);
  }

  // Zoom so every given pin fits in the part of the map the side panel doesn't cover:
  // right of the panel on wide screens, below it on phones.
  const freeTopLeft = pad => {
    const m = $('#map').getBoundingClientRect(), side = $('#side').getBoundingClientRect();
    return wide() ? [Math.max(pad, side.right - m.left + pad), pad] : [pad, Math.max(pad, side.bottom - m.top + pad)];
  };
  // "All areas": back to the whole map, beside the panel
  const showWholeMap = () => map.flyToBounds(bounds, { paddingTopLeft: freeTopLeft(0), duration: 0.7 });

  function fitTo(pts) {
    if (!pts.length) return;
    const pad = 48;
    const topLeft = freeTopLeft(pad);
    // several pins: zoom as far as they fit (up to the map's max); a single pin: stop at full detail
    map.flyToBounds(L.latLngBounds(pts), { paddingTopLeft: topLeft, paddingBottomRight: [pad + 24, pad], maxZoom: pts.length > 1 ? map.getMaxZoom() : 0, duration: 0.7 });
  }

  $('#notice').hidden = !!DATA.map?.calibrated;

  $('#q').addEventListener('input', () => { q = $('#q').value.trim(); render(true); });
  // ---------- area dropdown ----------
  const openPicker = open => {
    $('#area-list').hidden = !open;
    $('#area-btn').setAttribute('aria-expanded', open);
    if (open) ($('#area-list .opt.on') || $('#area-list .opt'))?.focus({ preventScroll: true });
    if (open) $('#area-list .opt.on')?.scrollIntoView({ block: 'nearest' });
  };
  $('#area-btn').addEventListener('click', () => openPicker($('#area-list').hidden));
  $('#area-list').addEventListener('click', ev => {
    const o = ev.target.closest('.opt');
    if (!o) return;
    area = o.dataset.area;
    try { localStorage.setItem(AREA_KEY, area); } catch {}
    openPicker(false);
    $('#area-btn').focus();
    render(true);
    if (!area && !q) showWholeMap();
  });
  $('#area-list').addEventListener('keydown', ev => {
    const opts = [...document.querySelectorAll('#area-list .opt')];
    const i = opts.indexOf(document.activeElement);
    const go = j => { ev.preventDefault(); opts[Math.max(0, Math.min(opts.length - 1, j))]?.focus(); };
    if (ev.key === 'ArrowDown') go(i + 1);
    if (ev.key === 'ArrowUp') go(i - 1);
    if (ev.key === 'Home') go(0);
    if (ev.key === 'End') go(opts.length - 1);
    if (ev.key === 'Escape') { ev.stopPropagation(); openPicker(false); $('#area-btn').focus(); }
  });
  document.addEventListener('click', ev => { if (!ev.target.closest('.picker')) openPicker(false); });

  // ---------- clicks ----------
  const toast = msg => {
    const t = $('#toast');
    t.textContent = msg; t.style.opacity = 1;
    clearTimeout(toast.h); toast.h = setTimeout(() => (t.style.opacity = 0), 1800);
  };
  const copy = async text => {
    try { await navigator.clipboard.writeText(text); toast(`Copied ${text}`); } catch { toast(text); }
  };

  document.addEventListener('click', ev => {
    // coordinates inside a note: copy them, and don't also open the row they sit in
    const nc = ev.target.closest('.ncoord');
    if (nc) { ev.stopPropagation(); copy(nc.dataset.copyText); return; }
    const b = ev.target.closest('button');
    if (!b) return;
    if (b.dataset.cat != null) {
      cat = cat === b.dataset.cat ? '' : b.dataset.cat;   // click again to clear
      render(true);
      if (!cat && !area && !q) showWholeMap();
    }
    if (b.dataset.collect != null) toggleCollected(entries.find(e => e.n === +b.dataset.collect));
    if (b.dataset.copy != null) copy(entries.find(e => e.n === +b.dataset.copy).coords.join(' '));
    if (b.dataset.img != null) openLightbox(b.dataset.img);
    if (b.id === 'lightbox') closeLightbox();
    if (b.classList.contains('res')) {
      const e = entries[+b.dataset.i];
      const g = e?.group;
      if (!g?.marker) return;
      map.flyTo(g.ll, Math.max(map.getZoom(), -1), { duration: 0.6 });
      map.once('moveend', () => { g.marker.openPopup(); e.secEl?.scrollIntoView({ block: 'nearest' }); });
      if (!wide()) setFold(false);
    }
  });

  // ---------- full-size picture ----------
  function openLightbox(src) {
    $('#lightbox img').src = src;
    $('#lightbox').hidden = false;
    $('#lightbox').focus();
  }
  function closeLightbox() {
    $('#lightbox').hidden = true;
    $('#lightbox img').removeAttribute('src');
  }
  document.addEventListener('keydown', ev => {
    const nc = ev.target.closest?.('span.ncoord');
    if (nc && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); ev.stopPropagation(); copy(nc.dataset.copyText); }
  });
  document.addEventListener('keydown', ev => { if (ev.key === 'Escape' && !$('#lightbox').hidden) closeLightbox(); });

  function setFold(open) {
    $('#fold').setAttribute('aria-expanded', open);
    $('#fold').title = open ? 'Hide list' : 'Show list';
    $('#sidebody').hidden = !open;
  }
  $('#fold').addEventListener('click', () => setFold($('#fold').getAttribute('aria-expanded') !== 'true'));

  // live X / Z under the cursor (plus the map pixel while the map isn't calibrated)
  map.on('mousemove', ev => {
    const [px, py] = llToPx(ev.latlng).map(Math.round);
    const [wx, wz] = toWorld(px, py).map(Math.round);
    $('#readout').textContent = `X ${wx}  Z ${wz}` + (DATA.map?.calibrated ? '' : `   ·   pixel ${px}, ${py}`);
  });
  map.on('mouseout', () => { $('#readout').textContent = ''; });

  render(false);
})();