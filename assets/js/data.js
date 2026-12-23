/* =========================================================
   Parrot's House — datos compartidos (edificios, pisos, lugares)
   Edita aquí precios, capacidades, direcciones y lugares.
   ========================================================= */
window.PH = window.PH || {};

PH.CONTACT = {
  phone: '+34 628 254 672',
  phoneRaw: '34628254672',
  email: 'reservation@parrotshouse.es',
};

/* Certificado de registro de la marca: se abre al pulsar cualquier ® junto al nombre.
   Solo los dos títulos españoles de la OEPM (páginas 4-7 del PDF de parrotshouse.eu, sin el certificado ruso:
   petición de la dueña, 9-12-2026) */
PH.TRADEMARK_URL = 'assets/docs/registro-marca.pdf';

/* Páginas legales. Lo que está en null se ve en la web como «pendiente»: rellénalo cuando lo dé la dueña.
   rest y late van por idioma: { es: '…', en: '…', fr: '…', de: '…', nl: '…', ru: '…', uk: '…', it: '…', pt: '…' }.
   Con todo completo y la web abierta a reservas reales, pon draft en false para quitar el aviso de arriba. */
PH.LEGAL = {
  draft: true,
  updated: '2026-12-22',
  company: null,    // nombre exacto de la S.L.
  nif: null,        // B…
  address: null,    // domicilio social
  registry: null,   // Registro Mercantil: provincia, tomo, folio y hoja
  rest: null,       // cuándo se paga el 70 % restante
  late: null,       // qué pasa si se cancela con menos de 7 días
};

/* «Cómo llegar»: ruta de Google Maps hasta la ficha exacta de cada casa. La dueña pasó sus enlaces (dic. 2026)
   porque con las coordenadas la ruta no llegaba bien: destination es el texto de su enlace y destination_place_id,
   la ficha de Google (Fenals no tiene ficha propia: su enlace es solo la dirección). */
