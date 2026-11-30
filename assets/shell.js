/* Mabs · shell shared by every page: sprite, header + phone menu, footer, bag (kept across pages),
   drawer, toast, reveal, dark sections, doorway transitions. Needs catalog.js. */
window.Mabs = window.Mabs || {};
if (!Mabs.wall) Mabs.wall = { dim: 0, sweep() {} }; // no live plaster wall any more: a still tadelakt photo sits behind every page
window.Mabs = window.Mabs || {};
(() => {
  const M = Mabs, P = M.P, fmt = M.fmt;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  M.$ = $; M.$$ = $$; M.RM = RM;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  M.clamp = clamp;

  /* sprite (icons + logo symbols) */
  fetch('assets/sprite.svg').then(r => r.text()).then(t => { const d = document.createElement('div'); d.setAttribute('aria-hidden', 'true'); d.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden'; d.innerHTML = t; document.body.prepend(d) }).catch(() => {});
  const ic = (id, cls = 'ic') => `<svg class="${cls}" aria-hidden="true"><use href="#${id}"/></svg>`;
  M.ic = ic;

  /* header + phone menu */
  const page = document.body.dataset.page || '';
  const NAV = [['index.html#vitrine', 'La vitrine', 'vitrine'], ['collection.html', 'Collection', 'collection'], ['index.html#cabines', 'Cabines', 'cabines'], ['boutique.html', 'La boutique', 'boutique']];
  const navLinks = cls => NAV.map(([h, t, k]) => `<a href="${h}"${k === page ? ' aria-current="page"' : ''}${cls ? ` class="${cls}"` : ''}>${t}</a>`).join('');
  document.body.insertAdjacentHTML('afterbegin', `
<header class="hd" id="hd">
  <a class="logo" href="index.html" aria-label="Mabs Outfitters, accueil"><svg aria-hidden="true"><use href="#mk"/></svg></a>
  <nav class="nav eyebrow" aria-label="Principale">${navLinks()}</nav>
  <div class="hd-r">
    <button class="bag-btn eyebrow" type="button" id="bagBtn" aria-label="Ouvrir le panier">${ic('i-bag')}<span class="bag-lab">Panier</span><span class="n num" id="bagN">0</span></button>
    <button class="menu-btn" type="button" id="menuBtn" aria-label="Menu" aria-expanded="false" aria-controls="mnav"><i></i><i></i></button>
  </div>
</header>
<div class="mnav" id="mnav" aria-hidden="true">
  <nav aria-label="Menu">${navLinks('display')}</nav>
  <p class="mnav-foot"><a href="${M.wa('Bonjour Mabs,')}" target="_blank" rel="noopener">${ic('i-chat')}WhatsApp ${M.SHOP.waTxt}</a><a href="https://www.instagram.com/${M.SHOP.ig}/" target="_blank" rel="noopener">${ic('i-photo')}@${M.SHOP.ig}</a></p>
</div>`);
  const mnav = $('#mnav'), menuBtn = $('#menuBtn');
  const setMenu = on => { mnav.classList.toggle('on', on); menuBtn.setAttribute('aria-expanded', on); mnav.setAttribute('aria-hidden', !on); document.body.classList.toggle('menu-on', on) };
  menuBtn.onclick = () => setMenu(!mnav.classList.contains('on'));
  $$('a', mnav).forEach(a => a.addEventListener('click', () => setMenu(false)));

  /* footer */
  const ft = $('footer[data-shell]');
  if (ft) {
    ft.className = 'ft'; ft.dataset.dark = '';
    ft.innerHTML = `<div class="wrap">
      <div class="big" data-reveal><svg viewBox="0 0 2400 1467" role="img" aria-label="Mabs Outfitters"><use href="#lk"/></svg></div>
      <div class="ft-grid">
        <div><span class="eyebrow">La boutique</span><p><a href="${M.SHOP.maps}" target="_blank" rel="noopener">${ic('i-pin')}${M.SHOP.addr}</a><br><span class="ft-hours">${M.SHOP.hours}</span><br><a href="tel:${M.SHOP.tel}">${ic('i-call')}<span class="num">${M.SHOP.telTxt}</span></a></p></div>
        <div><span class="eyebrow">Nous écrire</span><p><a href="https://wa.me/${M.SHOP.wa}" target="_blank" rel="noopener">${ic('i-chat')}WhatsApp <span class="num">${M.SHOP.waTxt}</span></a><br><a href="https://www.instagram.com/${M.SHOP.ig}/" target="_blank" rel="noopener">${ic('i-photo')}@${M.SHOP.ig}</a><span class="ft-soc">Instagram · <a href="https://www.tiktok.com/@${M.SHOP.ig}" target="_blank" rel="noopener">TikTok</a> · <a href="https://www.facebook.com/${M.SHOP.ig}" target="_blank" rel="noopener">Facebook</a></span></p></div>
        <div><span class="eyebrow">Échanges</span><p style="max-width:34ch">Échange sous 3 jours après l'achat. Le bon d'avoir reste valable 15 jours, l'avance 10 jours.</p></div>
      </div>
      <div class="note"><span>© Mabs Outfitters, ${M.SHOP.city}</span><span>Maquette Kiwi · photos générées et prix de démonstration</span></div>
    </div>`;
  }

  /* drawer, toast, maquette label */
  document.body.insertAdjacentHTML('beforeend', `
<div class="scrim" id="scrim"></div>
<aside class="drawer" id="drawer" role="dialog" aria-modal="true" aria-labelledby="drH" tabindex="-1">
  <div class="dr-top"><span class="eyebrow" id="drKind">La pièce</span><button class="dr-x" type="button" id="drX" aria-label="Fermer">${ic('i-close')}</button></div>
  <div class="dr-body" id="drBody"></div><div class="dr-act" id="drAct"></div>
</aside>
<div class="toast" id="toast" role="status" aria-live="polite"></div>
<span class="maquette">Maquette</span>`);

  let tt; M.toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2600) };

  /* bag, kept across pages */
  let bag = [];
  try { bag = JSON.parse(localStorage.getItem('mabsBag') || '[]').filter(x => P[x.id]) } catch (e) {}
  M.bag = bag;
  const subs = [];
  M.onBag = f => { subs.push(f); f(bag) };
  const saveBag = () => { try { localStorage.setItem('mabsBag', JSON.stringify(bag)) } catch (e) {} $('#bagN').textContent = $('#bagBtn').dataset.n = bag.length; subs.forEach(f => f(bag)) };
  M.addBag = (id, size) => { bag.push({ id, size }); saveBag(); const b = $('#bagBtn'); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump') };
  M.removeBag = i => { bag.splice(i, 1); saveBag() };
  $('#bagN').textContent = $('#bagBtn').dataset.n = bag.length;

  /* navigation helpers */
  M.go = sel => {
    const el = $(sel);
    if (!el) { location.href = 'index.html' + sel; return }
    scrollTo({ top: el.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(el).scrollMarginTop) || 96), behavior: RM ? 'auto' : 'smooth' });
  };
  $$('a[href*="#"]').forEach(a => a.addEventListener('click', e => {
    const u = new URL(a.href, location.href);
    if (u.pathname === location.pathname && u.hash && $(u.hash)) { e.preventDefault(); M.go(u.hash) }
  }));
  /* doorway: the clicked arch becomes the product page's arch */
  M.toPiece = (id, el) => {
    if (el) { $$('[style*="view-transition-name"]').forEach(x => x.style.viewTransitionName = ''); el.style.viewTransitionName = 'piece' }
    location.href = M.url(id);
  };

  /* product card (arch on the live wall; hover draws a curtain open onto the model shot) */
  M.cardHtml = (id, cls = '') => {
    const x = P[id], n = M.stockOf(id);
    return `<article class="card ${cls}" data-id="${id}">
      <div class="ph-wrap"><a class="ph" href="${M.url(id)}" data-piece="${id}" aria-label="${x.n}, ${fmt(x.p)}">
        <img class="pk" src="${x.cut}" alt="" loading="lazy" draggable="false"><img class="md" src="${x.model}" alt="" loading="lazy" draggable="false" onerror="this.remove()"></a>
        <button class="add" type="button" data-quick="${id}" aria-label="Aperçu rapide, ${x.n}">${ic('i-add')}</button></div>
      <div class="meta"><b>${x.n}</b><span class="num">${fmt(x.p)}</span></div>
      <div class="sub">${x.cat} · ${n <= 2 ? (n === 1 ? 'dernière pièce' : 'plus que 2') : n + ' en boutique'}</div>
    </article>`;
  };
  M.bindCards = () => {};
  document.addEventListener('click', e => {
    const q = e.target.closest('[data-quick]'); if (q) { e.preventDefault(); M.quickView(q.dataset.quick); return }
    const a = e.target.closest('a[data-piece]');
    if (a && !e.metaKey && !e.ctrlKey && !e.defaultPrevented) { e.preventDefault(); M.toPiece(a.dataset.piece, a.querySelector('img') || a) }
  });

  /* drawer */
  let lastFocus = null;
  M.openDrawer = (html, act, kind) => {
    lastFocus = document.activeElement; $('#drBody').innerHTML = html; $('#drAct').innerHTML = act; $('#drKind').textContent = kind;
    $('#scrim').classList.add('on'); const d = $('#drawer'); d.classList.add('on'); setTimeout(() => d.focus(), 50); document.documentElement.style.overflow = 'hidden';
  };
  M.closeDrawer = () => { $('#scrim').classList.remove('on'); $('#drawer').classList.remove('on'); document.documentElement.style.overflow = ''; $$('.hot').forEach(h => h.setAttribute('aria-expanded', 'false')); lastFocus && lastFocus.focus && lastFocus.focus() };
  $('#drX').onclick = M.closeDrawer; $('#scrim').onclick = M.closeDrawer;
  addEventListener('keydown', e => { if (e.key === 'Escape') { if ($('#drawer').classList.contains('on')) M.closeDrawer(); if (mnav.classList.contains('on')) setMenu(false) } });

  const sizesHtml = id => P[id].sz.map(s => { const out = P[id].out.includes(s) || P[id].left[s] === 0; return `<button class="sz" type="button" aria-pressed="false" data-s="${s}" ${out ? `disabled aria-label="${s}, épuisée"` : ''}>${s}</button>` }).join('');
  M.sizesHtml = sizesHtml;
  M.quickView = id => {
    const x = P[id]; let pick = null;
    const html = `<a class="dr-img" href="${M.url(id)}"><img src="${x.img}" alt="${x.n}"></a>
      <h3 class="display" id="drH">${x.n}</h3><div class="price num">${fmt(x.p)}</div><p class="desc">${x.d}</p>
      <span class="eyebrow">Taille</span><div class="sizes">${sizesHtml(id)}</div>
      <div class="stock" id="stk">Choisissez une taille pour voir ce qui reste.</div><p class="xch">${ic('i-swap')}Échange sous 3 jours en boutique.</p>
      <a class="more" href="${M.url(id)}">Voir la fiche complète ${ic('i-right')}</a>`;
    const act = `<button class="btn" type="button" id="dAdd" disabled>Choisir une taille</button><button class="btn ghost" type="button" id="dTry">Essayer en cabine</button>`;
    M.openDrawer(html, act, 'La pièce');
    $$('#drBody .sz').forEach(b => b.onclick = () => {
      $$('#drBody .sz').forEach(o => o.setAttribute('aria-pressed', 'false')); b.setAttribute('aria-pressed', 'true'); pick = b.dataset.s;
      const n = x.left[pick] ?? 1; $('#stk').textContent = n === 1 ? `Il en reste une en ${pick}.` : `${n} en ${pick} en boutique.`;
      const a = $('#dAdd'); a.disabled = false; a.textContent = 'Ajouter au panier · ' + pick;
    });
    $('#dAdd').onclick = () => { M.addBag(id, pick); M.closeDrawer(); M.toast(x.n + ' (' + pick + ') est dans le panier') };
    $('#dTry').onclick = () => { M.addBag(id, pick || M.firstSize(id)); M.closeDrawer(); M.toast('Mise de côté pour votre essayage'); M.go('#cabines') };
  };
  M.openLook = (ids, label) => {
    const html = `<h3 class="display" id="drH" style="margin-bottom:18px">${label}</h3><ul class="bag-list">${ids.map(id => `<li><img src="${P[id].img}" alt=""><div><div>${P[id].n}</div><div class="num" style="opacity:.6;font-size:14px">${fmt(P[id].p)}</div></div><a class="rm" href="${M.url(id)}">Voir</a></li>`).join('')}</ul>
      <div class="bag-total" style="margin-top:18px"><span>La tenue</span><span class="num">${fmt(ids.reduce((s, id) => s + P[id].p, 0))}</span></div>`;
    M.openDrawer(html, `<button class="btn" type="button" id="lAdd">Tout mettre de côté en cabine</button>`, 'La tenue');
    $('#lAdd').onclick = () => { ids.forEach(id => M.addBag(id, M.firstSize(id))); M.closeDrawer(); M.toast('La tenue est mise de côté. Choisissez votre heure.'); M.go('#cabines') };
  };
  M.openBag = () => {
    if (!bag.length) {
      M.openDrawer('<h3 class="display" id="drH" style="margin:10px 0 14px">Panier vide</h3><p class="desc">Commencez par la collection, ou passez en boutique.</p>', '<a class="btn" href="collection.html">Voir la collection</a>', 'Panier'); return;
    }
    const tot = bag.reduce((s, x) => s + P[x.id].p, 0);
    const html = `<h3 class="display" id="drH" style="margin:4px 0 16px">Panier</h3><ul class="bag-list">${bag.map((x, i) => `<li><img src="${P[x.id].img}" alt=""><div><div>${P[x.id].n}</div><div style="opacity:.6;font-size:14px">Taille ${x.size} · <span class="num">${fmt(P[x.id].p)}</span></div></div><button class="rm" type="button" data-i="${i}">Retirer</button></li>`).join('')}</ul>`;
    const act = `<div class="bag-total"><span>Total</span><span class="num">${fmt(tot)}</span></div><button class="btn" type="button" id="bTry">Essayer en cabine d'abord</button><a class="btn ghost" id="bPay" target="_blank" rel="noopener">${ic('i-chat')}Commander sur WhatsApp</a>`;
    M.openDrawer(html, act, 'Panier');
    $$('#drBody .rm').forEach(b => b.onclick = () => { M.removeBag(+b.dataset.i); M.openBag() });
    $('#bTry').onclick = () => { M.closeDrawer(); M.go('#cabines') };
    $('#bPay').href = M.wa('Bonjour Mabs, je voudrais commander :\n' + bag.map(x => '· ' + P[x.id].n + ', taille ' + x.size).join('\n') + '\nTotal indicatif : ' + fmt(tot));
  };
  $('#bagBtn').onclick = M.openBag;

  /* reveal */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { rootMargin: '0px 0px -10% 0px' });
  M.reveal = root => $$('[data-reveal]', root).forEach(el => io.observe(el));
  M.reveal(document);

  /* header state + dark sections dim the wall */
  const hd = $('#hd');
  const onScroll = () => {
    const vh = innerHeight; hd.classList.toggle('solid', scrollY > 40);
    let dim = 0;
    // adjacent dark sections count as one band, so the wall never flashes light between them
    const bands = [];
    $$('[data-dark]').map(el => el.getBoundingClientRect()).sort((x, y) => x.top - y.top).forEach(r => {
      const last = bands[bands.length - 1];
      if (last && r.top - last.bottom < 4) last.bottom = Math.max(last.bottom, r.bottom); else bands.push({ top: r.top, bottom: r.bottom });
    });
    bands.forEach(r => { dim = Math.max(dim, Math.min(clamp((vh * .38 - r.top) / (vh * .33)), clamp((r.bottom - vh * .32) / (vh * .33)))) });
    if (M.wall) M.wall.dim = dim;
    document.body.classList.toggle('dark', dim > .5);
  };
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); onScroll();
  M.refreshScroll = onScroll;

})();
