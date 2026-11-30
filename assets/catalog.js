/* Mabs · catalogue (maquette : pièces et prix de démonstration). */
window.Mabs = window.Mabs || {};
(() => {
  const M = Mabs;
  M.SHOP = { wa: '212606537888', waTxt: '06 06 53 78 88', tel: '+212539932082', telTxt: '05 39 93 20 82', ig: 'mabs.outfitters', city: 'Tanger', addr: 'Rue al Moutanabi, Tanger', hours: 'Tous les jours, 11 h 30 à 1 h', maps: 'https://www.google.com/maps/search/?api=1&query=35.7798,-5.8106' };
  M.wa = t => 'https://wa.me/' + M.SHOP.wa + '?text=' + encodeURIComponent(t);
  M.fmt = n => n.toLocaleString('fr-FR').replace(/ | /g, ' ') + ' MAD';
  M.url = id => 'produit.html?p=' + id;

  const pic = id => ({ img: 'img/p-' + id + '.jpg?v=2', cut: 'img/c-' + id + '.webp?v=2', model: 'img/m-' + id + '.jpg?v=2', back: 'img/b-' + id + '.jpg?v=2', macro: 'img/x-' + id + '.jpg' });
  M.P = {
    'trench-olive': { n: 'Trench long olive', p: 1290, cat: 'Manteaux', color: 'Olive', hex: '#5e5a3f', ...pic('trench-olive'),
      sz: ['S', 'M', 'L', 'XL'], out: ['XL'], left: { S: 1, M: 1, L: 0 },
      d: 'Coton gabardine, coupe longue et ample, ceinture à nouer. Se porte ouvert sur un jean large.',
      mat: 'Coton gabardine, manches doublées.', fit: 'Ample et long, il tombe sous le genou. Prenez votre taille habituelle.',
      care: 'Nettoyage à sec, ou lavage délicat à 30 degrés. Repassage doux.', with: ['pois', 'jean'] },
    'pois': { n: 'Blouse à pois chocolat', p: 390, cat: 'Hauts', color: 'Chocolat', hex: '#4a3428', ...pic('pois'),
      sz: ['XS', 'S', 'M', 'L'], out: [], left: { XS: 1, S: 1, M: 1, L: 1 },
      d: 'Viscose fluide, col boutonné, pois ivoire. La pièce qui réveille le trench.',
      mat: 'Viscose fluide.', fit: 'Coupe droite, à rentrer dans un jean taille haute.',
      care: 'Lavage à la main, à l’envers. Séchage à plat.', with: ['trench-olive', 'jean'] },
    'jean': { n: 'Jean large brut', p: 590, cat: 'Bas', color: 'Indigo', hex: '#27324a', ...pic('jean'),
      sz: ['34', '36', '38', '40', '42'], out: ['42'], left: { 34: 1, 36: 1, 38: 1, 40: 0 },
      d: 'Denim brut, taille haute, jambe large et longue.',
      mat: 'Denim brut, 100 % coton.', fit: 'Taille haute, jambe large et longue. La longueur s’ajuste en boutique.',
      care: 'Lavage à froid, à l’envers, le moins souvent possible.', with: ['pois', 'trench-camel'] },
    'trench-camel': { n: 'Trench court camel', p: 1190, cat: 'Manteaux', color: 'Camel', hex: '#b98e5a', ...pic('trench-camel'),
      sz: ['S', 'M', 'L'], out: [], left: { S: 0, M: 1, L: 0 },
      d: 'Double boutonnage, manches à patte, ceinture latérale. La longueur qui va avec tout.',
      mat: 'Coton gabardine.', fit: 'Court et droit, il s’arrête à la hanche.',
      care: 'Nettoyage à sec.', with: ['polo', 'jean'] },
    'cuir': { n: 'Blouson en cuir', p: 1690, cat: 'Vestes', color: 'Chocolat', hex: '#3b2a20', ...pic('cuir'),
      sz: ['S', 'M', 'L'], out: ['S'], left: { M: 1, L: 1 },
      d: 'Cuir souple, coupe oversize, épaules tombantes. Il se patine avec vous.',
      mat: 'Cuir d’agneau souple.', fit: 'Oversize, épaules tombantes. Pour un tombé plus net, prenez une taille en dessous.',
      care: 'Chez un spécialiste du cuir. Évitez la pluie.', with: ['jean', 'polo'] },
    'polo': { n: 'Polo rayé marine', p: 350, cat: 'Hauts', color: 'Marine et crème', hex: '#1f2a44', ...pic('polo'),
      sz: ['S', 'M', 'L'], out: [], left: { S: 2, M: 2, L: 1 },
      d: 'Maille fine, rayures marine et crème, col polo. Sous un trench ou seul.',
      mat: 'Maille fine de coton.', fit: 'Droit, légèrement court.',
      care: 'Lavage à 30 degrés, séchage à plat.', with: ['trench-camel', 'jean'] },
    'pantalon': { n: 'Pantalon large sable', p: 690, cat: 'Bas', color: 'Sable', hex: '#c4a882', ...pic('pantalon'),
      sz: ['XS', 'S', 'M', 'L'], out: [], left: { XS: 1, S: 2, M: 1, L: 1 },
      d: 'Laine mélangée, taille haute, plis devant, jambe très large. Il tombe jusqu’au sol.',
      mat: 'Laine et viscose mélangées.', fit: 'Taille haute, jambe large et longue. La longueur s’ajuste en boutique.',
      care: 'Nettoyage à sec.', with: ['cuir', 'polo'] },
    'maille': { n: 'Pull torsadé crème', p: 590, cat: 'Hauts', color: 'Écru', hex: '#e6d6bb', ...pic('maille'),
      sz: ['S', 'M', 'L'], out: [], left: { S: 1, M: 2, L: 1 },
      d: 'Grosse maille torsadée, col rond, épaules tombantes. Le pull qu’on garde jusqu’en mars.',
      mat: 'Laine et alpaga mélangés.', fit: 'Ample, légèrement court. Prenez votre taille habituelle.',
      care: 'Lavage à la main à froid, séchage à plat.', with: ['jupe', 'trench-olive'] },
    'jupe': { n: 'Jupe plissée en daim', p: 890, cat: 'Bas', color: 'Chocolat', hex: '#5a3a26', ...pic('jupe'),
      sz: ['XS', 'S', 'M', 'L'], out: ['XS'], left: { S: 1, M: 1, L: 1 },
      d: 'Daim souple, plis fins, taille haute. Elle tombe à mi-mollet et bouge à chaque pas.',
      mat: 'Daim de chèvre souple, doublure viscose.', fit: 'Taille haute, longueur mi-mollet.',
      care: 'Chez un spécialiste du cuir. Évitez la pluie.', with: ['maille', 'cuir'] },
  };
  M.COL = ['trench-olive', 'pois', 'jean', 'maille', 'jupe', 'trench-camel', 'cuir', 'pantalon', 'polo'];
  M.VIT = ['trench-camel', 'polo', 'jean', 'cuir', 'pantalon'];
  M.stockOf = id => Object.values(M.P[id].left).reduce((s, n) => s + n, 0);
  M.firstSize = id => M.P[id].sz.find(s => !M.P[id].out.includes(s) && (M.P[id].left[s] ?? 1) > 0) || M.P[id].sz[0];
})();
