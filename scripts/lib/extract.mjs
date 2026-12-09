// Shared DOM collector used by BOTH scripts/inventory.mjs (on the design) and
// scripts/parity.mjs (on the built app), so the two element lists are directly
// comparable. The `*InPage` functions are serialised and run inside the browser,
// so they must be self-contained (no closures over module scope).

export const collectInPage = () => {
  const norm = (s) => (s || '').replace(/[  ]/g, ' ').replace(/\s+/g, ' ').trim();
  const txt = (el) => norm(el.innerText || el.textContent || '');
  const isVisible = (el) => {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 || r.height > 0;
  };
  const NATIVE =
    'button,a[href],input,select,textarea,summary,[role=button],[role=tab],[role=switch],[role=menuitem],[role=checkbox],[role=radio],[role=option],[role=link]';
  const LANDMARK = new Set(['nav', 'header', 'footer', 'aside', 'section', 'article', 'form', 'dialog', 'fieldset', 'table', 'main']);
  const LROLE = new Set(['dialog', 'alertdialog', 'menu', 'tablist', 'toolbar', 'region', 'group', 'status', 'alert']);
  const isPtr = (c) => c.matches(NATIVE) || getComputedStyle(c).cursor === 'pointer';

  const locOf = (el) => {
    const parts = [];
    let n = el.parentElement;
    while (n && n !== document.body && parts.length < 3) {
      const tag = n.tagName.toLowerCase();
      const role = n.getAttribute('role');
      const al = n.getAttribute('aria-label');
      if (LANDMARK.has(tag) || (role && LROLE.has(role)) || (al && !/^(button|a|input|svg)$/.test(tag))) {
        const h = n.querySelector('h1,h2,h3,h4,legend,caption,[role=heading]');
        const name = al || (h && !el.contains(h) ? txt(h).slice(0, 48) : '');
        parts.unshift(tag + (role && role !== 'region' ? `(${role})` : '') + (name ? `[${name}]` : ''));
      }
      n = n.parentElement;
    }
    return parts.join(' › ');
  };

  const labelOf = (el) => {
    let t = '';
    if (el.id) {
      const l = document.querySelector(`label[for="${CSS.escape(el.id)}"]`);
      if (l) t = txt(l);
    }
    if (!t) {
      const l = el.closest('label');
      if (l) {
        const c = l.cloneNode(true);
        c.querySelectorAll('input,select,textarea').forEach((x) => x.remove());
        t = norm(c.textContent);
      }
    }
    if (!t && el.getAttribute('aria-labelledby')) {
      t = el
        .getAttribute('aria-labelledby')
        .split(/\s+/)
        .map((i) => document.getElementById(i))
        .filter(Boolean)
        .map(txt)
        .join(' ');
    }
    if (!t) t = el.getAttribute('aria-label') || '';
    if (!t) {
      const p = el.previousElementSibling;
      if (p && !p.matches('input,select,textarea,button')) t = txt(p);
      if (!t && el.parentElement) {
        const pp = el.parentElement.previousElementSibling;
        if (pp && !pp.querySelector('input,select,textarea,button') && txt(pp).length < 60) t = txt(pp);
      }
    }
    return norm(t);
  };

  const classify = (el) => {
    const tag = el.tagName.toLowerCase();
    const role = el.getAttribute('role');
    const type = (el.getAttribute('type') || '').toLowerCase();
    if (role === 'switch') return 'toggle';
    if (role === 'tab') return 'tab';
    if (role === 'menuitem') return 'menu-item';
    if (role === 'checkbox') return 'checkbox';
    if (role === 'radio') return 'radio';
    if (tag === 'input') {
      if (type === 'checkbox') return 'checkbox';
      if (type === 'radio') return 'radio';
      if (type === 'range') return 'range';
      if (type === 'file') return 'file';
      if (type === 'submit' || type === 'button') return 'button';
      return 'input';
    }
    if (tag === 'select') return 'select';
    if (tag === 'textarea') return 'textarea';
    if (tag === 'summary') return 'disclosure';
    if (tag === 'a' || role === 'link') return 'link';
    return 'button';
  };
  const FIELD = new Set(['input', 'select', 'textarea', 'checkbox', 'radio', 'range', 'file']);

  // ---- interactive elements ----------------------------------------------
  const all = [...document.querySelectorAll('body *')];
  const nativeSet = new Set([...document.querySelectorAll(NATIVE)]);
  const clickables = [];
  for (const el of all) {
    if (el.closest('svg')) continue;
    if (nativeSet.has(el)) clickables.push({ el, nat: true });
    else if (getComputedStyle(el).cursor === 'pointer' && !el.closest(NATIVE) && !el.querySelector(NATIVE)) clickables.push({ el, nat: false });
    else if (el.hasAttribute('tabindex') && el.getAttribute('tabindex') !== '-1') clickables.push({ el, nat: false });
  }

  window.__clickables = clickables.map((c) => c.el);
  const elements = clickables.map(({ el, nat }, idx) => {
    const kind = nat ? classify(el) : 'clickable';
    const label = FIELD.has(kind) ? labelOf(el) : el.getAttribute('aria-label') || txt(el) || el.getAttribute('title') || '';
    const a = (n) => el.getAttribute(n);
    const out = { idx, kind, label: norm(label).slice(0, 140), loc: locOf(el), visible: isVisible(el) };
    if (!FIELD.has(kind)) out.text = txt(el).slice(0, 140);
    if (a('aria-label')) out.ariaLabel = a('aria-label');
    if (el.tagName === 'A') out.href = a('href');
    if (kind === 'input' || kind === 'textarea' || kind === 'select') {
      out.type = el.tagName === 'SELECT' ? 'select' : el.tagName === 'TEXTAREA' ? 'textarea' : a('type') || 'text';
      if (a('placeholder')) out.placeholder = a('placeholder');
      if (el.required || a('aria-required') === 'true') out.required = true;
      if (a('name')) out.name = a('name');
      if (el.tagName === 'SELECT') out.options = [...el.options].map((o) => norm(o.textContent));
      else if (el.value) out.value = el.value.slice(0, 80);
    }
    if (kind === 'checkbox' || kind === 'radio' || kind === 'toggle') out.checked = el.checked ?? a('aria-checked') === 'true';
    for (const n of ['aria-haspopup', 'aria-expanded', 'aria-pressed', 'aria-selected', 'aria-current', 'aria-controls', 'aria-disabled', 'aria-sort', 'role'])
      if (a(n) != null) out[n] = a(n);
    if (el.disabled) out.disabled = true;
    if (a('title')) out.title = a('title');
    const w = el.getBoundingClientRect();
    out.box = [Math.round(w.x), Math.round(w.y + scrollY), Math.round(w.width), Math.round(w.height)];

    const navEl = el.closest('nav');
    if (navEl && !FIELD.has(kind)) {
      for (const s of el.querySelectorAll('span,small,em,b,div')) {
        if (s.children.length) continue;
        const t = txt(s);
        if (/^(P\d|W\d+)$/.test(t)) out.phase = t;
        else if (/^\d{1,3}\+?$/.test(t)) out.badge = t;
      }
      if (out.phase) out.label = norm(out.label.replace(new RegExp(`\\s*${out.phase}$`), ''));
      out.nav = true;
      out.navName = navEl.getAttribute('aria-label') || '';
    }
    if (/^[⋯…⋮·]{1,3}$/.test(out.text || '') || /^(actions|plus d.actions)/i.test(out.ariaLabel || '')) out.rowMenu = true;
    if (/export|télécharger|csv|excel|xlsx|pdf/i.test(out.label)) out.export = [...new Set((out.label.match(/csv|excel|xlsx|pdf/gi) || []).map((s) => s.toUpperCase()))];
    const tr = el.closest('tr');
    if (tr) {
      out.inTable = true;
      if (el.closest('thead')) out.inHead = true;
      else out.rowText = txt(tr).slice(0, 60);
    }
    const par = el.parentElement;
    if (par) {
      const grp = [...par.children].filter(isPtr);
      if (grp.length >= 2 && grp.includes(el)) {
        out.group = grp.length;
        out.groupIndex = grp.indexOf(el);
        const r = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;
        if (kind === 'button' || kind === 'clickable' || kind === 'link' || kind === 'tab') {
          if (out['aria-selected'] != null || out.role === 'tab') out.sub = 'tab';
          else if (out['aria-pressed'] != null) out.sub = 'segment';
          else if (w.height <= 40 && r >= 10 && !out.nav) out.sub = 'chip';
        }
      }
    }
    return out;
  });

  // ---- tables ---------------------------------------------------------------
  const PAGER = /\d+\s*[–\-]\s*\d+\s*(sur|of|من|\/)\s*\d+/i;
  const tables = [...document.querySelectorAll('table,[role=table],[role=grid]')].map((t) => {
    const card = t.closest('section,article,aside,div[style*="border-radius"]') || t.parentElement;
    const ths = [...t.querySelectorAll('thead th, [role=columnheader]')];
    const columns = (ths.length ? ths : [...t.querySelectorAll('tr:first-child th, tr:first-child td')]).map((th) => {
      const label = txt(th);
      const sortable = !!th.querySelector('button,a') || th.hasAttribute('aria-sort') || /[▲▼↑↓↕⇅]/.test(label) || getComputedStyle(th).cursor === 'pointer';
      return { label: label.replace(/\s*[▲▼↑↓↕⇅]+\s*$/, ''), sortable, ariaSort: th.getAttribute('aria-sort') || undefined };
    });
    const rows = [...t.querySelectorAll('tbody tr')];
    const rowActs = new Map();
    for (const r of rows)
      for (const c of r.querySelectorAll(NATIVE)) {
        const l = norm(c.getAttribute('aria-label') || txt(c)) || '(sans libellé)';
        rowActs.set(l, (rowActs.get(l) || 0) + 1);
      }
    const cardText = card ? txt(card) : '';
    const pager = (cardText.match(PAGER) || [])[0];
    const pagerBtns = card ? [...card.querySelectorAll('button,a')].filter((b) => !t.contains(b) && /^(‹|›|«|»|<|>|précédent|suivant|page\s*\d+|\d+)$/i.test(txt(b) || b.getAttribute('aria-label') || '')).map((b) => norm(txt(b) || b.getAttribute('aria-label'))) : [];
    const h = card && card.querySelector('h1,h2,h3,h4,caption');
    const caption = t.querySelector('caption');
    return {
      title: caption ? txt(caption) : h ? txt(h).slice(0, 60) : '',
      columns,
      rowCount: rows.length,
      rowActions: [...rowActs.entries()].map(([label, n]) => ({ label, n })),
      pagination: pager || pagerBtns.length ? { text: pager || '', buttons: pagerBtns } : null,
      firstRow: rows[0] ? [...rows[0].children].map((c) => txt(c).slice(0, 40)) : [],
    };
  });

  // ---- charts ---------------------------------------------------------------
  const SERIES = { '#3f65ae': 'Production', '#f6c344': 'Consommation', '#168760': 'Autoconsommation', '#7f64c5': 'Injection', '#c3454e': 'Complément STEG' };
  const hex = (c) => {
    if (!c || c === 'none' || c.startsWith('url(')) return null;
    const m = c.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    if (m) return '#' + [m[1], m[2], m[3]].map((n) => (+n).toString(16).padStart(2, '0')).join('');
    return c.startsWith('#') ? c.toLowerCase() : null;
  };
  const charts = [];
  for (const svg of document.querySelectorAll('svg')) {
    const r = svg.getBoundingClientRect();
    if (r.width < 90 || r.height < 50) continue;
    const shapes = [...svg.querySelectorAll('path,rect,circle,polyline,line,polygon,ellipse')];
    if (shapes.length < 3) continue;
    const rects = svg.querySelectorAll('rect').length;
    const lines = [...svg.querySelectorAll('polyline,path')].filter((p) => (p.getAttribute('fill') || '') === 'none' && p.getAttribute('stroke'));
    const areas = [...svg.querySelectorAll('path,polygon')].filter((p) => p.getAttribute('fill') && p.getAttribute('fill') !== 'none' && (p.getAttribute('d') || p.getAttribute('points') || '').length > 60);
    const donut = [...svg.querySelectorAll('circle')].filter((c) => c.getAttribute('stroke-dasharray'));
    let type = 'chart';
    if (donut.length) type = 'donut';
    else if (rects >= 4 && !lines.length) type = 'bar';
    else if (rects >= 4 && lines.length) type = 'bar+line';
    else if (areas.length && lines.length) type = 'area';
    else if (lines.length) type = 'line';
    const colors = new Set();
    for (const s of shapes) {
      for (const k of ['stroke', 'fill']) {
        const c = hex(getComputedStyle(s)[k]);
        if (c && SERIES[c]) colors.add(c);
      }
    }
    const card = svg.closest('section,article,div[style*="border-radius"]');
    const legend = [];
    if (card)
      for (const sp of card.querySelectorAll('span,i,div')) {
        if (sp.children.length) continue;
        const bg = hex(getComputedStyle(sp).backgroundColor);
        const w = sp.getBoundingClientRect().width;
        if (bg && w > 0 && w <= 16 && sp.nextSibling) {
          const lab = norm((sp.parentElement && sp.parentElement.textContent) || '');
          if (lab && lab.length < 60) legend.push({ color: bg, label: lab });
        }
      }
    const h = card && card.querySelector('h2,h3,h4');
    charts.push({
      type,
      size: [Math.round(r.width), Math.round(r.height)],
      title: h ? txt(h).slice(0, 60) : '',
      series: [...colors].map((c) => ({ color: c, name: SERIES[c] })),
      legend: legend.slice(0, 8),
      aria: svg.getAttribute('aria-label') || svg.getAttribute('role') || undefined,
      texts: [...svg.querySelectorAll('text')].map((x) => norm(x.textContent)).filter(Boolean).slice(0, 24),
    });
  }

  // ---- landmarks / regions / states ----------------------------------------
  const headings = [...document.querySelectorAll('h1,h2,h3,h4')].filter(isVisible).map((h) => ({ level: +h.tagName[1], text: txt(h).slice(0, 100) }));
  const regions = [];
  for (const el of document.querySelectorAll('dialog,[role=dialog],[role=alertdialog],[aria-modal],[role=status],[role=alert],[aria-live],[aria-busy=true]')) {
    regions.push({ kind: el.getAttribute('role') || (el.tagName === 'DIALOG' ? 'dialog' : el.hasAttribute('aria-live') ? 'live' : 'busy'), label: el.getAttribute('aria-label') || '', text: txt(el).slice(0, 160), visible: isVisible(el) });
  }
  const STATE_RX = [
    ['empty', /aucun[e]?\b|pas encore|première fois|rien à afficher|no results|vide\b/i],
    ['loading', /chargement|loading|skeleton/i],
    ['error', /erreur|impossible de|échec|réessayer/i],
    ['read-only', /lecture seule/i],
    ['waiting', /en attente/i],
  ];
  const stateHits = [];
  for (const el of document.querySelectorAll('body *')) {
    if (el.children.length > 3) continue;
    const t = txt(el);
    if (!t || t.length > 200) continue;
    for (const [k, rx] of STATE_RX) if (rx.test(t) && !el.closest('button,a,th,td')) stateHits.push({ state: k, text: t.slice(0, 140) });
  }

  // ---- all visible strings --------------------------------------------------
  const strings = [];
  const seen = new Set();
  const add = (s, src) => {
    s = norm(s);
    if (!s || seen.has(s)) return;
    seen.add(s);
    strings.push(src ? { s, src } : { s });
  };
  const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = tw.nextNode(); n; n = tw.nextNode()) {
    const p = n.parentElement;
    if (!p || /^(SCRIPT|STYLE|NOSCRIPT)$/.test(p.tagName)) continue;
    add(n.textContent);
  }
  for (const el of document.querySelectorAll('[aria-label],[placeholder],[title],[alt]'))
    for (const k of ['aria-label', 'placeholder', 'title', 'alt']) if (el.getAttribute(k)) add(el.getAttribute(k), k);
  for (const o of document.querySelectorAll('option')) add(o.textContent, 'option');

  const lang = document.documentElement.lang || '';
  const dir = document.documentElement.dir || getComputedStyle(document.body).direction || '';
  const title = document.title;
  const h1 = (document.querySelector('h1') || {}).textContent;
  return { title, lang, dir, h1: norm(h1), headings, elements, tables, charts, regions, stateHits, strings };
};

