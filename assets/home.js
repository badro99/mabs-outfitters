/* Mabs · homepage: doorway hero, vitrine, rail, look, intro. */
(() => {
  const M = Mabs, P = M.P, fmt = M.fmt, $ = M.$, $$ = M.$$, RM = M.RM, clamp = M.clamp;
  const ease = t => 1 - Math.pow(1 - t, 3);

  /* vitrine */
  $('#vitList').innerHTML = M.VIT.map(id => `<li><a href="${M.url(id)}" data-piece="${id}"><span class="serif" style="font-size:20px">${P[id].n}</span><span class="num">${fmt(P[id].p)}</span></a></li>`).join('');
  $$('.hot').forEach(b => b.addEventListener('click', () => { b.setAttribute('aria-expanded', 'true'); M.quickView(b.dataset.q) }));
  $('#lookAll').onclick = () => M.openLook(M.VIT, 'La vitrine, en entier');
  const LOOKS = [['Olive, pois et denim.', ['trench-olive', 'pois', 'jean']], ['Crème et daim chocolat.', ['maille', 'jupe']]];
  $('#lkLooks').innerHTML = LOOKS.map(([t, ids]) => `<div class="lk"><h3 class="serif">${t}</h3><ol>${ids.map(id => `<li><a href="${M.url(id)}" data-piece="${id}"><span>${P[id].n}</span><span class="num">${fmt(P[id].p)}</span></a></li>`).join('')}</ol>
    <div class="lk-foot"><span class="num">${fmt(ids.reduce((s, id) => s + P[id].p, 0))}</span><button class="btn ghost" type="button" data-look="${ids}">Toute la tenue</button></div></div>`).join('');
  $$('[data-look]').forEach(b => b.onclick = () => M.openLook(b.dataset.look.split(','), 'Le look de la semaine'));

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

  /* scroll choreography, in rAF */
  const hero = $('#hero'), stage = $('#heroStage'), cap = $('#heroCap');
  /* hero layout. Desktop photo (cabines-v8, 1536 x 1200): the side cabins' outer edges at x 80 and 1462, the arches' crown at y 318,
     the mannequins' shoes end at y 956. Phone photo (cabine-solo-v7, 1072 x 1667): one arch, outer edges x 222 and 815, crown y 222, shoes end y 1352.
     Desktop: the side cabins meet the screen edges when her full height and the sign fit; on a short wide window the cabins come in
     from the edges (never below 80% of that zoom) so her shoes stay in view. Phone: the arch fills ~92% of the width. */
  const photo = $('#heroPhoto'), sign = $('.sign', hero);
  /* the photos carry extra floor below the feet (cabines-v8 1536 x 1200, cabine-solo-v7 1072 x 1667): the feet stand at ~88% of the
     screen, the hero runs on past the fold to a fifth of a screen below her shoes, and that last stretch of floor fades into the
     page wall on an eased curve, no blur (--fs: where the fade starts, just under the shoes). The caption stays on the first screen. */
  const pin = $('.hero-pin', hero);
  const placeModel = () => {
    const W = stage.clientWidth, H = innerHeight, ph = W <= 640;
    const D = ph ? { w: 1072, h: 1667, l: 222, r: 815, crown: 222, feet: 1352 } : { w: 1536, h: 1200, l: 80, r: 1462, crown: 318, feet: 956 };
    // the sign's SVG has room around the letters for the halo: letters are 2400 of its 2720 units wide, 200 units below its top
    const lw = sign.offsetWidth * 2400 / 2720, sh = lw * 1227 / 2400, pad = lw * 200 / 2400, need = sh + 2 * Math.max(18, H * .03);
    const span = D.r - D.l, edgeK = (ph ? W * .92 : W) / span, fitK = (H * .88 - need) / (D.feet - D.crown);
    let k = ph ? Math.min(edgeK, fitK) : Math.max(Math.min(edgeK, fitK), edgeK * .8);
    k = Math.max(k, W / D.w);
    const top = need - D.crown * k; // a positive top fades into the wall gradient above
    const feetY = top + D.feet * k, pinH = Math.max(H, Math.min(top + D.h * k, feetY + H * .2));
    Object.assign(photo.style, { left: W / 2 - (D.l + span / 2) * k + 'px', top: top + 'px', width: D.w * k + 'px', height: D.h * k + 'px' });
    photo.classList.toggle('flush', top <= 0);
    sign.style.top = Math.max(14, (top + D.crown * k - sh) / 2) - pad + 'px';
    pin.style.height = pinH + 'px';
    pin.style.setProperty('--fs', Math.min(pinH - 120, feetY + 6 * k) + 'px');
    cap.style.bottom = pinH - H + H * .09 + 'px';
  };
  addEventListener('resize', placeModel); placeModel();
  let queued = false;
  const frame = () => {
    queued = false;
    const vh = innerHeight;
  };
  const req = () => { if (!queued) { queued = true; requestAnimationFrame(frame) } };
  addEventListener('scroll', req, { passive: true }); addEventListener('resize', req); frame();
  setTimeout(() => cap.classList.add('on'), RM ? 0 : 900);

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