PH.gRoute = (q, placeId) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}${placeId ? `&destination_place_id=${placeId}` : ''}`;

/* Edificios. mapGroup agrupa los que comparten ubicación en el mapa. maps = enlace que pasó la dueña. */
PH.BUILDINGS = {
  breeze: {
    id: 'breeze', name: 'Breeze', kind: 'Aparthotel de playa',
    page: 'breeze.html', theme: 'breeze',
    tagline: 'El descanso perfecto: alojamiento cómodo y el mar a la puerta del hotel.',
    address: 'Carrer Emili Martínez, 8 · Lloret de Mar',
    lat: 41.69932, lng: 2.84826, mapGroup: 'centro-playa',
    perks: ['A 1 minuto (50 m) de las playas del centro de Lloret', 'Parking gratis'],
    cover: 'assets/img/apt/19/01.jpg',
    maps: 'https://maps.app.goo.gl/3JYGaDw45qrgPdaF6',
    route: PH.gRoute("Breeze Aparthotel, Carrer d'Emili Martinez Passapera, 8, 17310 Lloret de Mar, Girona", 'ChIJoVFxmDAXuxIRQE0qfBoIOWU'),
  },
  pareclaret: {
    id: 'pareclaret', name: 'Pare Claret', kind: 'Apartamentos en el centro',
    page: 'pare-claret.html', theme: 'pareclaret',
    tagline: 'Un rincón tranquilo en pleno centro.',
    address: 'Carrer Pare Claret, 16 · Lloret de Mar',
    lat: 41.70285, lng: 2.8564, mapGroup: 'pareclaret',
    perks: ['A 2 minutos de la playa', 'Parking subterráneo', 'Ascensor', 'Terrazas', 'Centro de Lloret', 'Wifi gratis'],
    cover: 'assets/img/apt/2/01.jpg',
    maps: 'https://maps.app.goo.gl/6kUarb3XAgaz6fF19',
    route: PH.gRoute('Parrot’s House, Carrer Pare Claret, 16, 17310 Lloret de Mar, Girona', 'ChIJ63_BIagXuxIRCkuRTZAvf1Q'),
  },
  fenals: {
    id: 'fenals', name: 'Fenals', kind: 'Apartamentos con piscina',
    page: 'fenals.html', theme: 'fenals',
    tagline: 'La combinación de privacidad, tranquilidad y cercanía al mar.',
    address: 'Av. Passapera, 1 · Fenals, Lloret de Mar',
    lat: 41.695985, lng: 2.829109, mapGroup: 'fenals',
    perks: ['Piscina', 'Parking subterráneo', 'Ascensor', 'Zona tranquila', 'Ideal familias'],
    cover: 'assets/img/apt/15/01.jpg',
    maps: 'https://maps.app.goo.gl/YGCmZNdWjqw9GcPu9',
    route: PH.gRoute('Av. Passapera, 1, 17310 Lloret de Mar, Girona'),
  },
  // Novedad (dic. 2026). Fotos de la dueña desde el 8-12-2026 (antes, la ilustración assets/img/madagascar.svg).
  // longStay: alquiler de larga estancia (mínimo minNights noches), sin precios ni reserva en la web:
  // se reserva solo por WhatsApp (petición de la dueña, dic. 2026)
  madagascar: {
    id: 'madagascar', name: 'Madagascar', kind: 'Apartamentos junto al paseo', isNew: true, longStay: true, minNights: 32,
    page: 'madagascar.html', theme: 'madagascar',
    tagline: 'Apartamentos llenos de luz natural a solo unos pasos de las olas turquesa de la playa de Lloret.',
    address: 'Carrer dels Pescadors, 5 · Lloret de Mar',
    lat: 41.69978, lng: 2.84984, mapGroup: 'madagascar',
    perks: ['A 70 m de la playa de Lloret', 'Wifi gratis', 'Se admiten mascotas', 'Ambiente privado'],
    cover: 'assets/img/apt/24/01.jpg',
    maps: 'https://maps.app.goo.gl/2DtQazaGmJ64gbJn9',
    route: PH.gRoute('Apartamentos “Madagascar” de Parrot’s House, Carrer dels Pescadors, 5, 17310 Lloret de Mar, Girona', 'ChIJzQKwdJAXuxIRVYJJLahpJPs'),
  },
};

/* Ubicaciones del mapa (4 puntos: una por edificio) */
PH.LOCATIONS = [
  { id: 'pareclaret', title: "Parrot's House Pare Claret", buildings: ['pareclaret'], lat: 41.70285, lng: 2.8564, address: 'Carrer Pare Claret, 16, 17310 Lloret de Mar' },
  { id: 'centro-playa', title: "Aparthotel Breeze by Parrot's House", buildings: ['breeze'], lat: 41.69932, lng: 2.84826, address: 'Carrer Emili Martínez, 8, 17310 Lloret de Mar' },
  { id: 'fenals', title: "Parrot's House Fenals", buildings: ['fenals'], lat: 41.695985, lng: 2.829109, address: 'Av. Passapera, 1, 17310 Lloret de Mar' },
  { id: 'madagascar', title: "Parrot's House Madagascar", buildings: ['madagascar'], lat: 41.69978, lng: 2.84984, address: 'Carrer dels Pescadors, 5, 17310 Lloret de Mar' },
];

/* Pisos. base = precio/noche en temporada baja (simulación). clean = limpieza por estancia (la dueña, 22-12-2026).
   lic = licencia turística (la dueña, 22-12-2026). Lotus y Look Down comparten número, igual que
   Poppy Field y Magnolia, que ya no está (confirmado por la dueña). Falta el de Blue Lagoon: no lo ha dado. */
PH.APTS = [
  // Breeze (4 pisos, N1–N4). Según la dueña: todos hasta 4 huéspedes; el de 2 habitaciones (N3), hasta 6
  { id: 18, b: 'breeze', name: 'Apartamento N1', code: 'N1', m2: 39, beds: 1, cap: 4, base: 50, clean: 75, lic: 'ATG-000190-74',
    note: 'Rayas arena y azul marino, sofá de terciopelo y cocina abierta con frente de azulejo azul.', photos: 9 },
  { id: 17, b: 'breeze', name: 'Apartamento N2', code: 'N2', m2: 43, beds: 1, cap: 4, base: 50, clean: 75, lic: 'ATG-000190-74',
    note: 'Papel pintado de azulejo azul, cocina negra mate y salón luminoso con balcón a la calle.', photos: 10 },
  { id: 19, b: 'breeze', name: 'Apartamento N3', code: 'N3', m2: 59, beds: 2, cap: 6, base: 70, clean: 95, lic: 'ATG-000190-74',
    note: 'Dos dormitorios con cabeceros de ratán, salón con sofá azul y suelo hidráulico geométrico.', photos: 10 },
  { id: 16, b: 'breeze', name: 'Apartamento N4', code: 'N4', m2: 43, beds: 1, cap: 4, base: 50, clean: 75, lic: 'ATG-000190-74',
    note: 'Mesa redonda, sofá azul y baño de azulejo metro con detalles marineros.', photos: 9 },
  // Pare Claret (9 pisos; Magnolia ya no está). Según la dueña: desde 40 €/noche; todos hasta 4 huéspedes,
  // White Orchid hasta 6 y Beige Rose hasta 5
  { id: 3, b: 'pareclaret', name: 'White Orchid', m2: 75, beds: 2, cap: 6, base: 40, clean: 90, lic: 'HUTG-003388',
    note: 'El más amplio: dos dormitorios, salón con sofá cama y terraza con toldo.', photos: 10 },
  { id: 4, b: 'pareclaret', name: 'Beige Rose', m2: 63, beds: 1, cap: 5, base: 40, clean: 70, lic: 'HUTG-003374',
    note: 'Gran terraza naranja con sofá de exterior y dormitorio de madera maciza.', photos: 10 },
  { id: 7, b: 'pareclaret', name: 'Sunflower', m2: 57, beds: 1, cap: 4, base: 40, clean: 70, lic: 'HUTG-003372',
    note: 'Cálido y luminoso, con sofá cama para una tercera persona.', photos: 10 },
  { id: 8, b: 'pareclaret', name: 'Red Wine', m2: 57, beds: 1, cap: 4, base: 40, clean: 70, lic: 'HUTG-003364',
    note: 'Tonos vino y madera, terraza y sofá cama para una tercera persona.', photos: 10 },
  { id: 2, b: 'pareclaret', name: 'Look Down', m2: 55, beds: 1, cap: 4, base: 40, clean: 70, lic: 'HUTG-003379',
    note: 'Terraza alta con vistas sobre los tejados de Lloret.', photos: 10 },
  { id: 5, b: 'pareclaret', name: 'Poppy Field', m2: 55, beds: 1, cap: 4, base: 40, clean: 70, lic: 'HUTG-003376',
    note: 'Inspirado en un campo de amapolas; sofá cama y terraza.', photos: 10 },
  { id: 6, b: 'pareclaret', name: 'Blue Lagoon', m2: 55, beds: 1, cap: 4, base: 40, clean: 70,
    note: 'Turquesas suaves, mesa de cristal y balcón corrido.', photos: 10 },
  { id: 10, b: 'pareclaret', name: 'Lotus', m2: 55, beds: 1, cap: 4, base: 40, clean: 70, lic: 'HUTG-003379',
    note: 'Sereno y cuidado, con cocina abierta y terraza.', photos: 10 },
  { id: 9, b: 'pareclaret', name: 'Sun Day', m2: 51, beds: 1, cap: 4, base: 40, clean: 70, lic: 'HUTG-003362',
    note: 'Sillas de colores, sofá rojo y terraza con mesa de mimbre.', photos: 10 },
  // Fenals (desde 50 €/noche; los dos hasta 4 huéspedes)
  { id: 11, b: 'fenals', name: 'LUX 1', m2: 51, beds: 1, cap: 4, base: 50, clean: 75, lic: 'HUTG-004298',
    note: 'Salón gris con chaise longue, cocina abierta y terraza con vistas a los pinos.', photos: 10 },
  { id: 15, b: 'fenals', name: 'LUX 2', m2: 51, beds: 1, cap: 4, base: 50, clean: 75, lic: 'HUTG-004298',
    note: 'Sofá rojo, comedor nórdico y gran balcón sobre el jardín y la piscina.', photos: 10 },
  // Madagascar (Carrer dels Pescadors, 5), según la dueña (dic. 2026): 5 pisos.
  // beds: 0 = estudio. amen = lo que tiene cada piso (claves de AMENITY en building.js).
  // Sin precio (base): es larga estancia y se reserva por WhatsApp, no con el widget de reserva.
  // Los dos estudios comparten las mismas fotos (photoDir); la principal es «студия общий» de la dueña.
  { id: 20, b: 'madagascar', name: 'Estudio 1', nameKey: 'apt.studio', no: 1, m2: 20, beds: 0, cap: 2, photos: 12, photoDir: 'mg-estudio',
    amen: ['wifi', 'kitchenB', 'linen', 'nosmoke', 'couples', 'kidbeds'] },
  { id: 21, b: 'madagascar', name: 'Estudio 2', nameKey: 'apt.studio', no: 2, m2: 28, beds: 0, cap: 3, photos: 12, photoDir: 'mg-estudio',
    amen: ['wifi', 'kitchenB', 'linen', 'nosmoke', 'kidbeds'] },
  // Dos pisos de 2 habitaciones iguales (misma información), cada uno con sus fotos
  { id: 22, b: 'madagascar', name: 'Apartamento 1 · 2 habitaciones', nameKey: 'apt.twobed', no: 1, m2: 44, beds: 2, cap: 6, photos: 14,
    amen: ['wifi', 'kitchen', 'tv', 'linen', 'kids', 'nosmoke'] },
  { id: 24, b: 'madagascar', name: 'Apartamento 2 · 2 habitaciones', nameKey: 'apt.twobed', no: 2, m2: 44, beds: 2, cap: 6, photos: 12,
    amen: ['wifi', 'kitchen', 'tv', 'linen', 'kids', 'nosmoke'] },
  // Ático con terraza (corrección del 8-12-2026: no es un piso de 2 habitaciones): 47 m², 1 habitación, hasta 4.
  // Sin «ideal para familias» ni camas infantiles (la dueña, 9-12-2026)
  { id: 23, b: 'madagascar', name: 'Ático con terraza', nameKey: 'apt.attic', m2: 47, beds: 1, cap: 4, photos: 10,
    amen: ['solarium', 'wifi', 'kitchen', 'tv', 'linen', 'nosmoke'] },
];

/* Total de apartamentos que se anuncia en la portada (20 entre los cuatro edificios, como dice la dueña) */
PH.TOTAL_APTS = PH.APTS.length;

PH.aptById = (id) => PH.APTS.find((a) => a.id === Number(id));
PH.aptsOf = (b) => PH.APTS.filter((a) => a.b === b);
// Se pueden reservar y pagar en la web (Madagascar no: larga estancia, solo por WhatsApp)
PH.bookable = (a) => !!a && !PH.BUILDINGS[a.b].longStay;
// Enlace de WhatsApp con el mensaje ya escrito
PH.waLink = (text) => `https://api.whatsapp.com/send?phone=${PH.CONTACT.phoneRaw}${text ? '&text=' + encodeURIComponent(text) : ''}`;
// Fotos de cada piso (photoDir: carpeta compartida, p. ej. los dos estudios de Madagascar); sin fotos, la portada del edificio
PH.photo = (a, n, small) => (a.photos
  ? `assets/img/apt/${a.photoDir || a.id}/${String(n).padStart(2, '0')}${small ? '-s' : ''}.jpg`
  : PH.BUILDINGS[a.b].cover);

