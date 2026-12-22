/* Parrot's House — página principal */
(function () {
  const PH = window.PH;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const html = document.documentElement;
  const t = PH.t, tn = PH.tn;

  /* =====================================================
     1 · INTRO — el ala barre la pantalla y aparece el logo
     ===================================================== */
  const intro = $('#intro');
  if (html.classList.contains('intro-pending')) runIntro();
  else intro.remove();

  function runIntro() {
    try { sessionStorage.setItem('ph_seen', '1'); } catch (e) {}
    document.body.style.overflow = 'hidden';
    intro.classList.add('is-on');
    html.classList.remove('intro-pending');
    const timers = [];
    let ended = false;
    const later = (fn, ms) => timers.push(setTimeout(fn, ms));

    const end = () => {
      if (ended) return;
      ended = true;
      timers.forEach(clearTimeout);
      intro.classList.add('is-out');
      document.body.style.overflow = '';
      const w = document.getElementById('wing');
      if (w) w.classList.remove('is-on');
      setTimeout(() => intro.remove(), 900);
      $$('.hero .rise').forEach((e) => e.classList.add('is-in'));
    };
    intro.addEventListener('click', end);
    document.addEventListener('keydown', function k(e) { if (e.key === 'Escape') { end(); document.removeEventListener('keydown', k); } });

    // 1) el ala entra y cubre la pantalla
    later(() => {
      if (ended) return;
      PH.wing.cover(1050).then(() => {
        if (ended) return;
        // 2) bajo el ala aparece el logo; el ala se retira
        intro.classList.add('show');
        PH.wing.reveal(1150);
        later(() => intro.classList.add('blink'), 1900);
        later(end, 3300);
      });
    }, 150);
  }

  /* =====================================================
     1b · PORTADA — vídeos en cadena: un día en Lloret (Sa Caleta, comida, bares, atardecer y cócteles)
     Se carga solo el vídeo que toca y el siguiente; en el móvil, versiones verticales.
     Sin movimiento (prefers-reduced-motion) o con ahorro de datos: solo la imagen fija.
     ===================================================== */
  (function heroVideos() {
    const box = $('#hero-video');
    if (!box) return;
    const vids = $$('video', box);
    const mobile = window.matchMedia('(max-width: 720px)').matches;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      (navigator.connection && navigator.connection.saveData);
    const pick = (v, d, m) => (mobile && v.dataset[m]) || v.dataset[d];
    vids.forEach((v) => { v.poster = pick(v, 'poster', 'posterM'); v.loop = true; v.muted = true; });
    if (still) return;

    const SCENE = 7600;            // ms por escena (los clips duran 8 s)
    let cur = 0, timer = 0, visible = true;
    const load = (v) => { if (!v.getAttribute('src')) { v.src = pick(v, 'src', 'srcM'); v.load(); } };
    const ready = (v) => new Promise((ok) => {
      if (v.readyState >= 3) return ok();
      v.addEventListener('canplay', ok, { once: true });
      setTimeout(ok, 6000);        // si tarda mucho, se pasa igualmente
    });
    function show(i) {
      const v = vids[i];
      load(v);
      ready(v).then(() => {
        if (!visible) return;
        try { v.currentTime = 0; } catch (e) {}
        v.play().catch(() => {});
        vids.forEach((x, j) => x.classList.toggle('is-on', j === i));
        vids.forEach((x, j) => { if (j !== i) setTimeout(() => { if (!x.classList.contains('is-on')) x.pause(); }, 1500); });
        cur = i;
        const next = (i + 1) % vids.length;
        setTimeout(() => load(vids[next]), 2500);   // el siguiente, ya en camino
        clearTimeout(timer);
        // data-dur: un clip más corto que los 8 s de siempre (p. ej. el spritz, 3,9 s) pasa antes al siguiente
        timer = setTimeout(() => show(next), v.dataset.dur ? v.dataset.dur * 1000 - 400 : SCENE);
      });
    }
    // Solo se reproduce mientras la portada está a la vista y la pestaña activa
    const resume = () => { if (visible && !document.hidden) show(cur); };
    const stop = () => { clearTimeout(timer); vids.forEach((v) => v.pause()); };
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? resume() : stop(); }, { threshold: 0.05 }).observe(box);
    } else show(0);
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : resume()));
  })();

  /* =====================================================
     2 · SERVICIOS (con las cifras clave como iconos: 19 apartamentos, 4 ubicaciones…)
     ===================================================== */
  const PERKS = [
    ['home', 'fact.apts', String(PH.TOTAL_APTS)], ['pin', 'fact.locs', String(PH.LOCATIONS.length)], ['beach', 'fact.beach', '2'], ['clock', 'fact.care', '24/7'],
    ['parking', 'perk.parking'], ['wifi', 'perk.wifi'], ['family', 'perk.family'], ['plane', 'perk.transfer'],
    ['crib', 'perk.crib'], ['towel', 'perk.linen'], ['nosmoke', 'perk.nosmoke'],
  ];
  $('#perks').innerHTML = PERKS.map(([i, k, num], n) =>
    `<li class="rise${num ? ' is-fact' : ''}" style="--d:${n * 0.04}s">${PH.icon(i)}<span>${num ? `<b>${num}</b> ` : ''}${t(k)}</span></li>`).join('');

  /* =====================================================
     3 · EDIFICIOS (cada tarjeta con su mini diseño)
     ===================================================== */
  // Madagascar, la novedad (dic. 2026), va primero y a todo el ancho; debajo, las otras tres
  const order = ['madagascar', 'breeze', 'pareclaret', 'fenals'];
  // Animaciones de las placas, al estilo del sol de Madagascar (petición de la dueña, dic. 2026)
  // Breeze: el mar en movimiento — cinco capas de olas (de la más lejana y clara a la más cercana)
  // que se desplazan a distinto ritmo, alternando la dirección
  const wave = (p, amp, y) => {
    let d = `M0 ${y}Q${p / 4} ${y - amp} ${p / 2} ${y}`;
    for (let x = p / 2; x < 600 + 2 * p; x += p / 2) d += `T${x + p / 2} ${y}`;
    return d + 'V80H0Z';
  };
  const sea = '<svg class="bc-sea" viewBox="0 0 600 80" preserveAspectRatio="xMinYMax slice" aria-hidden="true">' +
    [[140, 4, 14, 14], [110, 5, 26, 11], [170, 6, 38, 9], [120, 5, 50, 7.5], [200, 7, 62, 6]].map(([p, amp, y, s], i) =>
      `<g class="bc-bob" style="animation-delay:${-i * 1.1}s"><path class="bc-wave bc-wave--${i + 1}" style="--p:${p}px;animation-duration:${s}s" d="${wave(p, amp, y)}"/></g>`).join('') +
    '</svg>';
  // Pare Claret: campo de flores en silueta botánica, de un solo tono terracota y translúcido.
  // Solo flores (amapolas, tulipanes, margaritas, campanillas), en dos filas para que se vea poblado;
  // la versión de colores se veía infantil y la dueña lo quiere más serio.
  const HEAD = {
    poppy: '<path d="M-5.5 0C-7-6-4.5-9.5-2-8.5L0-5.5L2-8.5C4.5-9.5 7-6 5.5 0Q0 3.5-5.5 0Z"/>',
    tulip: '<path d="M-4 0C-5-5-4.4-9-3-11.5L-1.2-7.2L0-12L1.2-7.2L3-11.5C4.4-9 5-5 4 0Q0 2.6-4 0Z"/>',
    daisy: [0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<ellipse cy="-4.2" rx="1.25" ry="3.4" fill-opacity=".75" transform="rotate(${a})"/>`).join('') + '<circle r="2"/>',
    bell: '<path d="M-1 0q-1 1-3 1.5C-3.4 4-4.6 7-5.4 8.6L5.4 8.6C4.6 7 3.4 4 4 1.5Q1 1 1 0Z"/>',
  };
  const KINDS = ['poppy', 'daisy', 'tulip', 'poppy', 'bell', 'daisy', 'poppy', 'tulip', 'daisy', 'bell'];
  const bloom = (k, x, far) => {
    const kind = KINDS[(k * 3 + (far ? 5 : 0)) % KINDS.length], h = (far ? 40 : 30) + ((k * 53) % 26), b = (k % 2 ? 1 : -1) * (1 + (k % 3));
    const tilt = ((k * 29) % 21) - 10, leafY = -h * (.3 + ((k * 7) % 3) * .1), side = k % 2 ? 1 : -1;
    const top = kind === 'bell' ? `<path class="bc-st" d="M0 0q${b} ${-h / 2} 0 ${-h}q${side * 2} -4 ${side * 7} -2"/><g transform="translate(${side * 7} ${-h - 2}) rotate(${side * -12})">${HEAD.bell}</g>`
      : `<path class="bc-st" d="M0 0q${b} ${-h / 2} 0 ${-h}"/><g transform="translate(0 ${-h}) rotate(${tilt})">${HEAD[kind]}</g>`;
    const leaf = k % 3 === 1 ? '' : `<path d="M0 ${leafY}q${side * 5} -2 ${side * 10} -9q${side * -7} 0 ${side * -10} 9z" fill-opacity=".7"/>`;
    return `<g transform="translate(${x} 80)${far ? ' scale(.72)' : ''}"${far ? ' class="bc-far"' : ''}><g class="bc-fl" style="animation-delay:${-((k * 0.9) % 6.5).toFixed(2)}s">${top}${leaf}</g></g>`;
  };
  const field = '<svg class="bc-field" viewBox="0 0 600 80" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' +
    Array.from({ length: 36 }, (_, k) => bloom(k, 4 + k * 16.6 + ((k * 31) % 7), true)).join('') +
    Array.from({ length: 42 }, (_, k) => bloom(k + 7, 2 + k * 14.3 + ((k * 37) % 6), false)).join('') + '</svg>';
  const deco = {
    breeze: sea,   // (el sol de la foto se quitó a petición de la dueña)
    pareclaret: '<span class="bc-blob" aria-hidden="true"></span>' + field,
    // Fenals: pinos que se mecen y ráfagas de viento en la esquina
    fenals: '<svg class="bc-pines" viewBox="0 0 260 170" aria-hidden="true">' +
      '<g class="bc-wind">' + [
        ['M6 46c26-10 44 8 70-2s40-10 58 0', 0], ['M30 74c22-8 36 6 58-2', 1.6], ['M0 102c30-10 50 6 76-4', 3.2],
        ['M58 22c20-8 34 5 54-1', .8], ['M0 132c24-8 40 6 62-2', 2.4], ['M84 92c16-6 26 4 40-1', 4],
      ].map(([d, dl]) => `<path d="${d}" style="animation-delay:${-dl}s"/>`).join('') + '</g>' +
      [[66, .42], [234, .55], [104, .62], [192, .8], [150, 1]].map(([x, s], i) =>
        `<g class="bc-pine" transform="translate(${x} 168) scale(${s})"><g class="bc-pine__sway" style="animation-delay:${-i * 1.7}s">` +
        '<rect x="-4" y="-22" width="8" height="22" rx="2"/><path d="M0-150l-26 44h14l-30 42h18l-36 46h120l-36-46h18l-30-42h14z"/></g></g>').join('') +
      '</svg>',
    madagascar: '<span class="bc-rays" aria-hidden="true"></span>',
  };
  $('#bgrid').innerHTML = order.map((id, k) => {
    const b = PH.BUILDINGS[id], apts = PH.aptsOf(id);
    return `
    <a class="bcard bcard--${id}${b.isNew ? ' bcard--feature' : ''} rise" style="--d:${k * 0.08}s" href="${b.page}" data-wing>
      <div class="bcard__media"><img src="${b.cover}" alt="${b.name} · ${b.kind}" loading="lazy">${b.isNew ? `<span class="bcard__new">${t('badge.new')}</span>` : ''}</div>
      <div class="bcard__body">
        <span class="bcard__kind">${b.kind}</span>
        <h3 class="bcard__name">${b.name}</h3>
        <p class="bcard__tag">${b.tagline}</p>
        <ul class="bcard__perks">${b.perks.map((p) => `<li>${p}</li>`).join('')}</ul>
        <div class="bcard__foot">
          ${b.longStay ? `<span class="bcard__ls">${t('u.longStay')}</span>`
            : `<span>${t('u.from')} <b>${PH.eur(PH.minPrice(apts))}</b>${t('u.perNight')}</span>`}
          <span class="bcard__go">${t('card.see')} ${PH.icon('arrow')}</span>
        </div>
      </div>
      ${deco[id]}
    </a>`;
  }).join('');

  /* =====================================================
     4 · ALREDEDORES
     ===================================================== */
  const ORIGINS = [
    { id: 'pareclaret', label: 'Pare Claret', sub: t('origin.centro') },
    { id: 'centro-playa', label: 'Breeze', sub: t('origin.playa') },
    { id: 'fenals', label: 'Fenals', sub: t('origin.piscina') },
    { id: 'madagascar', label: 'Madagascar', sub: t('origin.paseo') },
  ];
  const PHOTOS = {
    all: ['05', t('cap.all')],
    playa: ['17', t('cap.playa')],
    monumento: ['18', t('cap.monumento')],
    restaurante: ['15', t('cap.restaurante')],
    bar: ['14', t('cap.bar')],
    actividad: ['04', t('cap.actividad')],
  };
  // Con «Todo», la foto depende del edificio elegido (petición de la dueña, dic. 2026);
  // con un filtro concreto (playas, restaurantes…) se ve la foto de ese tipo, como antes
  const ORIGIN_PHOTO = {
    pareclaret: ['18', t('cap.monumento')],   // el castillo de Lloret
    'centro-playa': ['05', t('cap.all')],      // la playa de Lloret (Breeze)
    fenals: ['20', t('cap.fenals')],           // la playa de Fenals (Pexels 8723319, licencia libre)
    madagascar: ['21', t('cap.paseo')],        // el paseo marítimo y la arena naranja (Pexels 35890802)
  };
  const around = { origin: 'centro-playa', cat: 'all' };
  const originEl = $('#origin');
  originEl.innerHTML = ORIGINS.map((o) =>
    `<button role="tab" type="button" data-o="${o.id}" aria-selected="${o.id === around.origin}"><b>${o.label}</b><small>${o.sub}</small></button>`).join('');
  $('#cats').innerHTML = [['all', t('cat.all'), 'pin'], ...Object.entries(PH.CATS).map(([k, v]) => [k, v.label, v.icon])]
    .map(([k, l, i]) => `<button type="button" class="cat cat--${k}" data-c="${k}" aria-pressed="${k === 'all'}">${PH.icon(i)}${l}</button>`).join('');

  function originPoint() { return PH.LOCATIONS.find((l) => l.id === around.origin); }
  function renderAround() {
    const o = originPoint();
    const withD = PH.PLACES.map((p) => ({ ...p, w: PH.walk(o, p) }));
    const nearestBeach = withD.filter((p) => p.c === 'playa').sort((a, b) => a.w.m - b.w.m)[0];
    const key = [
      // Breeze y Pare Claret: «playas del centro»; Fenals: la playa de Fenals
      [t('key.beach'), nearestBeach.w.fixed && nearestBeach.w.fixed.center ? t('key.center') : nearestBeach.n, nearestBeach.w],
      [t('key.church'), '', withD.find((p) => p.n.startsWith('Església')).w],
      ['Dona Marinera', '', withD.find((p) => p.n === 'Dona Marinera').w],
      [t('key.bus'), '', withD.find((p) => p.n.startsWith('Estació')).w],
    ];
    $('#around-key').innerHTML = key.map(([title, s, w], i) => `
      <div class="kfig" style="--i:${i}">
        <span class="kfig__min">${w.min}<small> ${t('u.min')}</small></span>
        <span class="kfig__t">${title}</span>
        <span class="kfig__s">${[s, PH.walkDist(w) && t('u.onFoot', { d: PH.walkDist(w) })].filter(Boolean).join(' · ')}</span>
      </div>`).join('');

    const list = withD.filter((p) => around.cat === 'all' || p.c === around.cat).sort((a, b) => a.w.m - b.w.m);
    const maxMin = Math.max(30, ...list.map((p) => p.w.min));
    $('#places').innerHTML = list.map((p, i) => `
      <li class="place place--${p.c}" style="--i:${i}">
        <span class="place__ico">${PH.icon(PH.CATS[p.c].icon)}</span>
        <div class="place__txt"><b>${p.n}</b><span>${p.d}</span></div>
        <div class="place__dist">
          <span class="place__min">${p.w.min} ${t('u.min')}</span>
          <span class="place__bar"><i style="width:${Math.max(6, (p.w.min / maxMin) * 100)}%"></i></span>
          <span class="place__m">${PH.walkDist(p.w)}</span>
        </div>
      </li>`).join('');
    const ph = around.cat === 'all' ? ORIGIN_PHOTO[around.origin] : PHOTOS[around.cat];
    const fig = $('#around-photo');
    const img = fig.querySelector('img');
    if (!img.src.endsWith(`/${ph[0]}.jpg`)) {
      fig.classList.add('is-swap');
      setTimeout(() => {
        img.src = `assets/img/lloret/${ph[0]}.jpg`; img.alt = ph[1]; $('#around-cap').textContent = ph[1];
        img.onload = () => fig.classList.remove('is-swap');
      }, 220);
    }
  }
  originEl.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-o]'); if (!b) return;
    around.origin = b.dataset.o;
    $$('button', originEl).forEach((x) => x.setAttribute('aria-selected', x === b));
    renderAround();
  });
  $('#cats').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-c]'); if (!b) return;
    around.cat = b.dataset.c;
    $$('#cats button').forEach((x) => x.setAttribute('aria-pressed', x === b));
    renderAround();
  });
  renderAround();

  /* =====================================================
     4b · COMER Y BEBER — vídeos verticales, del desayuno a la noche
     Cada vídeo se carga cuando se acerca a la vista y suena (en silencio) solo mientras se ve;
     sin movimiento o con ahorro de datos, solo la imagen fija.
     ===================================================== */
  (function taste() {
    const reel = $('#taste');
    if (!reel) return;
    // sin «tapas en la terraza»: salía gente con la cara a la vista (la dueña no quiere caras, 9-12-2026)
    const CLIPS = [['cruasan', 'taste.cruasan'], ['pasteles', 'taste.pasteles'], ['paella', 'taste.paella'],
      ['churros', 'taste.churros'], ['cocteles', 'taste.cocteles']];
    reel.innerHTML = CLIPS.map(([n, k]) => `
      <li class="taste__item">
        <video muted loop playsinline preload="none" poster="assets/video/sabor-${n}.jpg" data-src="assets/video/sabor-${n}.mp4" aria-hidden="true"></video>
        <span class="taste__cap">${t(k)}</span>
      </li>`).join('');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      (navigator.connection && navigator.connection.saveData);
    if (still || !('IntersectionObserver' in window)) return;
    const vids = $$('video', reel);
    let onScreen = true;
    const play = (v) => { if (!v.getAttribute('src')) v.src = v.dataset.src; v.play().catch(() => {}); };
    // Se van cargando un poco antes de llegar (margen de 300 px), para que ya estén listos al verlos
    const near = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting && !e.target.getAttribute('src')) { e.target.src = e.target.dataset.src; e.target.preload = 'auto'; }
    }), { rootMargin: '300px' });
    const seen = new IntersectionObserver((es) => es.forEach((e) => {
      e.target.classList.toggle('is-seen', e.isIntersecting);
      if (e.isIntersecting && onScreen) play(e.target); else e.target.pause();
    }), { threshold: 0.55 });
    vids.forEach((v) => { near.observe(v); seen.observe(v); });
    document.addEventListener('visibilitychange', () => {
      onScreen = !document.hidden;
      vids.forEach((v) => (onScreen && v.classList.contains('is-seen') ? play(v) : v.pause()));
    });
  })();

  /* =====================================================
     5 · RESERVA Y PAGO (simulación)
     ===================================================== */
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const st = { b: '', guests: 2, apt: null, in: null, out: null, month: new Date(today.getFullYear(), today.getMonth(), 1), step: 1, pm: 'card' };
  const MIN_N = 2;

  // Madagascar no está aquí: es larga estancia (mín. 32 noches) y se reserva solo por WhatsApp
  const BLABEL = { '': t('bk.all'), breeze: 'Breeze', pareclaret: 'Pare Claret', fenals: 'Fenals' };
  const BOOKABLE = PH.APTS.filter(PH.bookable);
  $('#bk-bfilter').innerHTML = Object.entries(BLABEL).map(([k, v]) =>
    `<button type="button" data-b="${k}" aria-pressed="${k === st.b}">${v}</button>`).join('');

  const rangeFree = (apt, a, b) => { for (let d = new Date(a); d < b; d = PH.addDays(d, 1)) if (PH.isBooked(apt, d)) return false; return true; };
  const stayTotal = (apt, a, b) => { let s = 0; for (let d = new Date(a); d < b; d = PH.addDays(d, 1)) s += PH.nightPrice(apt, d); return s; };

  function goStep(n) {
    st.step = n;
    $$('.bk__pane').forEach((p) => p.classList.toggle('is-on', Number(p.dataset.step) === n));
    $$('#bk-steps li').forEach((li, i) => {
      li.classList.toggle('is-on', i + 1 === n);
      li.classList.toggle('is-done', i + 1 < n);
    });
    if (n === 2) renderCal();
    renderSum();
  }
  $$('#bk-steps li').forEach((li, i) => li.addEventListener('click', () => { if (i + 1 < st.step && st.step < 4) goStep(i + 1); }));

  function renderApts() {
    const list = BOOKABLE.filter((a) => !st.b || a.b === st.b);
    $('#bk-apts').innerHTML = list.map((a) => {
      const B = PH.BUILDINGS[a.b];
      const tooSmall = a.cap < st.guests;
      let avail = '';
      if (st.in && st.out) {
        const ok = rangeFree(a, st.in, st.out);
        avail = ok ? `<span class="av av--ok">${t('av.ok')}</span>` : `<span class="av av--no">${t('av.no')}</span>`;
      }
      return `
      <button type="button" class="apt apt--${a.b}${st.apt === a ? ' is-sel' : ''}" data-id="${a.id}" ${tooSmall ? 'disabled' : ''}>
        <img src="${PH.photo(a, 1, true)}" alt="" loading="lazy">
        <span class="apt__b">${B.name}</span>
        <b class="apt__n">${a.name}</b>
        <span class="apt__meta">${PH.aptMeta(a)}</span>
        <span class="apt__p">${t('u.from')} <b>${PH.eur(a.base)}</b>${t('u.perNight')}</span>
        ${tooSmall ? `<span class="av av--no">${t('av.max', { n: a.cap })}</span>` : avail}
      </button>`;
    }).join('');
  }
  $('#bk-apts').addEventListener('click', (e) => {
    const b = e.target.closest('.apt'); if (!b || b.disabled) return;
    st.apt = PH.aptById(b.dataset.id);
    if (st.in && st.out && !rangeFree(st.apt, st.in, st.out)) { st.in = st.out = null; }
    if (st.in) st.month = new Date(st.in.getFullYear(), st.in.getMonth(), 1);
    renderApts();
    goStep(2);
  });
  $('#bk-bfilter').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    st.b = b.dataset.b;
    $$('#bk-bfilter button').forEach((x) => x.setAttribute('aria-pressed', x === b));
    renderApts();
  });
  const MAX_G = Math.max(...BOOKABLE.map((a) => a.cap)); // el piso más grande (Breeze N3) admite 6
  $$('.stepper button').forEach((b) => b.addEventListener('click', () => {
    st.guests = Math.min(MAX_G, Math.max(1, st.guests + Number(b.dataset.g)));
    $('#bk-guests').textContent = st.guests;
    if (st.apt && st.apt.cap < st.guests) st.apt = null;
    renderApts(); renderSum();
  }));

  // Calendario
  // iniciales de los días (lunes primero) en el idioma activo
  const WD = Array.from({ length: 7 }, (_, i) => new Date(2024, 0, 1 + i).toLocaleDateString(PH.locale, { weekday: 'narrow' }));
  function monthHTML(m0) {
    const y = m0.getFullYear(), m = m0.getMonth();
    const first = new Date(y, m, 1), days = new Date(y, m + 1, 0).getDate();
    const pad = (first.getDay() + 6) % 7;
    const a = st.apt;
    // primera noche ocupada tras la llegada (límite para la salida)
    let limit = null;
    if (st.in && !st.out) { for (let d = new Date(st.in); d < PH.addDays(st.in, 60); d = PH.addDays(d, 1)) if (PH.isBooked(a, d)) { limit = d; break; } }
    let cells = WD.map((w) => `<span class="cal__wd">${w}</span>`).join('') + '<span></span>'.repeat(pad);
    for (let i = 1; i <= days; i++) {
      const d = new Date(y, m, i);
      const past = d < today;
      const busy = PH.isBooked(a, d);
      let cls = 'day', dis;
      if (busy) cls += ' is-busy';
      if (st.in && !st.out) {
        // eligiendo salida: se puede salir incluso un día ocupado (no se duerme esa noche)
        if (d <= st.in) dis = past || (busy && +d !== +st.in);
        else {
          dis = !!(limit && d > limit);
          if (!dis) cls += ' is-pick';
          if (!dis && PH.nights(st.in, d) < MIN_N) cls += ' is-short';
        }
      } else {
        dis = past || busy;
      }
      if (st.in && +d === +st.in) cls += ' is-in';
      if (st.out && +d === +st.out) cls += ' is-out';
      if (st.in && st.out && d > st.in && d < st.out) cls += ' is-range';
      const price = !busy && !past ? `<small>${PH.nightPrice(a, d)}</small>` : '';
      cells += `<button type="button" class="${cls}" data-d="${PH.ymd(d)}" ${dis ? 'disabled' : ''} aria-label="${PH.fmtDate(d, { weekday: 'long', day: 'numeric', month: 'long' })}${busy ? ', ' + t('cal.busy') : ''}">${i}${price}</button>`;
    }
    const title = first.toLocaleDateString(PH.locale, { month: 'long', year: 'numeric' });
    return `<div class="cal__m"><h4>${title[0].toUpperCase() + title.slice(1)}</h4><div class="cal__g">${cells}</div></div>`;
  }
  function renderCal() {
    if (!st.apt) return;
    const m2 = new Date(st.month.getFullYear(), st.month.getMonth() + 1, 1);
    $('#cal').innerHTML = monthHTML(st.month) + monthHTML(m2);
    $('#cal-prev').disabled = st.month <= new Date(today.getFullYear(), today.getMonth(), 1);
    const nN = st.in && st.out ? PH.nights(st.in, st.out) : 0;
    $('#cal-hint').textContent = !st.in ? t('cal.pickIn')
      : !st.out ? t('cal.pickOut', { d: PH.fmtDate(st.in), n: MIN_N })
      : `${nN} ${tn('u.nights', nN)} · ${PH.fmtDate(st.in)} → ${PH.fmtDate(st.out)}`;
    $('#to-3').disabled = !(st.in && st.out);
  }
  $('#cal').addEventListener('click', (e) => {
    const b = e.target.closest('.day'); if (!b || b.disabled) return;
    const d = PH.parse(b.dataset.d);
    if (!st.in || st.out || d <= st.in) {
      if (PH.isBooked(st.apt, d)) return;
      st.in = d; st.out = null;
    } else {
      if (PH.nights(st.in, d) < MIN_N) { $('#cal-hint').textContent = t('cal.min', { n: MIN_N }); return; }
      st.out = d;
    }
    renderCal(); renderSum();
  });
  $('#cal-prev').addEventListener('click', () => { st.month = new Date(st.month.getFullYear(), st.month.getMonth() - 1, 1); renderCal(); });
  $('#cal-next').addEventListener('click', () => { st.month = new Date(st.month.getFullYear(), st.month.getMonth() + 1, 1); renderCal(); });
  $$('[data-go]').forEach((b) => b.addEventListener('click', () => goStep(Number(b.dataset.go))));

  // Resumen
  function calc() {
    const a = st.apt, n = PH.nights(st.in, st.out);
    const stay = stayTotal(a, st.in, st.out);
    const tax = Math.round(PH.TOURIST_TAX * Math.min(n, 7) * st.guests * 100) / 100;
    const total = stay + a.clean + tax;
    const now = Math.round(total * PH.DEPOSIT * 100) / 100;   // lo que se paga al reservar
    return { n, stay, tax, total, now, rest: total - now };
  }
  function renderSum() {
    const el = $('#bk-sum');
    if (!st.apt) {
      el.innerHTML = `<div class="sum-empty"><img src="assets/img/logo-original.png" alt=""><p>${t('sum.empty')}</p></div>`;
      return;
    }
    const a = st.apt, B = PH.BUILDINGS[a.b];
    let rows = '';
    if (st.in && st.out) {
      const c = calc();
      rows = `
        <dl class="sum-dates"><div><dt>${t('q.in')}</dt><dd>${PH.fmtDate(st.in, { weekday: 'short', day: 'numeric', month: 'short' })}<small>${t('sum.inFrom', { h: PH.CHECKIN })}</small></dd></div>
        <div><dt>${t('q.out')}</dt><dd>${PH.fmtDate(st.out, { weekday: 'short', day: 'numeric', month: 'short' })}<small>${t('sum.outBy', { h: PH.CHECKOUT })}</small></dd></div>
        <div><dt>${t('q.guests')}</dt><dd>${st.guests}</dd></div></dl>
        <ul class="sum-lines">
          <li><span>${c.n} ${tn('u.nights', c.n)}</span><b>${PH.eur(c.stay)}</b></li>
          <li><span>${t('sum.cleaning')}</span><b>${PH.eur(a.clean)}</b></li>
          <li><span>${t('sum.tax')}</span><b>${PH.eur(c.tax, 2)}</b></li>
          <li class="sum-total"><span>${t('sum.total')}</span><b>${PH.eur(c.total, 2)}</b></li>
          <li class="sum-now"><span>${t('sum.now', { n: PH.DEPOSIT * 100 })}</span><b>${PH.eur(c.now, 2)}</b></li>
          <li><span>${t('sum.rest')}</span><b>${PH.eur(c.rest, 2)}</b></li>
        </ul>
        <p class="sum-note">${t('sum.cancel')}</p>`;
    } else {
      rows = `<p class="sum-note">${t('sum.pickDates', { p: PH.eur(a.base) })}</p>`;
    }
    el.innerHTML = `
      <div class="sum-photo"><img src="${PH.photo(a, 1, true)}" alt=""><span class="sum-b sum-b--${a.b}">${B.name}</span></div>
      <h3>${a.name}</h3>
      <p class="sum-meta">${PH.aptMeta(a, true)}${a.lic ? `<br>${t('spec.lic')}: <span class="sum-lic">${a.lic}</span>` : ''}</p>
      ${rows}`;
  }

  // Pago
  // Tarjeta → función de cobro (Cloudflare) → Stripe Checkout por el importe exacto (modo prueba).
  // Sin PH.PAY_API, o con Bizum, la reserva sigue siendo una simulación.
  const pay = $('#pay');
  const payBtn = $('#pay-btn');
  const payMsg = $('#pay-msg');
  const live = !!PH.PAY_API;
  const btnLabel = () => t(st.pm === 'card' && live ? 'bk.toStripe' : 'bk.payBtn');
  const say = (key) => { payMsg.textContent = key ? t(key) : ''; payMsg.hidden = !key; };
  $('#stripe-test').textContent = t(live ? 'pm.stripeTest' : 'pm.stripeSoon');
  $('[data-i18n="pm.stripeText"]').hidden = !live;   // sin cobro no se va a la página de Stripe: no se anuncia
  payBtn.textContent = btnLabel();
  $('#paym').addEventListener('change', (e) => {
    st.pm = e.target.value;
    $$('.pm-pane').forEach((p) => p.classList.toggle('is-on', p.dataset.pm === st.pm));
    payBtn.textContent = btnLabel();
    say('');
    renderSum();
  });
  // Si el visitante vuelve atrás desde Stripe, el botón tiene que volver a estar activo
  window.addEventListener('pageshow', (e) => { if (e.persisted) { payBtn.disabled = false; payBtn.textContent = btnLabel(); } });

  function showDone(code, email, viaStripe, paidTotal) {
    $('#done-code').textContent = code;
    $('#done-mail').textContent = email;
    $('#done-fine').textContent = t(viaStripe ? 'done.fineStripe' : 'done.fine');
    const paid = $('#done-paid');
    paid.hidden = paidTotal == null;
    if (paidTotal != null) paid.textContent = t('done.paid', { p: PH.eur(paidTotal, 2) });
    goStep(4);
    $('#bk-steps li:last-child').classList.add('is-done');
  }

  pay.addEventListener('submit', (e) => {
    e.preventDefault();
    let ok = true;
    ['name', 'email', 'tel'].forEach((n) => {
      const f = pay[n];
      let valid = f.value.trim().length > 1;
      if (n === 'email') valid = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.value.trim());
      f.closest('.field').classList.toggle('is-bad', !valid);
      if (!valid) ok = false;
    });
    const chk = pay.ok;
    chk.closest('.check').classList.toggle('is-bad', !chk.checked);
    if (!chk.checked) ok = false;
    if (!ok) { pay.querySelector('.is-bad input, .is-bad textarea')?.focus(); return; }

    const code = 'PH-' + Math.random().toString(36).slice(2, 7).toUpperCase();
    const email = pay.email.value.trim();
    payBtn.disabled = true;
    say('');

    if (st.pm === 'card' && live) {
      const inD = PH.ymd(st.in), outD = PH.ymd(st.out);
      // Se guarda la reserva para enseñarla al volver de Stripe (o para reintentar si se cancela)
      try {
        sessionStorage.setItem('ph_pay', JSON.stringify({
          code, email, name: pay.name.value.trim(), tel: pay.tel.value.trim(),
          apt: st.apt.id, in: inD, out: outD, guests: st.guests,
        }));
      } catch (err) {}
      // Referencia que se ve en el pago dentro de Stripe: código_piso_entrada_salida_personas
      const ref = [code, 'apt' + st.apt.id, inD.replace(/-/g, ''), outD.replace(/-/g, ''), 'g' + st.guests].join('_');
      payBtn.textContent = t('bk.redirecting');
      fetch(PH.PAY_API.replace(/\/$/, '') + '/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ apt: st.apt.id, in: inD, out: outD, guests: st.guests, email, lang: PH.lang, ref }),
      })
        .then((r) => r.json().then((d) => (r.ok && d.url ? d : Promise.reject(d))))
        .then((d) => { location.href = d.url; })
        .catch(() => {
          payBtn.disabled = false; payBtn.textContent = btnLabel();
          say('pay.error');
        });
      return;
    }

    payBtn.textContent = t('bk.processing');
    setTimeout(() => {
      payBtn.disabled = false; payBtn.textContent = btnLabel();
      showDone(code, email, false);
    }, 1100);
  });
  $('#bk-reset').addEventListener('click', () => {
    pay.reset(); st.apt = null; st.in = st.out = null; st.pm = 'card';
    $$('.pm-pane').forEach((p) => p.classList.toggle('is-on', p.dataset.pm === 'card'));
    payBtn.textContent = btnLabel(); say('');
    renderApts(); goStep(1);
  });

  // Buscador rápido (arriba)
  // En el móvil el WhatsApp flotante taparía su botón: se aparta mientras el buscador está a la vista (CSS: body.quick-on)
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => document.body.classList.toggle('quick-on', e.isIntersecting), { threshold: 0.25 }).observe($('#quick'));
  }
  const qin = $('#q-in'), qout = $('#q-out');
  qin.min = PH.ymd(today);
  qin.value = PH.ymd(PH.addDays(today, 14));
  qout.value = PH.ymd(PH.addDays(today, 18));
  qin.addEventListener('change', () => {
    qout.min = PH.ymd(PH.addDays(PH.parse(qin.value), MIN_N));
    if (!qout.value || qout.value <= qin.value) qout.value = PH.ymd(PH.addDays(PH.parse(qin.value), 3));
  });
  $('#quick').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!qin.value || !qout.value || qout.value <= qin.value) { qout.focus(); return; }
    st.b = $('#q-b').value; st.guests = Number($('#q-g').value);
    st.in = PH.parse(qin.value); st.out = PH.parse(qout.value);
    if (PH.nights(st.in, st.out) < MIN_N) st.out = PH.addDays(st.in, MIN_N);
    st.month = new Date(st.in.getFullYear(), st.in.getMonth(), 1);
    st.apt = null;
    $('#bk-guests').textContent = st.guests;
    $$('#bk-bfilter button').forEach((x) => x.setAttribute('aria-pressed', x.dataset.b === st.b));
    renderApts(); goStep(1);
    document.getElementById('reserva').scrollIntoView({ behavior: 'smooth' });
  });

  // ¿Venimos de una subpágina con un piso elegido? (?apt=19#reserva)
  // ¿O volvemos de Stripe? (?pago=ok&sesion=cs_… si se pagó, ?pago=cancelado si se canceló)
  const qp = new URLSearchParams(location.search);
  renderApts();
  const pago = qp.get('pago');
  let back = null;
  if (pago) {
    try { back = JSON.parse(sessionStorage.getItem('ph_pay')); } catch (err) {}
    history.replaceState(null, '', location.pathname + '#reserva');
    requestAnimationFrame(() => document.getElementById('reserva').scrollIntoView());
  }
  const restore = () => {
    if (!back || !PH.bookable(PH.aptById(back.apt))) return false;
    st.apt = PH.aptById(back.apt);
    st.in = PH.parse(back.in); st.out = PH.parse(back.out); st.guests = back.guests;
    st.month = new Date(st.in.getFullYear(), st.in.getMonth(), 1);
    $('#bk-guests').textContent = st.guests;
    renderApts();
    return true;
  };
  if (pago === 'ok' && live) {
    // Solo se da por pagada si Stripe lo confirma
    restore(); goStep(st.apt ? 3 : 1);
    payBtn.disabled = true; payBtn.textContent = t('bk.processing');
    fetch(PH.PAY_API.replace(/\/$/, '') + '/estado?sesion=' + encodeURIComponent(qp.get('sesion') || ''))
      .then((r) => r.json().then((d) => (r.ok ? d : Promise.reject(d))))
      .then((d) => {
        payBtn.disabled = false; payBtn.textContent = btnLabel();
        if (!d.paid) { say('pay.notPaid'); return; }
        try { sessionStorage.removeItem('ph_pay'); } catch (err) {}
        showDone(back ? back.code : '—', d.email || (back && back.email) || '', true, d.total);
      })
      .catch(() => { payBtn.disabled = false; payBtn.textContent = btnLabel(); say('pay.checkError'); });
  } else if (pago === 'cancelado' && restore()) {
    // Vuelve al paso de pago con los datos ya puestos
    goStep(3);
    pay.email.value = back.email || ''; pay.name.value = back.name || ''; pay.tel.value = back.tel || '';
    say('pay.cancelled');
  } else if (PH.bookable(PH.aptById(qp.get('apt')))) {
    st.apt = PH.aptById(qp.get('apt'));
    st.guests = Math.min(st.guests, st.apt.cap);
    $('#bk-guests').textContent = st.guests;
    renderApts(); goStep(2);
  } else goStep(1);

  /* =====================================================
     6 · RESEÑAS DE GOOGLE
     Las 10 más recientes de 4 o 5 estrellas de las fichas de Google. Una tarea diaria de GitHub
     (.github/workflows/resenas.yml) las guarda en PH.REVIEWS_URL; aquí solo se leen y se pintan.
     ===================================================== */
  const track = $('#rev-track');
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const googleLinks = () => Object.entries(PH.GOOGLE)
    .map(([b, url]) => `<a href="${url}" target="_blank" rel="noopener">${PH.BUILDINGS[b].name}</a>`).join(' · ');
  const revDate = (iso) => { const d = new Date(iso); return isNaN(d) ? '' : d.toLocaleDateString(PH.locale, { month: 'long', year: 'numeric' }); };
  function renderReviews(list) {
    $('#rev-fine').innerHTML = `${esc(t(list.length ? 'rev.fine' : 'rev.empty'))} ${googleLinks()}`;
    $('.rev-ctrl').hidden = !list.length;
    track.hidden = !list.length;
    track.innerHTML = list.map((r, i) => {
      const s = Math.round(r.rating);
      const link = /^https:\/\/www\.google\.com\//.test(r.link || '') ? r.link : PH.GOOGLE[r.b];
      return `
      <article class="rev rev--${r.b}" style="--i:${i}">
        <div class="rev__top">
          <div class="rev__stars" aria-label="${t('rev.of5', { n: s })}">${Array.from({ length: 5 }, (_, k) => `<span class="${k < s ? 'on' : ''}">${PH.icon('star')}</span>`).join('')}</div>
          <a class="rev__g" href="${esc(link)}" target="_blank" rel="noopener">${t('rev.google')}</a>
        </div>
        <p class="rev__t">“${esc(r.text)}”</p>
        <button type="button" class="rev__more" hidden>${t('rev.more')}</button>
        <footer>
          <span class="rev__av">${esc([...(r.name || 'G')][0].toUpperCase())}</span>
          <span><b>${esc(r.name)}</b><small>${[revDate(r.date), PH.BUILDINGS[r.b].name].filter(Boolean).join(' · ')}</small></span>
        </footer>
      </article>`;
    }).join('');
    // «Leer más» solo en las reseñas largas, que salen recortadas
    requestAnimationFrame(() => $$('.rev', track).forEach((el) => {
      const p = $('.rev__t', el);
      $('.rev__more', el).hidden = p.scrollHeight <= p.clientHeight + 2;
    }));
  }
  PH.renderReviews = renderReviews;
  track.addEventListener('click', (e) => {
    const b = e.target.closest('.rev__more'); if (!b) return;
    const open = b.closest('.rev').classList.toggle('is-open');
    b.textContent = t(open ? 'rev.less' : 'rev.more');
  });
  renderReviews([]);
  fetch(PH.REVIEWS_URL, { cache: 'no-cache' })
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((d) => renderReviews((d.reviews || [])
      .filter((r) => r.rating >= 4 && r.text && PH.BUILDINGS[r.b])
      .sort((a, b) => String(b.date).localeCompare(String(a.date)))
      .slice(0, 10)))
    .catch(() => {});
  const step = () => (track.querySelector('.rev')?.offsetWidth || 300) + 20;
  $('#rev-prev').addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  $('#rev-next').addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));

  /* =====================================================
     7 · CÓMO LLEGAR — mapa con las 4 ubicaciones
     ===================================================== */
  $('#locs').innerHTML = PH.LOCATIONS.map((l, i) => `
    <article class="loc rise" style="--d:${i * 0.08}s" data-loc="${l.id}" tabindex="0">
      <span class="loc__n">${i + 1}</span>
      <div>
        <h3>${l.title}</h3>
        <p>${PH.icon('pin')} ${l.address}</p>
        <div class="loc__links">
          ${l.buildings.map((b) => `<a href="${PH.BUILDINGS[b].page}" data-wing>${PH.BUILDINGS[b].name}</a>`).join('')}
          <a href="${PH.BUILDINGS[l.buildings[0]].route}" target="_blank" rel="noopener">${t('loc.route')} ${PH.icon('arrow')}</a>
        </div>
      </div>
    </article>`).join('');
  PH.observeRise($('#locs'));

  if (window.L) {
    const map = L.map('map', { scrollWheelZoom: false, zoomControl: true }).setView([41.699, 2.843], 15);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19, className: 'ph-tiles',
    }).addTo(map);
    const markers = {};
    PH.LOCATIONS.forEach((l, i) => {
      const icon = L.divIcon({
        className: 'pin', iconSize: [54, 64], iconAnchor: [27, 62], popupAnchor: [0, -58],
        html: `<span class="pin__in"><img src="assets/img/logo-original.png" alt=""></span><b>${i + 1}</b>`,
      });
      markers[l.id] = L.marker([l.lat, l.lng], { icon, title: l.title }).addTo(map)
        .bindPopup(`<b>${l.title}</b><br>${l.address}`);
    });
    // algunas referencias
    ['Església de Sant Romà', 'Dona Marinera', 'Platja de Fenals', 'Platja de Lloret'].forEach((n) => {
      const p = PH.PLACES.find((x) => x.n === n);
      L.circleMarker([p.lat, p.lng], { radius: 6, color: '#fff', weight: 2, fillColor: '#16191d', fillOpacity: 1 })
        .addTo(map).bindTooltip(p.n, { direction: 'top', offset: [0, -6] });
    });
    map.fitBounds(L.latLngBounds(PH.LOCATIONS.map((l) => [l.lat, l.lng])).pad(0.25));
    $$('.loc').forEach((c) => {
      const go = () => { const l = PH.LOCATIONS.find((x) => x.id === c.dataset.loc); map.flyTo([l.lat, l.lng], 17, { duration: 0.8 }); markers[l.id].openPopup(); $$('.loc').forEach((x) => x.classList.toggle('is-on', x === c)); };
      c.addEventListener('click', (e) => { if (!e.target.closest('a')) go(); });
      c.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
    });
  }

  // Nav activa según sección
  const navLinks = $$('.nav a');
  const secs = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const so = new IntersectionObserver((en) => {
    en.forEach((x) => {
      if (x.isIntersecting) navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + x.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  secs.forEach((s) => so.observe(s));

  PH.observeRise();
})();
