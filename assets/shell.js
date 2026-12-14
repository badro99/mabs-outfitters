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
  fetch('assets/sprite.svg?v=3').then(r => r.text()).then(t => { const d = document.createElement('div'); d.setAttribute('aria-hidden', 'true'); d.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden'; d.innerHTML = t; document.body.prepend(d) }).catch(() => {});
  const ic = (id, cls = 'ic') => `<svg class="${cls}" aria-hidden="true"><use href="#${id}"/></svg>`;
  M.ic = ic;

  /* header + phone menu */
  const page = document.body.dataset.page || '';
  /* the collection is reached three ways: new arrivals, best sellers, everything (collection.html?vue=…) */
  const onCol = /collection\.html$/.test(location.pathname), vue = new URLSearchParams(location.search).get('vue') || 'tout';
  const cur = k => onCol && vue === k ? ' aria-current="page"' : '';
  const viewLinks = cls => Object.entries(M.VIEWS).map(([k, v]) => `<a href="${M.viewUrl(k)}"${cur(k)}${cls ? ` class="${cls}"` : ''}>${v.t}</a>`).join('');
  const navLinks = () => `<a href="index.html#vitrine">La vitrine</a>
    <div class="dd"><a href="${M.viewUrl('tout')}"${onCol ? ' aria-current="page"' : ''} aria-haspopup="true">Collection</a><div class="dd-menu">${viewLinks()}</div></div>
    <a href="boutique.html"${page === 'boutique' ? ' aria-current="page"' : ''}>La boutique</a>`;
  /* the shop's social accounts, as their logos */
  M.socHtml = (cls = '') => `<span class="soc ${cls}">${M.SHOP.soc.map(([k, t, u]) => `<a href="${u}" target="_blank" rel="noopener" aria-label="${t}"><svg class="ic" aria-hidden="true"><use href="#s-${k}"/></svg></a>`).join('')}</span>`;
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
  <nav aria-label="Menu">${viewLinks('display')}<i class="mnav-sep" aria-hidden="true"></i><a class="display" href="index.html#vitrine">La vitrine</a><a class="display" href="boutique.html"${page === 'boutique' ? ' aria-current="page"' : ''}>La boutique</a></nav>
  <div class="mnav-foot"><a href="${M.wa('Bonjour Mabs,')}" target="_blank" rel="noopener">${ic('i-chat')}WhatsApp ${M.SHOP.waTxt}</a>${M.socHtml()}</div>
</div>`);
  const mnav = $('#mnav'), menuBtn = $('#menuBtn');
  const setMenu = on => { mnav.classList.toggle('on', on); menuBtn.setAttribute('aria-expanded', on); mnav.setAttribute('aria-hidden', !on); document.body.classList.toggle('menu-on', on) };
  menuBtn.onclick = () => setMenu(!mnav.classList.contains('on'));
  // a link to the page you are on just closes the menu; any tap outside the links closes it too, and you stay where you were
  $$('a', mnav).forEach(a => a.addEventListener('click', e => { const here = p => p.replace(/index\.html$/, ''); if (here(a.pathname) === here(location.pathname) && a.search === location.search && !a.hash && a.target !== '_blank') e.preventDefault(); setMenu(false) }));
  document.addEventListener('click', e => { if (mnav.classList.contains('on') && !e.target.closest('#mnav a, #menuBtn')) setMenu(false) });

  /* footer */
  const ft = $('footer[data-shell]');
  if (ft) {
    /* the full-width logo closes the home page only; every other page gets a small one beside the info */
    const home = page === 'home';
    ft.className = home ? 'ft' : 'ft ft-small'; ft.dataset.dark = '';
    ft.innerHTML = `<div class="wrap">
      ${home ? `<div class="big" data-reveal><svg viewBox="0 0 2400 1467" role="img" aria-label="Mabs Outfitters"><use href="#lk"/></svg></div>` : ''}
      <div class="ft-grid">
        ${home ? '' : `<a class="ft-logo" href="index.html" aria-label="Mabs Outfitters, accueil"><svg viewBox="0 0 2400 1467" aria-hidden="true"><use href="#lk"/></svg></a>`}
        <div><span class="eyebrow">La boutique</span><p><a href="${M.SHOP.maps}" target="_blank" rel="noopener">${ic('i-pin')}${M.SHOP.addr}</a><br><span class="ft-hours">${M.SHOP.hours}</span><br><a href="tel:${M.SHOP.tel}">${ic('i-call')}<span class="num">${M.SHOP.telTxt}</span></a></p></div>
        <div><span class="eyebrow">Nous écrire</span><p><a href="https://wa.me/${M.SHOP.wa}" target="_blank" rel="noopener">${ic('i-chat')}WhatsApp <span class="num">${M.SHOP.waTxt}</span></a><br><a href="https://www.instagram.com/${M.SHOP.ig}/" target="_blank" rel="noopener">${ic('i-photo')}@${M.SHOP.ig}</a>${M.socHtml('ft-soc')}</p></div>
        <div><span class="eyebrow">Échanges</span><p style="max-width:34ch">Échange sous 3 jours après l'achat. Le bon d'avoir reste valable 15 jours, l'avance 10 jours.</p></div>
      </div>
      <div class="note"><span>© Mabs Outfitters, ${M.SHOP.city}</span><a class="ft-kiwi" href="https://kiwi-os.com/fr/boutique-en-ligne/" target="_blank" rel="noopener"><span>Boutique en ligne et caisse</span><svg class="kiwi-mark" viewBox="188 199 886 486" role="img" aria-label="Kiwi"><path d="M936.22,617.13c-5.65,21.38-15.28,34.72-35.18,43.42-7.85,2.76-15.9,4.78-24.52,4.79l-53.27.1-23.09-90.89-9.72,37.55-6.73,20.19c-5.76,12.8-15.82,22.35-28.6,27.76-8.32,3.28-17.02,5.29-26.27,5.31l-52.72.1-43.35-185.6,77.18-.09,21.19,114.91,1.97.94,24.69-115.81h84.57s28.37,114.77,28.37,114.77c.3.62.68,1.27.93,1.11l1.39-.89,24.41-114.99,73.52.04-34.79,137.29Z"/><path d="M523.83,448.17c2.8,4.07.39,8.72-2.04,11.59l-6.92,8.2-12.15,12.58-4.48,4.5-9.54,9.21-26.91,26.49c-13.72,13.51-32.33,21.18-51.96,21.98l-59.4-.05-43.82-.5c-10.07-.12-18.42-6.09-25.28-12.73l-14.14-13.71-15.35-15.34-4.41-4.66-24.1-24.55-4.53-5.24c-5.53-6.38-8.72-14.82-9.47-23.32l-.73-8.26-.83-12.12-.04-202.88c5.61,3.63,8.91,7.64,12.95,11.6l10.95,10.73,11.27,10.52,14.27,13.44,13.39,12.83,5.27,5.26,13.25,13.72c9.68,11.18,16.43,23.94,19.11,38.76l-.18,147.5c0,5.83-1.53,11.08.06,16.7l.11,22.14,1.47,2.24c.41.62,2.49.11,3.15-.23l23.04-23.57,41.91-41.81c7.24-7.22,16.82-11.47,26.42-14.03l6.82-1.81,102.47-.03c3.61,0,8.39,2.02,10.33,4.85Z"/><polygon points="629.06 663.67 555.56 663.73 555.55 479.83 629.05 479.8 629.06 663.67"/><polygon points="1048.27 663.68 974.76 663.72 974.76 479.84 1048.25 479.8 1048.27 663.68"/><path d="M449.72,664.29l-17.77-.88-8.67-1.66c-14.17-2.71-25.24-10.98-35.23-21.02l-54.1-54.41c-2.83-2.85-5.31-6.75-6.24-10.09-1.39-5.03,1.14-9.15,5.86-10.05l6.91-1.32,79.55.06c19.26,3.24,35.9,10.9,48.68,25.21l4.86,4.11,24.51,24.32,44.45,44.77-57.17.76-35.63.19Z"/><path d="M996.52,456.43c-10.13-8.77-18.93-17.71-27.32-27.98l6.61-8.13,35.67-32.51c15.51,12.27,29.72,22.95,42.25,40.56-12.61,15.1-26.62,28.17-42.14,40.4l-15.07-12.35Z"/><path d="M592.5,468.72l-20.4-16.97c-8.29-6.9-15.15-14.78-22.14-23.43,12.51-15.41,26.61-28,42.28-40.45,15.38,11.81,29.47,25.26,42.4,40.49-12.77,14.72-26.08,27.68-42.15,40.36Z"/></svg></a></div>
    </div>`;
  }

  /* drawer, toast */
  document.body.insertAdjacentHTML('beforeend', `
<div class="scrim" id="scrim"></div>
<aside class="drawer" id="drawer" role="dialog" aria-modal="true" aria-labelledby="drH" tabindex="-1">
  <div class="dr-top"><span class="eyebrow" id="drKind">La pièce</span><button class="dr-x" type="button" id="drX" aria-label="Fermer">${ic('i-close')}</button></div>
  <div class="dr-body" id="drBody"></div><div class="dr-act" id="drAct"></div>
</aside>
<div class="toast" id="toast" role="status" aria-live="polite"></div>`);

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

  /* product card: the piece on a plain off-white tile, then its name, price and colour */
  M.cardHtml = (id, cls = '') => {
    const x = P[id], n = M.stockOf(id), isNew = (M.NEW || []).includes(id);
    return `<article class="card ${cls}" data-id="${id}">
      <div class="ph-wrap"><a class="ph" href="${M.url(id)}" data-piece="${id}" aria-label="${x.n}, ${fmt(x.p)}">
        <img class="pk" src="${x.cut}" alt="" loading="lazy" draggable="false"></a>
        ${isNew ? '<span class="badge">Nouveau</span>' : ''}
        <button class="add" type="button" data-quick="${id}" aria-label="Aperçu rapide, ${x.n}">${ic('i-add')}</button></div>
      <div class="meta"><b>${x.n}</b><span class="num">${fmt(x.p)}</span></div>
      <div class="sw"><i style="--c:${x.hex}" title="${x.color}"></i><span>${x.color}</span>${n <= 2 ? `<em>${n === 1 ? 'Dernière pièce' : 'Plus que 2'}</em>` : ''}</div>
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
    const html = `<a class="dr-img" href="${M.url(id)}"><img src="${x.cut}" alt="${x.n}"></a>
      <h3 class="display" id="drH">${x.n}</h3><div class="price num">${fmt(x.p)}</div><p class="desc">${x.d}</p>
      <span class="eyebrow">Taille</span><div class="sizes">${sizesHtml(id)}</div>
      <div class="stock" id="stk">Choisissez une taille pour voir ce qui reste.</div><p class="xch">${ic('i-swap')}Échange sous 3 jours en boutique.</p>
      <a class="more" href="${M.url(id)}">Voir la fiche complète ${ic('i-right')}</a>`;
    const act = `<button class="btn" type="button" id="dAdd" disabled>Choisir une taille</button>`;
    M.openDrawer(html, act, 'La pièce');
    $$('#drBody .sz').forEach(b => b.onclick = () => {
      $$('#drBody .sz').forEach(o => o.setAttribute('aria-pressed', 'false')); b.setAttribute('aria-pressed', 'true'); pick = b.dataset.s;
      const n = x.left[pick] ?? 1; $('#stk').textContent = n === 1 ? `Il en reste une en ${pick}.` : `${n} en ${pick} en boutique.`;
      const a = $('#dAdd'); a.disabled = false; a.textContent = 'Ajouter au panier · ' + pick;
    });
    $('#dAdd').onclick = () => { M.addBag(id, pick); M.closeDrawer(); M.toast(x.n + ' (' + pick + ') est dans le panier') };
  };
  M.openLook = (ids, label) => {
    const html = `<h3 class="display" id="drH" style="margin-bottom:18px">${label}</h3><ul class="bag-list">${ids.map(id => `<li><img src="${P[id].img}" alt=""><div><div>${P[id].n}</div><div class="num" style="opacity:.6;font-size:14px">${fmt(P[id].p)}</div></div><a class="rm" href="${M.url(id)}">Voir</a></li>`).join('')}</ul>
      <div class="bag-total" style="margin-top:18px"><span>La tenue</span><span class="num">${fmt(ids.reduce((s, id) => s + P[id].p, 0))}</span></div>`;
    M.openDrawer(html, `<button class="btn" type="button" id="lAdd">Tout ajouter au panier</button>`, 'La tenue');
    $('#lAdd').onclick = () => { ids.forEach(id => M.addBag(id, M.firstSize(id))); M.closeDrawer(); M.toast('La tenue est dans le panier') };
  };
  M.openBag = () => {
    if (!bag.length) {
      M.openDrawer('<h3 class="display" id="drH" style="margin:10px 0 14px">Panier vide</h3><p class="desc">Commencez par la collection, ou passez en boutique.</p>', '<a class="btn" href="collection.html">Voir la collection</a>', 'Panier'); return;
    }
    const tot = bag.reduce((s, x) => s + P[x.id].p, 0);
    const html = `<h3 class="display" id="drH" style="margin:4px 0 16px">Panier</h3><ul class="bag-list">${bag.map((x, i) => `<li><img src="${P[x.id].img}" alt=""><div><div>${P[x.id].n}</div><div style="opacity:.6;font-size:14px">Taille ${x.size} · <span class="num">${fmt(P[x.id].p)}</span></div></div><button class="rm" type="button" data-i="${i}">Retirer</button></li>`).join('')}</ul>`;
    const act = `<div class="bag-total"><span>Total</span><span class="num">${fmt(tot)}</span></div><p class="cod-note">${ic('i-truck')}Paiement à la livraison, en espèces.</p><button class="btn" type="button" id="bGo">Commander</button>`;
    M.openDrawer(html, act, 'Panier');
    $$('#drBody .rm').forEach(b => b.onclick = () => { M.removeBag(+b.dataset.i); M.openBag() });
    $('#bGo').onclick = M.checkout;
  };

  /* cash on delivery: the customer's details, then a confirmation. Nothing is paid online. */
  const CO_KEY = 'mabsCustomer';
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  M.checkout = () => {
    if (!bag.length) return M.openBag();
    const tot = bag.reduce((s, x) => s + P[x.id].p, 0);
    let me = {}; try { me = JSON.parse(localStorage.getItem(CO_KEY) || '{}') } catch (e) {}
    const v = k => esc(me[k] || '');
    const html = `<h3 class="display" id="drH" style="margin:4px 0 6px">Livraison</h3>
      <p class="desc" style="margin-bottom:20px">On vous appelle pour confirmer, puis on livre. Vous payez à la réception.</p>
      <form class="co" id="coForm" novalidate>
        <label class="co-f"><span>Nom et prénom</span><input name="name" autocomplete="name" required value="${v('name')}"></label>
        <label class="co-f"><span>Téléphone</span><input name="tel" type="tel" inputmode="tel" autocomplete="tel" placeholder="06 00 00 00 00" required value="${v('tel')}"></label>
        <label class="co-f"><span>Ville</span><input name="city" autocomplete="address-level2" required value="${v('city') || M.SHOP.city}"></label>
        <label class="co-f"><span>Adresse</span><textarea name="addr" rows="2" autocomplete="street-address" placeholder="Quartier, rue, immeuble, étage" required>${v('addr')}</textarea></label>
        <label class="co-f"><span>Note pour le livreur <i>facultatif</i></span><input name="note"></label>
      </form>
      <div class="co-sum"><span>${bag.length} pièce${bag.length > 1 ? 's' : ''}</span><span class="num">${fmt(tot)}</span></div>`;
    const act = `<p class="cod-note">${ic('i-truck')}Paiement à la livraison · <span class="num">${fmt(tot)}</span></p><button class="btn" type="submit" form="coForm" id="coGo">Confirmer la commande</button><button class="co-back" type="button" id="coBack">Retour au panier</button>`;
    M.openDrawer(html, act, 'Commande');
    $('#coBack').onclick = M.openBag;
    const f = $('#coForm');
    const check = el => {
      const val = el.value.trim(); let bad = !val;
      if (el.name === 'tel') { const n = val.replace(/[^\d+]/g, '').replace(/^\+?212/, '0'); bad = !/^0[5-7]\d{8}$/.test(n) }
      if (el.name === 'name') bad = val.length < 3;
      if (el.name === 'note') bad = false;
      el.closest('.co-f').classList.toggle('bad', bad); return !bad;
    };
    $$('input,textarea', f).forEach(el => el.addEventListener('blur', () => { if (el.value) check(el) }));
    f.onsubmit = e => {
      e.preventDefault();
      const ok = $$('input,textarea', f).map(check).every(Boolean);
      if (!ok) { const first = f.querySelector('.bad input,.bad textarea'); first && first.focus(); return }
      const c = Object.fromEntries(new FormData(f)); Object.keys(c).forEach(k => c[k] = String(c[k]).trim());
      try { localStorage.setItem(CO_KEY, JSON.stringify({ name: c.name, tel: c.tel, city: c.city, addr: c.addr })) } catch (e) {}
      const order = M.submitOrder({ customer: c, items: bag.map(x => ({ id: x.id, name: P[x.id].n, size: x.size, price: P[x.id].p })), total: tot, payment: 'cod' });
      bag.length = 0; saveBag();
      M.openDrawer(`<div class="co-done"><span class="co-tick">${ic('i-check')}</span>
        <h3 class="display" id="drH">Merci, ${esc(c.name.split(' ')[0])}.</h3>
        <p class="desc">Votre commande <b class="num">${order.ref}</b> est bien reçue. On vous appelle au <span class="num">${esc(c.tel)}</span> pour confirmer la livraison à ${esc(c.city)}.</p>
        <div class="co-sum"><span>À payer à la livraison</span><span class="num">${fmt(tot)}</span></div>
        <ul class="bag-list">${order.items.map(x => `<li><img src="${P[x.id].img}" alt=""><div><div>${x.name}</div><div style="opacity:.6;font-size:14px">Taille ${x.size} · <span class="num">${fmt(x.price)}</span></div></div><span></span></li>`).join('')}</ul></div>`,
        '<button class="btn" type="button" id="coEnd">Continuer</button>', 'Commande confirmée');
      $('#coEnd').onclick = M.closeDrawer;
    };
  };
  /* where an order lands. For now it stays on this device; the shop's order inbox plugs in here later. */
  M.submitOrder = o => {
    const ref = 'MB-' + Date.now().toString(36).slice(-5).toUpperCase();
    const order = { ref, at: new Date().toISOString(), status: 'nouvelle', ...o };
    try { const all = JSON.parse(localStorage.getItem('mabsOrders') || '[]'); all.push(order); localStorage.setItem('mabsOrders', JSON.stringify(all)) } catch (e) {}
    return order;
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
    // the header itself sits over a dark band (the footer, when it is shorter than the screen): light header, no white veil
    const hb = hd.getBoundingClientRect().bottom * .6;
    document.body.classList.toggle('hd-dark', bands.some(r => r.top <= hb && r.bottom > hb));
  };
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); onScroll();
  M.refreshScroll = onScroll;

})();