/* ---------- Precios y disponibilidad simulados ---------- */
PH.season = (d) => {
  const m = d.getMonth() + 1, day = d.getDate();
  if ((m === 12 && day >= 24) || (m === 1 && day <= 6)) return { k: 'Fiestas', f: 2.2 };
  if (m === 7 || m === 8) return { k: 'Alta', f: 2.4 };
  if (m === 6 || m === 9) return { k: 'Media-alta', f: 1.8 };
  if (m === 4 || m === 5 || m === 10) return { k: 'Media', f: 1.4 };
  return { k: 'Baja', f: 1 };
};
PH.nightPrice = (apt, d) => Math.round((apt.base * PH.season(d).f) / 5) * 5;
// Limpieza: importe por estancia de cada piso, en PH.APTS (clean). Normas de la dueña del 22-12-2026:
PH.DEPOSIT = 0.3;        // parte del total que se paga al reservar (mínimo 30 %)
PH.CHECKIN = '15:00';    // entrada desde
PH.CHECKOUT = '11:00';   // salida hasta
PH.TOURIST_TAX = 1.1; // € por adulto y noche (orientativo)

/* Pago con tarjeta: dirección de la función de cobro en Cloudflare (cloudflare/pagos/worker.js).
   La función recalcula el precio y abre Stripe Checkout por el importe exacto (modo prueba).
   Vacío = la opción "Tarjeta" funciona como simulación, sin cobrar. Vacío desde el 22-12-2026 (se cierra la cuenta de Stripe
   de prueba); el cobro real irá por Beds24. La función era https://parrots-house-pagos.parrotshouse.workers.dev
   (cobra el total y la limpieza antigua de 40 €: no volver a activarla sin cambiarla).
   ⚠️ Si cambian los precios de aquí arriba, hay que cambiarlos también en la función. */