/** Mark every current node as "seen" so a later diff finds what a click added. */
export const markSeenInPage = () => {
  window.__seen = new WeakSet(document.querySelectorAll('*'));
  const tx = [];
  const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = tw.nextNode(); n; n = tw.nextNode()) {
    const p = n.parentElement;
    if (p && !/^(SCRIPT|STYLE)$/.test(p.tagName)) {
      const t = n.textContent.replace(/\s+/g, ' ').trim();
      if (t) tx.push(t);
    }
  }
  window.__seenText = new Set(tx);
  window.__seenAttrs = new Map([...document.querySelectorAll('[aria-expanded],[aria-pressed],[aria-selected],[aria-checked]')].map((e, i) => [e, ['aria-expanded', 'aria-pressed', 'aria-selected', 'aria-checked'].map((a) => e.getAttribute(a)).join('|')]));
};

/** After an action: what appeared? Classified as dialog/drawer/menu/toast/panel. */
export const diffSeenInPage = () => {
  const norm = (s) => (s || '').replace(/[  ]/g, ' ').replace(/\s+/g, ' ').trim();
  const NATIVE = 'button,a[href],input,select,textarea,summary,[role=button],[role=tab],[role=switch],[role=menuitem],[role=checkbox],[role=radio]';
  const vw = innerWidth, vh = innerHeight;
  const added = [...document.querySelectorAll('*')].filter((e) => !window.__seen.has(e) && !/^(SCRIPT|STYLE)$/.test(e.tagName));
  const addedSet = new Set(added);
  const roots = added.filter((e) => !addedSet.has(e.parentElement));
  const newText = [];
  const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = tw.nextNode(); n; n = tw.nextNode()) {
    const p = n.parentElement;
    if (!p || /^(SCRIPT|STYLE)$/.test(p.tagName)) continue;
    const t = n.textContent.replace(/\s+/g, ' ').trim();
    if (t && !window.__seenText.has(t)) newText.push(t);
  }
  const attrChanges = [];
  for (const [e, prev] of window.__seenAttrs) {
    if (!e.isConnected) continue;
    const cur = ['aria-expanded', 'aria-pressed', 'aria-selected', 'aria-checked'].map((a) => e.getAttribute(a)).join('|');
    if (cur !== prev) attrChanges.push({ label: norm(e.getAttribute('aria-label') || e.textContent).slice(0, 60), from: prev, to: cur });
  }
  const out = [];
  for (const r of roots) {
    let anc = r, pos = 'static', fixedEl = null;
    for (let e = r; e && e !== document.body; e = e.parentElement) {
      const p = getComputedStyle(e).position;
      if (p === 'fixed' || p === 'absolute' || p === 'sticky') { pos = p; fixedEl = e; break; }
    }
    const host = fixedEl || r;
    const b = host.getBoundingClientRect();
    const role = host.getAttribute('role') || r.getAttribute('role') || (host.querySelector('[role=dialog]') ? 'dialog' : '');
    const live = host.getAttribute('aria-live') || host.querySelector('[aria-live]') || role === 'status' || role === 'alert';
    const items = [...host.querySelectorAll(NATIVE)];
    const fields = items.filter((i) => /^(input|select|textarea)$/i.test(i.tagName));
    let kind = 'panel';
    if (role === 'dialog' || role === 'alertdialog' || host.hasAttribute('aria-modal') || (pos === 'fixed' && b.width >= vw * 0.8 && b.height >= vh * 0.8) || (pos === 'fixed' && fields.length >= 1 && b.width > 280 && items.length >= 2)) {
      kind = 'dialog';
      const dlg = host.querySelector('[role=dialog],dialog') || host;
      const db = dlg.getBoundingClientRect();
      if (db.height >= vh * 0.85 && db.width <= vw * 0.65 && (db.right >= vw - 4 || db.left <= 4) ) kind = 'drawer';
    } else if (live || (pos !== 'static' && items.length <= 1 && b.height < 140 && (b.bottom > vh - 160 || b.top < 120) && norm(host.textContent).length > 4)) kind = 'toast';
    else if (pos !== 'static' && items.length >= 1 && b.width * b.height < vw * vh * 0.4) kind = 'menu';
    out.push({
      kind, pos,
      box: [Math.round(b.x), Math.round(b.y), Math.round(b.width), Math.round(b.height)],
      text: norm(host.textContent).slice(0, 400),
      heading: norm((host.querySelector('h1,h2,h3,h4,[role=heading]') || {}).textContent || '').slice(0, 80),
      items: items.map((i) => ({ kind: i.tagName.toLowerCase(), label: norm(i.getAttribute('aria-label') || i.textContent || i.getAttribute('placeholder') || '').slice(0, 80), type: i.getAttribute('type') || undefined, required: i.required || undefined })),
    });
  }
  // dedupe identical hosts
  const uniq = [];
  const seenK = new Set();
  for (const o of out) { const k = o.kind + o.text.slice(0, 80); if (!seenK.has(k)) { seenK.add(k); uniq.push(o); } }
  return { added: uniq, newText: [...new Set(newText)].slice(0, 80), attrChanges: attrChanges.slice(0, 10) };
};
