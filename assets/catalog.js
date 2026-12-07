/* Mabs · catalogue (maquette : pièces et prix de démonstration). */
window.Mabs = window.Mabs || {};
(() => {
  const M = Mabs;
  M.SHOP = { wa: '212606537888', waTxt: '06 06 53 78 88', tel: '+212539932082', telTxt: '05 39 93 20 82', ig: 'mabs.outfitters', city: 'Tanger', addr: 'Rue al Moutanabi, Tanger', hours: 'Tous les jours, 11 h 30 à 1 h', maps: 'https://www.google.com/maps/search/?api=1&query=35.7798,-5.8106' };
  M.wa = t => 'https://wa.me/' + M.SHOP.wa + '?text=' + encodeURIComponent(t);
  /* the shop's social accounts: one place to change a link */
  M.SHOP.soc = [
    ['instagram', 'Instagram', 'https://www.instagram.com/' + M.SHOP.ig + '/'],
    ['tiktok', 'TikTok', 'https://www.tiktok.com/@' + M.SHOP.ig],
    ['facebook', 'Facebook', 'https://www.facebook.com/' + M.SHOP.ig],
    ['whatsapp', 'WhatsApp', 'https://wa.me/' + M.SHOP.wa]
  ];
  M.fmt = n => n.toLocaleString('fr-FR').replace(/ | /g, ' ') + ' MAD';
  M.url = id => 'produit.html?p=' + id;

  const pic = id => ({ img: 'img/p-' + id + '.jpg?v=3', cut: 'img/c-' + id + '.webp?v=3', model: 'img/mc-' + id + '.webp?v=3', back: 'img/bc-' + id + '.webp?v=3', macro: 'img/x-' + id + '.jpg?v=3' });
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
    'trench-bordeaux': { n: 'Trench court bordeaux', p: 1190, cat: 'Manteaux', color: 'Bordeaux', hex: '#6b1f2a', ...pic('trench-bordeaux'),
      sz: ['S', 'M', 'L'], out: [], left: { S: 1, M: 2, L: 1 },
      d: 'Double boutonnage, revers larges, pattes aux poignets et ceinture à nouer. Le rouge vin de la saison.',
      mat: 'Coton gabardine.', fit: 'Court et ample, il s’arrête à la hanche. Prenez votre taille habituelle.',
      care: 'Nettoyage à sec, ou lavage délicat à 30 degrés.', with: ['mariniere', 'pantalon-marine'] },
    'mariniere': { n: 'Marinière col chemise', p: 450, cat: 'Hauts', color: 'Marine et blanc', hex: '#1f2a44', ...pic('mariniere'),
      sz: ['S', 'M', 'L'], out: [], left: { S: 2, M: 2, L: 1 },
      d: 'Maille rayée marine et blanche, col et bas de chemise blancs cousus dessous. Deux pièces en une.',
      mat: 'Maille de coton, popeline de coton.', fit: 'Droite, légèrement ample.',
      care: 'Lavage à 30 degrés, séchage à plat.', with: ['trench-bordeaux', 'pantalon-marine'] },
    'pantalon-marine': { n: 'Pantalon large marine', p: 590, cat: 'Bas', color: 'Marine', hex: '#1c2236', ...pic('pantalon-marine'),
      sz: ['34', '36', '38', '40'], out: [], left: { 34: 1, 36: 2, 38: 1, 40: 1 },
      d: 'Crêpe fluide, taille haute, jambe large qui tombe jusqu’au sol.',
      mat: 'Crêpe de viscose.', fit: 'Taille haute, jambe large. L’ourlet s’ajuste en boutique.',
      care: 'Lavage délicat à 30 degrés.', with: ['trench-bordeaux', 'mariniere'] },
    'manteau-cuir': { n: 'Manteau long en cuir', p: 1890, cat: 'Manteaux', color: 'Chocolat', hex: '#3a261c', ...pic('manteau-cuir'),
      sz: ['S', 'M', 'L'], out: [], left: { S: 1, M: 1, L: 1 },
      d: 'Cuir souple chocolat, revers crantés, long sous le genou. Ouvert sur un pull rayé et un jean clair.',
      mat: 'Cuir souple, doublure viscose.', fit: 'Droit et long. Prenez votre taille habituelle.',
      care: 'Chez un spécialiste du cuir. Évitez la pluie.', with: ['pull-raye', 'jean-clair'] },
    'pull-raye': { n: 'Pull rayé chocolat', p: 390, cat: 'Hauts', color: 'Chocolat et crème', hex: '#3e2a20', ...pic('pull-raye'),
      sz: ['S', 'M', 'L'], out: [], left: { S: 1, M: 2, L: 1 },
      d: 'Maille fine chocolat, fines rayures crème, col rond. Sous un manteau ou seul.',
      mat: 'Maille de coton et viscose.', fit: 'Près du corps, longueur hanche.',
      care: 'Lavage à la main à froid, séchage à plat.', with: ['manteau-cuir', 'jean-clair'] },
    'jean-clair': { n: 'Jean large bleu clair', p: 550, cat: 'Bas', color: 'Bleu clair', hex: '#8fa6c0', ...pic('jean-clair'),
      sz: ['34', '36', '38', '40', '42'], out: [], left: { 34: 1, 36: 2, 38: 2, 40: 1, 42: 1 },
      d: 'Denim délavé, taille haute, jambe large et longue.',
      mat: 'Denim, 100 % coton.', fit: 'Taille haute, jambe large. La longueur s’ajuste en boutique.',
      care: 'Lavage à 30 degrés, à l’envers.', with: ['manteau-cuir', 'pull-raye'] },
    'doudoune': { n: 'Doudoune courte crème', p: 990, cat: 'Vestes', color: 'Crème', hex: '#ece3d2', ...pic('doudoune'),
      sz: ['S', 'M', 'L'], out: [], left: { S: 1, M: 1, L: 1 },
      d: 'Matelassage en diagonale, col montant, coupe courte et ample. Chaude sans être lourde.',
      mat: 'Nylon mat, garnissage synthétique.', fit: 'Ample et courte. Prenez votre taille habituelle, même sur un pull.',
      care: 'Lavage délicat à 30 degrés, séchage à plat.', with: ['colroule-noir', 'jean-noir'] },
    'colroule-noir': { n: 'Col roulé noir', p: 290, cat: 'Hauts', color: 'Noir', hex: '#1a1a1a', ...pic('colroule-noir'),
      sz: ['XS', 'S', 'M', 'L'], out: [], left: { XS: 1, S: 2, M: 2, L: 1 },
      d: 'Maille fine côtelée, col haut, près du corps. La base de tout l’hiver.',
      mat: 'Viscose et élasthanne.', fit: 'Ajusté. Si vous êtes entre deux tailles, prenez la plus grande.',
      care: 'Lavage à 30 degrés, séchage à plat.', with: ['doudoune', 'jean-noir'] },
    'jean-noir': { n: 'Jean large noir délavé', p: 550, cat: 'Bas', color: 'Noir délavé', hex: '#2b2b2d', ...pic('jean-noir'),
      sz: ['34', '36', '38', '40', '42'], out: [], left: { 34: 1, 36: 1, 38: 2, 40: 1, 42: 1 },
      d: 'Denim noir délavé, taille haute, jambe large qui tombe sur la chaussure.',
      mat: 'Denim, 100 % coton.', fit: 'Taille haute, jambe large. La longueur s’ajuste en boutique.',
      care: 'Lavage à froid, à l’envers.', with: ['doudoune', 'colroule-noir'] },
  };
  M.COL = ['trench-bordeaux', 'mariniere', 'pantalon-marine', 'manteau-cuir', 'pull-raye', 'jean-clair', 'doudoune', 'colroule-noir', 'jean-noir',
    'trench-olive', 'pois', 'jean', 'maille', 'jupe', 'trench-camel', 'cuir', 'pantalon', 'polo'];
  M.HERO = [['trench-bordeaux', 'mariniere', 'pantalon-marine'], ['manteau-cuir', 'pull-raye', 'jean-clair'], ['doudoune', 'colroule-noir', 'jean-noir']];
  M.VIT = ['trench-camel', 'polo', 'jean', 'cuir', 'pantalon'];
  /* the three ways into the collection, from the menu: the season's new arrivals, the best sellers, everything */
  M.NEW = ['trench-bordeaux', 'mariniere', 'pantalon-marine', 'manteau-cuir', 'pull-raye', 'jean-clair', 'doudoune', 'colroule-noir', 'jean-noir'];
  M.BEST = ['trench-camel', 'jean', 'cuir', 'maille', 'pantalon', 'pois', 'trench-olive', 'jupe'];
  M.VIEWS = {
    nouveautes: { t: 'Nouvelle collection', l: 'Les dernières pièces arrivées en boutique, en petites quantités.', ids: M.NEW },
    'meilleures-ventes': { t: 'Meilleures ventes', l: 'Les pièces qui partent le plus vite en boutique, à Tanger.', ids: M.BEST },
    tout: { t: 'Tout voir', l: 'Toutes les pièces de la saison, en petites quantités. Toutes en boutique, à Tanger.', ids: M.COL }
  };
  M.viewUrl = k => 'collection.html?vue=' + k;
  M.stockOf = id => Object.values(M.P[id].left).reduce((s, n) => s + n, 0);
  M.firstSize = id => M.P[id].sz.find(s => !M.P[id].out.includes(s) && (M.P[id].left[s] ?? 1) > 0) || M.P[id].sz[0];
})();