PH.PAY_API = '';

/* Reseñas de Google. Las trae cada día .github/workflows/resenas.yml (tools/resenas/actualizar.mjs) y las guarda
   en la rama «resenas» del repositorio, para no mezclarse con los cambios de la web. Solo 4–5 estrellas, las 10 más recientes. */
PH.REVIEWS_URL = 'https://raw.githubusercontent.com/tomaevmiron/parrot-s-house/resenas/resenas.json';
// fichas de Google con reseñas propias (Fenals solo aparece como alojamiento de Google Hoteles, sin reseñas de Google)
PH.GOOGLE = {
  breeze: 'https://www.google.com/maps/place/?q=place_id:ChIJoVFxmDAXuxIRQE0qfBoIOWU',
  pareclaret: 'https://www.google.com/maps/place/?q=place_id:ChIJ63_BIagXuxIRCkuRTZAvf1Q',
  madagascar: 'https://www.google.com/maps/place/?q=place_id:ChIJzQKwdJAXuxIRVYJJLahpJPs',
};

/* Ocupación pseudoaleatoria y estable por piso y fecha */
PH.isBooked = (apt, d) => {
  const key = apt.id * 7919 + Math.floor(d.getTime() / 864e5);
  let x = Math.sin(key * 12.9898) * 43758.5453;
  x = x - Math.floor(x);
  // bloques de ocupación: usa también el día vecino para que parezcan estancias
  let y = Math.sin((key - 1) * 12.9898) * 43758.5453; y = y - Math.floor(y);
  return x < 0.16 || (x < 0.3 && y < 0.3);
};

