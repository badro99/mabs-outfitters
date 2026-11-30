/* Mabs · homepage: doorway hero, manifesto, vitrine, rail, look, cabins + booking, intro. */
(() => {
  const M = Mabs, P = M.P, fmt = M.fmt, $ = M.$, $$ = M.$$, RM = M.RM, clamp = M.clamp;
  const ease = t => 1 - Math.pow(1 - t, 3);

  /* vitrine */
  $('#vitList').innerHTML = M.VIT.map(id => `<li><a href="${M.url(id)}" data-piece="${id}"><span class="serif" style="font-size:20px">${P[id].n}</span><span class="num">${fmt(P[id].p)}</span></a></li>`).join('');
  $$('.hot').forEach(b => b.addEventListener('click', () => { b.setAttribute('aria-expanded', 'true'); M.quickView(b.dataset.q) }));
  $('#lookAll').onclick = () => M.openLook(M.VIT, 'La vitrine, en entier');
  $$('[data-look]').forEach(b => b.onclick = () => M.openLook(b.dataset.look.split(','), 'Le look de la semaine'));
  $('#edPieces').innerHTML = ['trench-camel', 'polo', 'jean'].map(id => `<a href="${M.url(id)}" data-piece="${id}"><img src="${P[id].img}" alt="">${P[id].n}</a>`).join('');

  /* rail */
  const rail = $('#rail');
  rail.innerHTML = M.COL.map(id => M.cardHtml(id)).join('');
  M.bindCards(rail);
  let dragged = false;
  rail.addEventListener('click', e => { if (dragged) { e.preventDefault(); e.stopPropagation() } }, true);
  { let down = false, sx = 0, sl = 0;
    rail.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; dragged = false; sx = e.clientX; sl = rail.scrollLeft });
    addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 6) { dragged = true; rail.classList.add('drag') } rail.scrollLeft = sl - dx });
    addEventListener('pointerup', () => { if (!down) return; down = false; rail.classList.remove('drag'); setTimeout(() => dragged = false, 0) }); }
  const step = () => rail.querySelector('.card').getBoundingClientRect().width + 24;
  $('#railL').onclick = () => rail.scrollBy({ left: -step(), behavior: RM ? 'auto' : 'smooth' });
  $('#railR').onclick = () => rail.scrollBy({ left: step(), behavior: RM ? 'auto' : 'smooth' });
  const railBar = () => { const m = rail.scrollWidth - rail.clientWidth, v = rail.clientWidth / rail.scrollWidth; $('#railBar').style.transform = `translateX(${m ? rail.scrollLeft / m * (1 - v) / v * 100 : 0}%) scaleX(${v})` };
  rail.addEventListener('scroll', railBar, { passive: true }); addEventListener('resize', railBar); railBar();

  /* cabins: pleated curtains, closed until chosen */
  const pleats = n => Array.from({ length: n }, () => '<i></i>').join('');
  $('#cabRow').innerHTML = ['I', 'II', 'III'].map((r, i) => `<div class="cab-wrap"><button class="cab" type="button" data-c="${i + 1}" aria-pressed="false" aria-label="Cabine ${r}"><i class="room"></i><i class="leak"></i><i class="strip a"></i><i class="strip b"></i><i class="pouf"></i><span class="curt l">${pleats(9)}</span><span class="curt r">${pleats(9)}</span></button><span class="lab eyebrow">Cabine ${r}</span></div>`).join('');
  const cabs = $$('.cab[data-c]');
  const booking = { c: null, day: null, slot: null };
  const pickCab = c => { booking.c = c.dataset.c; cabs.forEach(o => { const on = o === c; o.setAttribute('aria-pressed', on); o.classList.toggle('open', on) }); $('#rC').textContent = 'Cabine ' + ['I', 'II', 'III'][c.dataset.c - 1]; check() };
  cabs.forEach(c => c.onclick = () => pickCab(c));

  const days = [], now = new Date();
  for (let i = 0; i < 6; i++) { const d = new Date(now); d.setDate(now.getDate() + i); days.push(d) } // open every day
  const dl = new Intl.DateTimeFormat('fr-FR', { weekday: 'short' }), dn = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short' }), dfull = new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }), dw = new Intl.DateTimeFormat('fr-FR', { weekday: 'long' });
  $('#days').innerHTML = days.map((d, i) => `<button class="chip" type="button" aria-pressed="false" data-d="${i}">${i ? dl.format(d).replace('.', '') : 'auj.'}<small>${dn.format(d).replace('.', '')}</small></button>`).join('');
  const slots = () => {
    const out = [], from = booking.day === 0 ? now.getHours() * 60 + now.getMinutes() + 60 : 0; for (let m = 11 * 60 + 30; m <= 23 * 60 + 30; m += 60) if (m >= from) out.push(String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'));
    if (!out.length) { $('#slots').innerHTML = '<p class="empty" style="opacity:.55;font-size:14px">Plus de créneau aujourd\'hui, choisissez demain.</p>'; return }
    $('#slots').innerHTML = out.map(h => `<button class="chip num" type="button" aria-pressed="false">${h}</button>`).join('');
    $$('#slots .chip').forEach(b => b.onclick = () => { $$('#slots .chip').forEach(o => o.setAttribute('aria-pressed', 'false')); b.setAttribute('aria-pressed', 'true'); booking.slot = b.textContent; when(); check() });
  };
  $('#slots').innerHTML = '<p class="empty" style="opacity:.55;font-size:14px">Choisissez d\'abord un jour.</p>';
  $$('#days .chip').forEach(b => b.onclick = () => { $$('#days .chip').forEach(o => o.setAttribute('aria-pressed', 'false')); b.setAttribute('aria-pressed', 'true'); booking.day = +b.dataset.d; booking.slot = null; slots(); when(); check() });
  const when = () => { const d = days[booking.day]; $('#rW').textContent = d ? dfull.format(d) + (booking.slot ? ' à ' + booking.slot.replace(':', 'h') : '') : 'À choisir' };
  ['#fName', '#fTel'].forEach(s => $(s).addEventListener('input', check));
  function check() {
    const miss = [];
    if (booking.day == null) miss.push('le jour'); else if (!booking.slot) miss.push('l’heure');
    if ($('#fName').value.trim().length < 2) miss.push('votre prénom');
    if ($('#fTel').value.replace(/\D/g, '').length < 9) miss.push('votre numéro');
    $('#confirm').disabled = miss.length > 0;
    $('#missing').textContent = miss.length ? 'Il manque ' + miss.join(', ').replace(/, ([^,]*)$/, ' et $1') + '.' : '';
  }
  check();
  $('#confirm').onclick = () => {
    const d = days[booking.day];
    if (!booking.c) pickCab(cabs[(booking.day + 1) % 3]);
    const c = booking.c, roman = ['I', 'II', 'III'][c - 1], bag = M.bag;
    $('#doneH').textContent = 'À ' + dw.format(d) + ', ' + $('#fName').value.trim().split(' ')[0] + '.';
    const quand = `${dfull.format(d)} à ${booking.slot.replace(':', 'h')}`;
    $('#doneP').textContent = `Cabine ${roman}, ${quand}. ` + (bag.length ? (bag.length > 1 ? `${bag.length} pièces vous attendent` : 'Une pièce vous attend') + ' à votre taille. ' : '') + 'Envoyez la demande à la boutique sur WhatsApp, elle vous confirme le créneau.';
    $('#doneWa').href = M.wa(`Bonjour Mabs, je voudrais réserver une cabine ${quand} (cabine ${roman}).` + (bag.length ? '\nÀ préparer : ' + bag.map(x => P[x.id].n + ' (' + x.size + ')').join(', ') + '.' : '') + '\n' + $('#fName').value.trim());
    $('#recap').style.display = 'none'; $('#done').classList.add('on');
  };
  $('#again').onclick = () => { $('#done').classList.remove('on'); $('#recap').style.display = '' };
  M.onBag(bag => {
    $('#aside').innerHTML = bag.length ? bag.map(x => `<span class="pc"><img src="${P[x.id].img}" alt="">${P[x.id].n} · ${x.size}</span>`).join('') : '<p class="empty">Rien pour l\'instant. Ajoutez des pièces au panier, on les prépare dans votre cabine.</p>';
    $('#rP').textContent = bag.length ? bag.length + (bag.length > 1 ? ' pièces' : ' pièce') : '0';
  });

  /* manifesto words */
  const mp = $('#manif'); mp.innerHTML = mp.textContent.split(' ').map(w => `<span class="w">${w}</span>`).join(' ');
  const mws = $$('.w', mp);

  /* scroll choreography, in rAF */
  const hero = $('#hero'), stage = $('#heroStage'), cap = $('#heroCap'), edImg = $('#edImg');
  /* hero layout. Desktop photo (cabines-v2, 1836 x 1024): the side cabins' outer edges at x 246 and 1590, the middle crown at y 352,
     her shoes end at y 975. Phone photo (cabine-solo, 1122 x 1402): one arch, outer edges x 262 and 830, crown y 205, shoes end y 1312.
     Desktop: the side cabins meet the screen edges when her full height and the sign fit; on a short wide window the cabins come in
     from the edges (never below 80% of that zoom) so her shoes stay in view. Phone: the arch fills ~92% of the width. */
  const photo = $('#heroPhoto'), sign = $('.sign', hero);
  const placeModel = () => {
    const W = stage.clientWidth, H = stage.clientHeight, ph = W <= 640;
    const D = ph ? { w: 1122, h: 1402, l: 262, r: 830, crown: 205, feet: 1312 } : { w: 1836, h: 1024, l: 246, r: 1590, crown: 352, feet: 975 };
    // the sign's SVG has room around the letters for the halo: letters are 2400 of its 2720 units wide, 200 units below its top
    const lw = sign.offsetWidth * 2400 / 2720, sh = lw * 1227 / 2400, pad = lw * 200 / 2400, need = sh + 2 * Math.max(18, H * .03);
    const span = D.r - D.l, edgeK = (ph ? W * .92 : W) / span, fitK = (H - need) / (D.feet - D.crown);
    let k = ph ? Math.min(edgeK, fitK) : Math.max(Math.min(edgeK, fitK), edgeK * .8);
    k = Math.max(k, W / D.w, H / D.h);
    const top = Math.max(H - D.h * k, need - D.crown * k); // a positive top fades into the wall gradient above
    Object.assign(photo.style, { left: W / 2 - (D.l + span / 2) * k + 'px', top: top + 'px', width: D.w * k + 'px', height: D.h * k + 'px' });
    photo.classList.toggle('flush', top <= 0);
    sign.style.top = Math.max(14, (top + D.crown * k - sh) / 2) - pad + 'px';
  };
  addEventListener('resize', placeModel); placeModel();
  let queued = false;
  const frame = () => {
    queued = false;
    const vh = innerHeight;
    const hr = hero.getBoundingClientRect(), p = ease(clamp(-hr.top / (hr.height - vh)));
    // walk toward the middle cabin as you scroll
    stage.style.transform = RM ? '' : `scale(${1 + .45 * p})`;
    cap.classList.toggle('on', p > .9);
    const mr = mp.getBoundingClientRect(), k = Math.round(clamp((vh * .85 - mr.top) / (mr.height + vh * .35)) * mws.length);
    mws.forEach((s, i) => s.classList.toggle('on', i < k || RM));
    const er = edImg.parentElement.getBoundingClientRect(); if (er.bottom > 0 && er.top < vh) edImg.style.transform = `translateY(${(er.top / vh - .5) * -8}%)`;
  };
  const req = () => { if (!queued) { queued = true; requestAnimationFrame(frame) } };
  addEventListener('scroll', req, { passive: true }); addEventListener('resize', req); frame();

  /* intro: 1.6 s, then the trowel polishes the wall */
  const intro = $('#intro');
  $$('.intro .w path').forEach((p, i) => p.style.animationDelay = (.8 + i * .045) + 's');
  $$('.intro .m path').forEach(p => p.setAttribute('pathLength', '1'));
  const leave = () => { if (!intro.isConnected) return; intro.classList.add('out'); setTimeout(() => M.wall.sweep(), 200); setTimeout(() => intro.remove(), 1100) };
  let seen = false; try { seen = !!sessionStorage.getItem('mabsIntro') } catch (e) {}
  if (RM || seen || location.hash) { intro.remove(); setTimeout(() => M.wall.sweep(), 300) }
  else { try { sessionStorage.setItem('mabsIntro', '1') } catch (e) {} setTimeout(leave, 1650); $('#skip').onclick = leave }
  if (location.hash && location.hash.length > 1) setTimeout(() => M.go(location.hash), 120);
})();
