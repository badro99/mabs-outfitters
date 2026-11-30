/* Mabs · product page: arch viewer with curtain wipe and arch loupe, sizes with stock, LED on choice. */
(() => {
  const M = Mabs, P = M.P, fmt = M.fmt, $ = M.$, $$ = M.$$, RM = M.RM, ic = M.ic;
  const id = new URLSearchParams(location.search).get('p');
  const x = P[id] || P[M.COL[0]], pid = P[id] ? id : M.COL[0];
  document.title = x.n + ' · Mabs Outfitters';
  document.querySelector('meta[name=description]').content = x.n + ', ' + fmt(x.p) + '. ' + x.d;

  /* images: model, macro, back view, cut-out on the wall */
  const shots = [
    { src: x.model, alt: x.n + ', portée, de face' },
    { src: x.macro, alt: x.n + ', la matière de près' },
    { src: x.back, alt: x.n + ', portée, de dos' },
    { src: x.cut, alt: x.n + ', sur cintre', cut: true },
  ];
  const stage = $('#stage');
  let cur = 0;
  const main = document.createElement('img');
  main.src = shots[0].src; main.alt = shots[0].alt; main.style.viewTransitionName = 'piece';
  stage.prepend(main);
  $('#thumbs').innerHTML = shots.map((s, i) => `<button type="button" aria-label="Photo ${i + 1}" aria-current="${i === 0}"><img src="${s.src}" alt=""></button>`).join('');
  const count = () => $('#count').textContent = String(cur + 1).padStart(2, '0') + ' / ' + String(shots.length).padStart(2, '0');
  count();
  const show = i => {
    if (i === cur) return; cur = i;
    $$('#thumbs button').forEach((b, k) => b.setAttribute('aria-current', k === i));
    const s = shots[i], nx = document.createElement('img');
    nx.src = s.src; nx.alt = s.alt; nx.className = 'incoming' + (s.cut ? ' cutout' : '');
    stage.querySelectorAll(':scope > img').forEach(o => o.style.viewTransitionName = '');
    main.after(nx);
    const done = () => { stage.querySelectorAll(':scope > img').forEach(o => { if (o !== nx) o.remove() }); nx.classList.remove('incoming', 'in') };
    if (RM) done(); else { nx.decode().catch(() => {}).then(() => requestAnimationFrame(() => { nx.classList.add('in'); setTimeout(done, 1050) })) }
    count(); loupeSrc = s.src; loupeCut = !!s.cut;
  };
  $$('#thumbs button').forEach((b, i) => b.onclick = () => show(i));
  addEventListener('keydown', e => { if (e.target.closest('input,textarea')) return; if (e.key === 'ArrowDown' || e.key === 'ArrowRight') show(Math.min(shots.length - 1, cur + 1)); if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') show(Math.max(0, cur - 1)) });

  /* arch loupe (2x) */
  const loupe = $('#loupe'); let loupeSrc = shots[0].src, loupeCut = false;
  stage.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const r = stage.getBoundingClientRect(), lx = e.clientX - r.left, ly = e.clientY - r.top, z = 2.2;
    loupe.style.left = lx + 'px'; loupe.style.top = ly + 'px';
    loupe.style.backgroundImage = `url(${loupeSrc})`;
    const img = stage.querySelector(':scope > img:last-of-type'); const iw = img.naturalWidth || 1000, ih = img.naturalHeight || 1250;
    const s = loupeCut ? Math.min(r.width * .8 / iw, r.height * .87 / ih) : Math.max(r.width / iw, r.height / ih);
    const dw = iw * s, dh = ih * s, ox = (r.width - dw) / 2, oy = loupeCut ? r.height * .09 : (r.height - dh) / 2;
    loupe.style.backgroundSize = `${dw * z}px ${dh * z}px`;
    loupe.style.backgroundPosition = `${-((lx - ox) * z - 90)}px ${-((ly - oy) * z - 115)}px`;
  });

  /* phone gallery */
  $('#gal').innerHTML = shots.map(s => `<figure><img src="${s.src}" alt="${s.alt}" class="${s.cut ? 'cutout' : ''}" loading="lazy"></figure>`).join('');
  $('#dots').innerHTML = shots.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('');
  $('#gal').addEventListener('scroll', () => { const g = $('#gal'), i = Math.round(g.scrollLeft / (g.firstElementChild.getBoundingClientRect().width + 10)); $$('#dots i').forEach((d, k) => d.classList.toggle('on', k === i)) }, { passive: true });

  /* info column */
  const withIds = x.with.filter(w => P[w]);
  const outs = x.sz.filter(z => x.out.includes(z) || x.left[z] === 0);
  const lookIds = [pid, ...withIds], lookTotal = lookIds.reduce((s, w) => s + P[w].p, 0);
  $('#info').innerHTML = `
    <nav class="crumbs" aria-label="Fil d'Ariane"><a href="collection.html">Collection</a><span>/</span><a href="collection.html#${encodeURIComponent(x.cat)}">${x.cat}</a></nav>
    <span class="eyebrow tick">${x.cat} · Automne, hiver</span>
    <h1 class="display">${x.n}</h1>
    <div class="price-row"><span class="num">${fmt(x.p)}</span><span class="swatch"><i style="background:${x.hex}"></i>${x.color}</span></div>
    <p class="lede">${x.d}</p>
    <div class="sz-head"><span class="eyebrow">Taille</span><button class="sz-guide" type="button" id="guide">Guide des tailles</button></div>
    <div class="sizes" id="sizes">${M.sizesHtml(pid)}</div>
    <div class="stock" id="stk">${M.stockOf(pid) <= 2 ? 'Peu de pièces : ' : ''}choisissez une taille pour voir ce qui reste.</div>
    ${outs.length ? `<a class="notify" href="${M.wa('Bonjour Mabs, pouvez-vous me prévenir si « ' + x.n + ' » revient en ' + outs.join(' ou ') + ' ?')}" target="_blank" rel="noopener">Votre taille est partie ? Me prévenir sur WhatsApp</a>` : ''}
    <div class="buy"><button class="btn" type="button" id="add">Choisir une taille</button><button class="btn ghost" type="button" id="try">Essayer en cabine</button></div>
    <a class="ask" href="${M.wa('Bonjour Mabs, une question sur « ' + x.n + ' » :')}" target="_blank" rel="noopener">${ic('i-chat')}Une question ? Écrire à la boutique</a>
    <ul class="perks"><li>${ic('i-swap')}Échange sous 3 jours après l'achat</li><li>${ic('i-pin')}Essayage en cabine, à ${M.SHOP.city}</li><li>${ic('i-chat')}Commande sur WhatsApp, au ${M.SHOP.waTxt}</li></ul>
    <details class="acc" open><summary>Matière${ic('i-add')}</summary><div class="acc-b">${x.mat}</div></details>
    <details class="acc"><summary>Coupe et taille${ic('i-add')}</summary><div class="acc-b">${x.fit}</div></details>
    <details class="acc"><summary>Entretien${ic('i-add')}</summary><div class="acc-b">${x.care}</div></details>
    <details class="acc"><summary>Échanges${ic('i-add')}</summary><div class="acc-b">Échange sous 3 jours après l'achat, en boutique. Le bon d'avoir reste valable 15 jours, l'avance 10 jours.</div></details>
    <div class="with"><span class="eyebrow">Porté avec</span><h2 class="display">Toute la tenue</h2>
      <div class="with-row">${withIds.map(w => `<a href="${M.url(w)}" data-piece="${w}"><div class="ar"><img src="${P[w].cut}" alt=""></div>${P[w].n}<br><span class="pr num">${fmt(P[w].p)}</span></a>`).join('<span class="plus" aria-hidden="true">+</span>')}</div>
      <div class="with-total"><span>La tenue complète, avec cette pièce</span><span class="num">${fmt(lookTotal)}</span></div>
      <button class="btn ghost" type="button" id="look">Mettre la tenue de côté</button>
    </div>`;

  let pick = null;
  const setSize = s => {
    pick = s;
    $$('#sizes .sz').forEach(o => o.setAttribute('aria-pressed', o.dataset.s === s));
    const n = x.left[s] ?? 1;
    $('#stk').textContent = n === 1 ? `Il en reste une en ${s}.` : `${n} en ${s} en boutique cette semaine.`;
    $('#add').textContent = 'Ajouter au panier · ' + s; $('#add').classList.add('ready');
    $('#barBtn').textContent = 'Ajouter · ' + s;
    $('#tagT').textContent = s + ' · ' + (n === 1 ? 'la dernière' : n + ' en boutique');
    if (stage.classList.contains('lit') && !RM) { stage.classList.remove('flick'); void stage.offsetWidth; stage.classList.add('flick') }
    stage.classList.add('lit');
    const r = stage.getBoundingClientRect(), h = $('#hush');
    h.style.setProperty('--hx', (r.left + r.width / 2) / innerWidth * 100 + '%'); h.style.setProperty('--hy', (r.top + r.height / 2) / innerHeight * 100 + '%'); h.classList.add('on');
  };
  $$('#sizes .sz').forEach(b => b.onclick = () => setSize(b.dataset.s));
  const add = () => { if (!pick) { const z = $('#sizes'); z.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'center' }); z.classList.remove('pulse'); void z.offsetWidth; z.classList.add('pulse'); return } M.addBag(pid, pick); M.toast(x.n + ' (' + pick + ') est dans le panier') };
  $('#add').onclick = add; $('#barBtn').onclick = add;
  const tryIt = () => { M.addBag(pid, pick || M.firstSize(pid)); location.href = 'index.html#cabines' };
  $('#try').onclick = tryIt; $('#tryBtn').onclick = tryIt;
  $('#look').onclick = () => M.openLook(lookIds, 'Toute la tenue');
  addEventListener('scroll', () => { if (pick) $('#hush').classList.toggle('on', stage.getBoundingClientRect().bottom > innerHeight * .45) }, { passive: true });
  $('#guide').onclick = () => M.openDrawer(`<h3 class="display" id="drH" style="margin:4px 0 16px">Guide des tailles</h3>
    <p class="desc">${x.fit}</p>
    <table class="guide"><thead><tr><th>Taille</th><th>Poitrine</th><th>Taille</th><th>Hanches</th></tr></thead><tbody>
    ${[['XS', '80', '62', '88'], ['S', '84', '66', '92'], ['M', '88', '70', '96'], ['L', '94', '76', '102'], ['XL', '100', '82', '108']].map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>
    <p class="desc" style="margin-top:18px;font-size:14px">Mesures du corps, en centimètres. En cas de doute, écrivez-nous ou passez l'essayer.</p>`, `<a class="btn ghost" href="${M.wa('Bonjour Mabs, quelle taille me conseillez-vous pour « ' + x.n + ' » ?')}" target="_blank" rel="noopener">${ic('i-chat')}Demander conseil</a>`, 'Tailles');

  /* phone buy bar */
  $('#barN').textContent = x.n; $('#barP').textContent = fmt(x.p);
  const bar = $('#bar');
  new IntersectionObserver(([e]) => { const on = !e.isIntersecting && e.boundingClientRect.top < 0; bar.classList.toggle('on', on); bar.setAttribute('aria-hidden', !on) }).observe($('.buy'));

  /* cabin photo: slow parallax */
  if (!RM) { const ti = $('#tryImg'); let tr = 0; addEventListener('scroll', () => { if (tr) return; tr = requestAnimationFrame(() => { tr = 0; const r = ti.parentElement.getBoundingClientRect(); const p = Math.max(0, Math.min(1, 1 - r.bottom / (innerHeight + r.height))); ti.style.transform = `translateY(${-p * 6}%)` }) }, { passive: true }) }

  /* other pieces */
  $('#rail').innerHTML = M.COL.filter(c => c !== pid).map(c => M.cardHtml(c)).join('');

  /* wall: already polished if they came from another page */
  setTimeout(() => M.wall.sweep(), 300);
  M.reveal(document);
})();