/* ---------- Lugares de interés ----------
   Coordenadas revisadas con OpenStreetMap (dic. 2026), salvo Casa Marlès, Trattoria da Paolo, Velamar, Planiol,
   L'Arrosseria y el camí de ronda, que no aparecían allí. */
PH.PLACES = [
  // Playas
  { n: 'Platja de Lloret', c: 'playa', lat: 41.69826, lng: 2.84824, d: 'La playa central: arena gruesa, paseo marítimo y chiringuitos.' },
  { n: 'Sa Caleta', c: 'playa', lat: 41.69978, lng: 2.85905, d: 'Pequeña cala junto al castillo, con las barcas de los pescadores.' },
  { n: 'Cala Banys', c: 'playa', lat: 41.69646, lng: 2.84353, d: 'Rocas, agua transparente y buen snorkel a la salida del camino de ronda.' },
  { n: 'Platja de Fenals', c: 'playa', lat: 41.69337, lng: 2.83102, d: 'Playa amplia y tranquila, perfecta con niños.' },
  { n: 'Platja de Santa Cristina', c: 'playa', lat: 41.68805, lng: 2.81796, d: 'Arena dorada rodeada de pinos, junto a la ermita.' },
  // Monumentos
  { n: 'Església de Sant Romà', c: 'monumento', lat: 41.69969, lng: 2.84753, d: 'Iglesia gótica (1522) con cúpulas modernistas de cerámica.' },
  { n: 'Dona Marinera', c: 'monumento', lat: 41.69519, lng: 2.84487, d: 'La estatua de bronce que mira al mar desde el mirador.' },
  { n: "Castell d'en Plaja", c: 'monumento', lat: 41.69936, lng: 2.85959, d: 'El castillo neomedieval que corona el extremo de la playa.' },
  { n: 'Museu del Mar', c: 'monumento', lat: 41.69963, lng: 2.85071, d: 'La historia marinera de Lloret en una casa indiana del paseo.' },
  { n: 'Jardins de Santa Clotilde', c: 'monumento', lat: 41.69129, lng: 2.82588, d: 'Jardines novecentistas en terrazas sobre el acantilado.' },
  { n: 'Ermita de Santa Cristina', c: 'monumento', lat: 41.68785, lng: 2.81629, d: 'Santuario del s. XVIII y escenario de la procesión marítima de julio.' },
  // Restaurantes
  { n: 'Casa Marlès 1585', c: 'restaurante', lat: 41.6999, lng: 2.8458, d: 'Tapas, pasta y pizza en una plaza animada del centro.' },
  { n: 'Trattoria da Paolo', c: 'restaurante', lat: 41.6980, lng: 2.8448, d: 'Cocina italiana frente al mar con más de 20 años de historia.' },
  { n: 'Velamar', c: 'restaurante', lat: 41.6962, lng: 2.8522, d: 'Mediterráneo con vistas, al lado del Castell d’en Plaja.' },
  { n: 'Planiol', c: 'restaurante', lat: 41.6942, lng: 2.8322, d: 'Paellas y arroces en Fenals.' },
  { n: "L'Arrosseria de Fenals", c: 'restaurante', lat: 41.6940, lng: 2.8302, d: 'Arroces y pescado a pocos pasos de la arena.' },
  { n: 'Xaloc', c: 'restaurante', lat: 41.69546, lng: 2.83543, d: 'Cocina mediterránea en la zona de Fenals.' },
  // Bares y ocio
  { n: 'La Terrassa del Bella', c: 'bar', lat: 41.69857, lng: 2.84628, d: 'Terraza para tapear en el centro.' },
  { n: 'La Brava Street Food', c: 'bar', lat: 41.69931, lng: 2.84682, d: 'Hamburguesas y street food en pleno centro.' },
  { n: 'Punta Garbí', c: 'bar', lat: 41.69198, lng: 2.82914, d: 'Chiringuito sobre la arena de Fenals.' },
  { n: 'Casino Lloret de Mar', c: 'bar', lat: 41.70458, lng: 2.85019, d: 'Juego, cenas y espectáculos al final del paseo.' },
  // Actividades
  { n: 'Camí de Ronda Lloret–Fenals', c: 'actividad', lat: 41.6955, lng: 2.8395, d: 'Sendero costero entre calas, ideal al atardecer.' },
  { n: 'Water World', c: 'actividad', lat: 41.70737, lng: 2.82762, d: 'Parque acuático con toboganes para toda la familia.' },
  { n: "Estació d'autobusos", c: 'actividad', lat: 41.70106, lng: 2.84240, d: 'Buses a Barcelona, Girona y aeropuertos.' },
];

