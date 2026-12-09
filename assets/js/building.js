/* Parrot's House — subpágina de cada edificio (elección del piso) */
(function () {
  const PH = window.PH;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const bid = document.body.dataset.b;
  const B = PH.BUILDINGS[bid];
  const apts = PH.aptsOf(bid);

  const t = PH.t, tn = PH.tn;
  const AMEN = {
    common: [['wifi', t('perk.wifi')], ['kitchen', t('am.kitchen')], ['tv', t('am.tv')], ['towel', t('perk.linen')], ['crib', t('am.crib')], ['nosmoke', t('am.nosmoke')]],
    breeze: [['beach', t('am.beach')]],
    pareclaret: [['parking', t('am.parking')], ['elevator', t('am.elevator')], ['beach', t('am.beach2')]],
    fenals: [['beach', t('am.beach200')], ['pool', t('am.pool')], ['parking', t('am.parking')], ['elevator', t('am.elevator')], ['family', t('perk.family')]],
    madagascar: [['beach', t('am.beach70')], ['paw', t('am.pets')], ['key', t('am.private')]],
  };
  // Lo propio de cada piso (Madagascar: la dueña dio la lista piso a piso, PH.APTS[].amen)
  const AMENITY = {
    wifi: ['wifi', 'perk.wifi'], kitchenB: ['kitchen', 'am.kitchenB'], kitchen: ['kitchen', 'am.kitchen'], tv: ['tv', 'am.tv'],
    linen: ['towel', 'perk.linen'], nosmoke: ['nosmoke', 'am.nosmoke'], couples: ['heart', 'am.couples'],
    kids: ['family', 'am.kids'], solarium: ['sun', 'am.solarium'],
    // Camas infantiles: solo en los estudios (la dueña la quitó de los pisos de 2 habitaciones y del ático, 9-12-2026)
    kidbeds: ['crib', 'am.kidbeds'],
  };
  const amenOf = (a) => (a.amen
    ? [...a.amen.map((k) => [AMENITY[k][0], t(AMENITY[k][1])]), ...AMEN[bid]]
    : [...AMEN[bid], ...AMEN.common]);
  const HERO_IMGS = {
    breeze: [PH.photo(PH.aptById(19), 1), PH.photo(PH.aptById(17), 1, true), PH.photo(PH.aptById(18), 1, true)],
    pareclaret: [PH.photo(PH.aptById(2), 1), PH.photo(PH.aptById(4), 1, true), PH.photo(PH.aptById(3), 8, true)],
    fenals: [PH.photo(PH.aptById(15), 4), PH.photo(PH.aptById(11), 1, true), PH.photo(PH.aptById(15), 6, true)],
    madagascar: [PH.photo(PH.aptById(24), 1), PH.photo(PH.aptById(23), 1, true), PH.photo(PH.aptById(20), 1, true)],
  };

  // Petición de la dueña (dic. 2026): Breeze y Pare Claret, ficha del piso sin descripción; en ninguna casa
  // hay tabla de precios por temporada (solo «desde X €»)
  const noNote = bid !== 'fenals';

  /* ---------- HERO ---------- */
  // Larga estancia (Madagascar): sin precios ni reserva en la web; se reserva por WhatsApp (petición de la dueña, dic. 2026)
  const LS = !!B.longStay;
  const min = LS ? 0 : PH.minPrice(apts);
  // la dirección lleva directamente a Google Maps con la ruta («Cómo llegar») hasta la ficha que dio la dueña
  const mapUrl = B.route;
  // olas en lugar del sol (Breeze); cada línea se desplaza una longitud de onda (40) y vuelve a empezar sin saltos
  const wave = (y) => `M-40 ${y} q10 -8 20 0${' t20 0'.repeat(11)}`;
  const DECO = {
    breeze: `<svg viewBox="0 0 160 60">${[10, 30, 50].map((y, i) => `<path class="wv wv--${i + 1}" d="${wave(y)}"/>`).join('')}</svg>`,
  };
  // Petición de la dueña (dic. 2026): le gustó el flotador animado de Fenals y quiere algo así en cada casa,
  // siempre en tonos rojos: sombrilla (Breeze), amapola (Pare Claret) y cometa (Madagascar). Fenals ya tiene el flotador.
  const TOY = {
    breeze: `<svg viewBox="0 0 100 112" aria-hidden="true"><defs><clipPath id="toy-c"><path d="${'M6 40 Q50 -8 94 40' + ' q-5.5 6 -11 0'.repeat(8)} Z"/></clipPath></defs>
      <ellipse cx="50" cy="109" rx="20" ry="3" fill="#e9c98f" opacity=".7"/>
      <g class="toy-sway"><line x1="50" y1="16" x2="50" y2="108" stroke="#7a3b2a" stroke-width="3.5" stroke-linecap="round"/>
        <path d="${'M6 40 Q50 -8 94 40' + ' q-5.5 6 -11 0'.repeat(8)} Z" fill="#e7302a"/>
        <g clip-path="url(#toy-c)" fill="#fff">${[17, 39, 61, 83].map((x) => `<polygon points="50,6 ${x},48 ${x + 11},48"/>`).join('')}</g>
        <circle cx="50" cy="14" r="3" fill="#7a3b2a"/></g></svg>`,
    pareclaret: `<svg viewBox="0 0 80 132" aria-hidden="true"><g class="toy-poppy">
      <path d="M40 130 C37 104 45 80 40 52" fill="none" stroke="#3f7d3a" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M41 98 C53 88 62 93 66 84 C55 81 46 86 41 98 Z" fill="#4f8f45"/>
      <g class="toy-head"><ellipse cx="27" cy="39" rx="16" ry="14" fill="#d42a24"/><ellipse cx="53" cy="39" rx="16" ry="14" fill="#d42a24"/>
        <ellipse cx="40" cy="27" rx="16" ry="14" fill="#e7302a"/><ellipse cx="40" cy="50" rx="18" ry="12" fill="#f0473f"/>
        <circle cx="40" cy="39" r="7" fill="#2a1b20"/><circle cx="37" cy="37" r="1.3" fill="#f6d36b"/><circle cx="43" cy="38" r="1.3" fill="#f6d36b"/><circle cx="40" cy="42" r="1.3" fill="#f6d36b"/></g>
      </g></svg>`,

    // madagascar: la cometa se quitó por ahora (petición de la dueña, dic. 2026)
  };

  // Sin fotos todavía: una sola ilustración grande en lugar del collage de fotos
  const media = B.noPhotos
    ? `<figure class="bh__ph bh__ph--ill"><img src="${B.cover}" alt="${B.name} · ${B.kind}"></figure>`
    : HERO_IMGS[bid].map((src, i) => `<figure class="bh__ph bh__ph--${i + 1}"><img src="${src}" alt="${B.name} · ${B.kind}" ${i ? 'loading="lazy"' : ''}></figure>`).join('');
  // Petición de la dueña (dic. 2026): sin el número de pisos de cada casa, solo «desde X €/noche»
  $('#bh').innerHTML = `
    <div class="wrap bh__grid">
      <div class="bh__text">
        <a class="bh__back" href="index.html#apartamentos" data-wing>${PH.icon('back')} ${t('bh.back')}</a>
        <span class="bh__kind">${B.isNew ? `<b class="bh__new">${t('badge.new')}</b> ` : ''}${B.kind} · Parrot's House</span>
        <h1 class="bh__name">${B.name}</h1>
        <p class="bh__about">${t('about.' + bid)}</p>
        <a class="bh__addr" href="${mapUrl}" target="_blank" rel="noopener" title="${t('loc.route')}">${PH.icon('pin')} <span>${B.address}</span> <b class="bh__route">${t('nav.reach')} ${PH.icon('arrow')}</b></a>
        ${LS ? `<div class="bh__row">
          <a class="btn bh__btn" href="#pisos">${t('bh.choose')} ${PH.icon('arrow')}</a>
        </div>
        <p class="bh__ls">${PH.icon('clock')} <span>${t('ls.note')}</span></p>` : `<div class="bh__row">
          <a class="btn bh__btn" href="#pisos">${t('bh.choose')} ${PH.icon('arrow')}</a>
          <span class="bh__from">${t('u.from')} <b>${PH.eur(min)}</b>${t('u.perNight')}</span>
        </div>`}
      </div>
      <div class="bh__media">
        ${media}
        <span class="bh__deco" aria-hidden="true">${DECO[bid] || ''}</span>
        ${TOY[bid] ? `<span class="bh__toy bh__toy--${bid}">${TOY[bid]}</span>` : ''}
      </div>
    </div>`;

  /* ---------- SELECTOR ---------- */
  // Breeze y Pare Claret: las mismas tarjetas en dos columnas, cada casa con su estilo.
  // A la izquierda, el número del piso (Breeze), su flor (Pare Claret; luego irá ahí la foto del piso)
  // o un sol con su número (Madagascar: los pisos llenos de luz)
  const BLOOM = '<span class="flower__bloom" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><b></b></span>';
  const SUN = (n) => `<span class="sunno" aria-hidden="true"><b>${n}</b></span>`;
  function listHTML() {
    return `<div class="plist">${apts.map((a, i) => `
      <button type="button" class="pitem" data-id="${a.id}"${a.swatch ? ` style="--sw:${a.swatch}"` : ''}>
        <span class="pitem__no">${a.code || (bid === 'madagascar' ? SUN(i + 1) : BLOOM)}</span>
        <span class="pitem__n">${a.name}</span>
        <span class="pitem__m">${PH.aptMeta(a)}</span>
        ${LS ? '' : `<span class="pitem__p">${t('u.from')} ${PH.eur(a.base)}</span>`}
      </button>`).join('')}</div>`;
  }

  function lanesHTML() {
    return `<div class="lanes">${apts.map((a, i) => `
      <button type="button" class="lane" data-id="${a.id}">
        <img src="${PH.photo(a, 1, true)}" alt="" loading="lazy">
        <span class="lane__no">${i + 1}</span>
        <span class="lane__n">${a.name}</span>
        <span class="lane__m">${PH.aptMeta(a)} · ${t('am.terrace').toLowerCase()} · ${t('u.from')} ${PH.eur(a.base)}</span>
        <svg class="lane__w" viewBox="0 0 200 16" preserveAspectRatio="none" aria-hidden="true"><path d="M0 8 Q 12.5 0 25 8 T 50 8 T 75 8 T 100 8 T 125 8 T 150 8 T 175 8 T 200 8"/></svg>
      </button>`).join('')}</div>`;
  }

  const sel = $('#sel');
  sel.innerHTML = bid === 'fenals' ? lanesHTML() : listHTML();

  /* ---------- DETALLE DEL PISO ---------- */
  let cur = null, photoIdx = 1;

  function renderDetail(a, animate) {
    cur = a; photoIdx = 1;
    const i = apts.indexOf(a);
    const prev = apts[(i - 1 + apts.length) % apts.length], next = apts[(i + 1) % apts.length];
    const pd = $('#pd');
    // sin fotos (Madagascar, por ahora): la ilustración del edificio y el aviso «Fotos muy pronto»
    // Las fotos se pasan deslizando con el dedo (petición de la dueña, dic. 2026): un carrusel con
    // scroll-snap nativo; en ordenador, flechas al pasar el ratón. Tocar una foto abre el visor grande.
    const gallery = a.photos ? `
        <div class="pd__main">
          <div class="pd__track">${Array.from({ length: a.photos }, (_, k) =>
            `<button type="button" class="pd__slide" aria-label="${t('pd.zoom')}"><img src="${PH.photo(a, k + 1)}" alt="${a.name} · ${t('pd.photo', { n: k + 1 })}" draggable="false"${k > 1 ? ' loading="lazy"' : ''}></button>`).join('')}</div>
          ${a.photos > 1 ? `<button type="button" class="pd__arr pd__arr--p" data-step="-1" aria-label="${t('aria.prevPhoto')}">${PH.icon('back')}</button>
          <button type="button" class="pd__arr pd__arr--n" data-step="1" aria-label="${t('aria.nextPhoto')}">${PH.icon('arrow')}</button>
          <span class="pd__count" aria-hidden="true">1 / ${a.photos}</span>` : ''}
        </div>
        <div class="pd__thumbs">${Array.from({ length: a.photos }, (_, k) =>
          `<button type="button" data-k="${k + 1}" class="${k === 0 ? 'is-on' : ''}" aria-label="${t('pd.photo', { n: k + 1 })}"><img src="${PH.photo(a, k + 1, true)}" alt="" loading="lazy"></button>`).join('')}</div>`
      : `<figure class="pd__soon"><img src="${PH.photo(a, 1)}" alt=""><figcaption>${PH.icon('sun')} ${t('pd.soon')}</figcaption></figure>`;
    const html = `
      <div class="pd__gal">${gallery}
      </div>
      <div class="pd__info">
        <span class="pd__code">${B.name}</span>
        <h2 class="pd__name">${a.name}</h2>
        ${noNote ? '' : `<p class="pd__note">${a.note}</p>`}
        <dl class="pd__specs">
          <div>${PH.icon('size')}<dt>${t('spec.size')}</dt><dd>${a.m2} m²</dd></div>
          <div>${PH.icon('bed')}<dt>${t('spec.beds')}</dt><dd>${a.beds || t('u.studio')}</dd></div>
          <div>${PH.icon('users')}<dt>${t('q.guests')}</dt><dd>${a.cap}</dd></div>
        </dl>
        <ul class="pd__amen">${amenOf(a).map(([ic, label]) => `<li>${PH.icon(ic)}${label}</li>`).join('')}</ul>
        ${LS ? `<p class="pd__ls">${PH.icon('clock')} <span>${t('ls.note')}</span></p>`   // sin botón de WhatsApp: basta el flotante (petición de la dueña)
          : `<div class="pd__ctas"><a class="btn pd__book" href="index.html?apt=${a.id}#reserva" data-wing>${t('pd.book', { name: a.name })} ${PH.icon('arrow')}</a></div>`}
        ${apts.length > 2 ? `<div class="pd__nav">
          <button type="button" data-id="${prev.id}">${PH.icon('back')} ${prev.name}</button>
          <button type="button" data-id="${next.id}">${next.name} ${PH.icon('arrow')}</button></div>`
        : apts.length === 2 ? `<div class="pd__nav"><span>${t('pd.compare')}</span>
          <button type="button" data-id="${next.id}">${t('pd.see', { name: next.name })} ${PH.icon('arrow')}</button></div>` : ''}
      </div>`;
    if (animate) {
      pd.classList.add('is-swap');
      setTimeout(() => { pd.innerHTML = html; pd.classList.remove('is-swap'); }, 260);
    } else pd.innerHTML = html;

    $$('[data-id]', sel).forEach((x) => {
      const on = Number(x.dataset.id) === a.id;
      x.classList.toggle('is-sel', on);
      if (x.tagName === 'BUTTON') x.setAttribute('aria-pressed', on);
    });
    history.replaceState(null, '', `#piso-${a.id}`);
  }

  function choose(id, scroll) {
    const a = PH.aptById(id);
    if (!a || a.b !== bid) return;
    renderDetail(a, true);
    if (scroll) setTimeout(() => $('#detalle').scrollIntoView({ behavior: 'smooth', block: 'start' }), 120);
  }
  sel.addEventListener('click', (e) => { const el = e.target.closest('[data-id]'); if (el) choose(el.dataset.id, true); });

  const pd = $('#pd');
  pd.addEventListener('click', (e) => {
    const th = e.target.closest('.pd__thumbs button');
    if (th) { setPhoto(Number(th.dataset.k)); return; }
    const ar = e.target.closest('.pd__arr');
    if (ar) { setPhoto(((photoIdx - 1 + Number(ar.dataset.step) + cur.photos) % cur.photos) + 1); return; }
    if (e.target.closest('.pd__slide')) { openLB(); return; }
    const nv = e.target.closest('.pd__nav button');
    if (nv) choose(nv.dataset.id, false);
  });

  // Marca la foto k (miniatura, contador) y pide ya las fotos vecinas, para que al deslizar no salgan en blanco
  function markPhoto(k) {
    photoIdx = k;
    $$('.pd__thumbs button', pd).forEach((b) => b.classList.toggle('is-on', Number(b.dataset.k) === k));
    const c = $('.pd__count', pd);
    if (c) c.textContent = `${k} / ${cur.photos}`;
    $$('.pd__slide img', pd).forEach((im, i) => { if (Math.abs(i + 1 - k) <= 1) im.loading = 'eager'; });
  }
  // Lleva el carrusel a la foto k (miniaturas, flechas y visor grande)
  function setPhoto(k, instant) {
    markPhoto(k);
    const tr = $('.pd__track', pd);
    if (tr) tr.scrollTo({ left: (k - 1) * tr.clientWidth, behavior: instant ? 'auto' : 'smooth' });
  }
  // Al deslizar con el dedo: la foto que queda a la vista pasa a ser la actual
  let raf = 0;
  pd.addEventListener('scroll', (e) => {
    const tr = e.target;
    if (!tr.classList || !tr.classList.contains('pd__track') || raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      const k = Math.min(cur.photos, Math.max(1, Math.round(tr.scrollLeft / tr.clientWidth) + 1));
      if (k !== photoIdx) markPhoto(k);
    });
  }, true);

  /* ---------- Visor de fotos ---------- */
  const lb = $('#lb');
  function lbShow() { $('img', lb).src = PH.photo(cur, photoIdx); $('.lb__c', lb).textContent = `${cur.name} · ${photoIdx}/${cur.photos}`; }
  function openLB() { if (!cur.photos) return; lbShow(); lb.hidden = false; requestAnimationFrame(() => lb.classList.add('is-on')); document.body.style.overflow = 'hidden'; $('.lb__x', lb).focus(); }
  function closeLB() { lb.classList.remove('is-on'); document.body.style.overflow = ''; setTimeout(() => { lb.hidden = true; }, 250); }
  function stepLB(d) {
    photoIdx = ((photoIdx - 1 + d + cur.photos) % cur.photos) + 1;
    lbShow(); setPhoto(photoIdx, true);
    const im = $('img', lb);   // pequeño deslizamiento de entrada, hacia el lado al que se pasa
    im.classList.remove('is-from-l', 'is-from-r'); void im.offsetWidth;
    im.classList.add(d > 0 ? 'is-from-r' : 'is-from-l');
  }
  $('.lb__x', lb).addEventListener('click', closeLB);
  $('.lb__p', lb).addEventListener('click', () => stepLB(-1));
  $('.lb__n', lb).addEventListener('click', () => stepLB(1));
  // En el visor grande también se pasa deslizando (izquierda = siguiente, derecha = anterior)
  let tx = 0, ty = 0;
  lb.addEventListener('touchstart', (e) => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  lb.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3) stepLB(dx < 0 ? 1 : -1);
  }, { passive: true });
  lb.addEventListener('click', (e) => { if (e.target === lb) closeLB(); });
  document.addEventListener('keydown', (e) => {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLB();
    if (e.key === 'ArrowLeft') stepLB(-1);
    if (e.key === 'ArrowRight') stepLB(1);
  });

  /* ---------- Cerca de aquí ---------- */
  const near = PH.PLACES.filter((p) => ['playa', 'monumento', 'restaurante', 'bar'].includes(p.c))
    .map((p) => ({ ...p, w: PH.walk(B, p) })).sort((a, b) => a.w.m - b.w.m).slice(0, 6);
  $('#near').innerHTML = near.map((p, i) => `
    <li class="rise" style="--d:${i * 0.05}s">
      <span class="near__min">${p.w.min}<small>${t('u.min')}</small></span>
      <span class="near__t"><b>${p.n}</b><small>${[p.w.fixed && p.w.fixed.center ? t('key.center') : PH.CATS[p.c].one, PH.walkDist(p.w)].filter(Boolean).join(' · ')}</small></span>
    </li>`).join('');

  /* ---------- Otras casas ---------- */
  $('#others').innerHTML = Object.values(PH.BUILDINGS).filter((x) => x.id !== bid).map((x) => `
    <a class="other other--${x.id}" href="${x.page}" data-wing>
      <img src="${x.cover.replace('/01.jpg', '/01-s.jpg')}" alt="" loading="lazy">
      <span><small>${x.kind}</small><b>${x.name}</b></span>${PH.icon('arrow')}
    </a>`).join('');

  /* ---------- Larga estancia: «Reservar» de la cabecera y WhatsApp flotante, con el mensaje ya escrito ---------- */
  if (LS) {
    const wa = PH.waLink(t('wa.msg'));
    const hb = $('.header .btn');
    if (hb) { hb.href = wa; hb.target = '_blank'; hb.rel = 'noopener'; hb.removeAttribute('data-wing'); }
    const fl = $('a.wa');
    if (fl) fl.href = wa;
  }

  /* ---------- Arranque ---------- */
  const fromHash = (location.hash.match(/piso-(\d+)/) || [])[1];
  renderDetail(PH.aptById(fromHash) && PH.aptById(fromHash).b === bid ? PH.aptById(fromHash) : apts[0], false);
  PH.observeRise();
})();
