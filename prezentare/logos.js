/* Banda de logo-uri: lista e scrisă o dată aici; conținutul se dublează ca bucla să nu aibă tăietură. */
(function () {
  const L = [
    ['audi-led-reveal.webp', 'Audi'], ['mcdonalds.webp', "McDonald's", 'tall'], ['sephora.webp', 'Sephora'],
    ['holcim-led-fusion-show.webp', 'Holcim'], ['vodafone.svg', 'Vodafone', 'svg'], ['brand-activation-samsung.webp', 'Samsung'],
    ['targul-craciun-coca-cola.webp', 'Coca-Cola'], ['rabanne-x-hm.webp', 'Rabanne × H&M'], ['altex.svg', 'Altex', 'svg'],
    ['bcr.svg', 'BCR', 'svg'], ['telekom-x-neversea.webp', 'Telekom', 'tall'], ['iqos.webp', 'IQOS'],
    ['untold-festival-claptone.webp', 'Untold', 'tall'], ['neversea-festival.webp', 'Neversea'], ['saga-festival.webp', 'Saga Festival'],
    ['imapp.webp', 'iMapp Bucharest', 'tall'], ['afi-brasov.webp', 'AFI Brașov'], ['romanii-au-talent-transformers.webp', 'PRO TV']
  ];
  /* data-set="brands" / "festivals": aceeași listă, împărțită, ca un client să nu apară de două ori pe pagină */
  const FEST = new Set(['untold-festival-claptone.webp', 'neversea-festival.webp', 'saga-festival.webp', 'imapp.webp']);
  const F = [
    ['untold-festival-claptone.webp', 'Untold', 'tall'], ['neversea-festival.webp', 'Neversea'], ['massif-festival.webp', 'Massif Festival'],
    ['deep-forest-fest.webp', 'Deep Forest Fest'], ['saga-festival.webp', 'Saga Festival'], ['flight-festival.webp', 'Flight Festival', 'tall'],
    ['imapp.webp', 'iMapp Bucharest', 'tall'], ['vibes-fest-brasov.webp', 'Vibes Fest Brașov', 'tall'],
    ['young-island-festival.webp', 'Young Island'], ['freeland-festival.webp', 'Freeland Festival', 'tall'], ['slanik-festival.webp', 'SLANiK Festival']
  ];
  const SETS = { brands: L.filter(([f]) => !FEST.has(f)), festivals: F };
  document.querySelectorAll('[data-logos]').forEach((box) => {
    const list = SETS[box.dataset.set] || L;
    const html = list.map(([f, n, c]) => `<img src="img/logos/${f}" alt="${n.replace(/&/g, '&amp;')}"${c ? ` class="${c}"` : ''}>`).join('');
    /* data-logos="grid": logo-urile stau pe loc, o singură dată (pentru slide-uri) */
    if (box.dataset.logos === 'grid') { box.innerHTML = html; return; }
    const track = document.createElement('div');
    track.className = 'marquee-track';
    track.innerHTML = html + html.replace(/alt="[^"]*"/g, 'alt="" aria-hidden="true"');
    box.appendChild(track);
  });
})();