PH.CATS = {
  playa: { label: 'Playas', icon: 'wave' },
  monumento: { label: 'Monumentos', icon: 'tower' },
  restaurante: { label: 'Restaurantes', icon: 'fork' },
  bar: { label: 'Bares y ocio', icon: 'glass' },
  actividad: { label: 'Actividades', icon: 'route' },
};

/* Playa más cercana de cada casa: los minutos y metros que da la dueña (dic. 2026) sustituyen al cálculo.
   Breeze: playas del centro, 1 min / 50 m · Pare Claret: playas del centro, 2 min · Fenals: playa de Fenals, 2 min / 200 m ·
   Madagascar: playa de Lloret, 70 m. Sin «m», la web enseña solo los minutos. */
PH.BEACH = {
  breeze: { n: 'Platja de Lloret', min: 1, m: 50, center: true },
  pareclaret: { n: 'Sa Caleta', min: 2, center: true },
  fenals: { n: 'Platja de Fenals', min: 2, m: 200 },
  madagascar: { n: 'Platja de Lloret', min: 1, m: 70 },
};

/* Distancia real aproximada a pie (línea recta × 1.25). «a» es un edificio o una ubicación del mapa */
PH.walk = (a, b) => {
  const fx = PH.BEACH[a.id] || PH.BEACH[(a.buildings || [])[0]];
  if (fx && b.n === fx.n) return { m: fx.m || fx.min * 75, min: fx.min, fixed: fx };
  const R = 6371000, toR = Math.PI / 180;
  const dLat = (b.lat - a.lat) * toR, dLng = (b.lng - a.lng) * toR;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * toR) * Math.cos(b.lat * toR) * Math.sin(dLng / 2) ** 2;
  const m = 2 * R * Math.asin(Math.sqrt(h)) * 1.25;
  return { m: Math.round(m / 10) * 10, min: Math.max(1, Math.round(m / 75)) };
};
PH.fmtDist = (m) => (m < 1000 ? `${m} m` : `${(m / 1000).toFixed(1).replace('.', ',')} km`);
// metros de un resultado de PH.walk ('' si la dueña solo dio los minutos)
PH.walkDist = (w) => (w.fixed && !w.fixed.m ? '' : PH.fmtDist(w.m));

/* Iconos SVG pequeños (trazo) */
PH.ICONS = {
  wave: '<path d="M2 15c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2M2 19c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2M12 4l4 6H8z"/>',
  tower: '<path d="M5 21V9l2-2V4h2v2h2V4h2v2h2V4h2v3l2 2v12M3 21h18M10 21v-4a2 2 0 0 1 4 0v4"/>',
  fork: '<path d="M7 3v8a2 2 0 0 0 2 2v8M5 3v5M9 3v5M17 3c-2 2-2.5 5-2.5 8H17v10"/>',
  glass: '<path d="M6 3h12l-1.5 8a4.5 4.5 0 0 1-9 0zM12 15.5V21M8 21h8M6.6 7h10.8"/>',
  route: '<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5"/>',
  parking: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M9.5 17V7h3.5a3 3 0 0 1 0 6H9.5"/>',
  wifi: '<path d="M2 9a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0"/><circle cx="12" cy="19.5" r="1"/>',
  family: '<circle cx="7" cy="5" r="2.2"/><circle cx="17" cy="5" r="2.2"/><circle cx="12" cy="11" r="1.8"/><path d="M4 21v-7l-1-4h8l-1 4v7M14 21v-7l-1-4h8l-1 4v7M10.5 21v-4h3v4"/>',
  beach: '<path d="M3 21h18M12 21V9M4.5 9a7.5 7.5 0 0 1 15 0zM12 2v1"/>',
  plane: '<path d="M10 14l-7 2v-2l7-5V4a2 2 0 0 1 4 0v5l7 5v2l-7-2v4l2.5 2v1L12 21l-4.5 1v-1L10 18z"/>',
  nosmoke: '<circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8M7 13h7v3H7z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  crib: '<path d="M4 6v14M20 6v14M4 16h16M4 10h16M8 10v6M12 10v6M16 10v6"/>',
  towel: '<path d="M6 3h12v14a4 4 0 0 1-4 4H6zM6 8h12M10 13h4"/>',
  pool: '<path d="M2 18c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2M7 15V5a2 2 0 0 1 4 0M13 15V5a2 2 0 0 1 4 0M7 8h10M7 12h10"/>',
  kitchen: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 9h16M8 6h.01M11 6h.01M9 14h6"/>',
  tv: '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4"/>',
  bed: '<path d="M3 19V6M3 14h18v5M21 14v-2a3 3 0 0 0-3-3h-7v5M7 11h.01"/>',
  users: '<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0M16 5.5a3 3 0 0 1 0 5M18 20a6 6 0 0 0-3-5.2"/>',
  size: '<path d="M4 4h6M4 4v6M20 20h-6M20 20v-6M4 4l16 16"/>',
  pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  home: '<path d="M3 11.5L12 4l9 7.5M5.5 9.5V20h5v-5.5h3V20h5V9.5"/>',
  car: '<path d="M5 17h14M3 17v-5l2.5-5h13L21 12v5M7 20v-3M17 20v-3"/><circle cx="7.5" cy="13.5" r="1"/><circle cx="16.5" cy="13.5" r="1"/>',
  bus: '<rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 11h16M8 21v-3M16 21v-3"/><circle cx="8" cy="14.5" r=".8"/><circle cx="16" cy="14.5" r=".8"/>',
  train: '<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 10h14M8 21l2-4M16 21l-2-4"/>',
  phone: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  star: '<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  check: '<path d="M4 12l5 5L20 6"/>',
  card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
  lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  whatsapp: '<path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.6z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 1c-1.2-.5-2.5-1.8-3-3l1-1-1-2z"/>',
  // Madagascar
  paw: '<circle cx="6.5" cy="10" r="1.9"/><circle cx="10" cy="5.8" r="1.9"/><circle cx="14.5" cy="5.8" r="1.9"/><circle cx="18" cy="10" r="1.9"/><path d="M12.2 11.5c-2.8 0-5.7 4.2-5.7 6.6 0 1.5 1.1 2.1 2.3 2.1 1.4 0 2-.8 3.4-.8s2 .8 3.4.8c1.2 0 2.3-.6 2.3-2.1 0-2.4-2.9-6.6-5.7-6.6z"/>',
  heart: '<path d="M12 20.2s-8-4.8-8-10.4A4.4 4.4 0 0 1 12 7.2a4.4 4.4 0 0 1 8 2.6c0 5.6-8 10.4-8 10.4z"/>',
  sun: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/>',
  key: '<circle cx="8" cy="15" r="4.5"/><path d="M11.3 11.7L20 3M16.5 6.5l2.5 2.5M14 9l2 2"/>',
  elevator: '<rect x="4.5" y="2.5" width="15" height="19" rx="2"/><path d="M9 9.5l3-3 3 3M9 14.5l3 3 3-3"/>',
};
PH.icon = (name, cls = '') =>
  `<svg class="ico ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PH.ICONS[name] || ''}</svg>`;
