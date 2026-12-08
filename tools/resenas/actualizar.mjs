// Parrot's House — actualiza las reseñas de Google de la web.
//
// Lo ejecuta cada día GitHub Actions (.github/workflows/resenas.yml), que guarda el resultado en la rama
// «resenas» del repositorio. La web lo lee desde PH.REVIEWS_URL (assets/js/data.js).
//
// Reglas (petición de la dueña, dic. 2026):
//   · solo reseñas de 4 o 5 estrellas (las de menos no se publican);
//   · las 10 más recientes de todas las fichas juntas, de la más nueva a la más antigua;
//   · solo reseñas con texto (las que son solo estrellas quedarían vacías en la web).
//
// Las reseñas se piden a SerpApi (Google Maps Reviews API, ordenadas por «más recientes»).
// Necesita el secreto SERPAPI_KEY en GitHub (Settings → Secrets and variables → Actions).
//
// Uso: SERPAPI_KEY=… node tools/resenas/actualizar.mjs ruta/resenas.json

import fs from 'node:fs';

const OUT = process.argv[2] || 'resenas.json';
const KEY = process.env.SERPAPI_KEY;
const MIN_STARS = 4;
const MAX_REVIEWS = 10;
const PER_PLACE = 20; // reseñas más recientes que se piden de cada ficha en cada pasada

// Fichas de Google con reseñas propias. «b» es el edificio de la web (PH.BUILDINGS).
// Fenals solo aparece en Google como alojamiento de Google Hoteles, sin reseñas de Google propias.
const PLACES = [
  { b: 'breeze', place_id: 'ChIJoVFxmDAXuxIRQE0qfBoIOWU' },     // Breeze Aparthotel by Parrot's House
  { b: 'pareclaret', place_id: 'ChIJ63_BIagXuxIRCkuRTZAvf1Q' }, // Parrot's House (Carrer Pare Claret, 16)
  { b: 'madagascar', place_id: 'ChIJzQKwdJAXuxIRVYJJLahpJPs' }, // Apartamentos «Madagascar» (Carrer dels Pescadors, 5)
];

if (!KEY) {
  console.log('::warning::Falta el secreto SERPAPI_KEY: no se han buscado reseñas nuevas.');
  process.exit(0);
}

let prev = { reviews: [] };
try { prev = JSON.parse(fs.readFileSync(OUT, 'utf8')); } catch { /* primera vez */ }

const byId = new Map((prev.reviews || []).map((r) => [r.id, r]));
const places = {};

for (const p of PLACES) {
  const url = new URL('https://serpapi.com/search.json');
  url.search = new URLSearchParams({
    engine: 'google_maps_reviews', place_id: p.place_id, sort_by: 'newestFirst', hl: 'es', num: String(PER_PLACE), api_key: KEY,
  });
  const res = await fetch(url);
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.error) throw new Error(`${p.b}: ${data.error || 'HTTP ' + res.status}`);

  const got = (data.reviews || []).filter((v) => v.review_id && v.iso_date);
  places[p.b] = { rating: data.place_info?.rating ?? null, total: data.place_info?.reviews ?? null };

  // Si una reseña guardada ya no aparece entre las recientes de su ficha, es que su autor la ha borrado
  if (got.length) {
    const ids = new Set(got.map((v) => v.review_id));
    const oldest = got.map((v) => v.iso_date).sort()[0];
    for (const [id, r] of byId) if (r.b === p.b && r.date >= oldest && !ids.has(id)) byId.delete(id);
  }
  for (const v of got) {
    byId.set(v.review_id, {
      id: v.review_id,
      b: p.b,
      name: (v.user?.name || '').trim() || 'Google',
      rating: Number(v.rating) || 0,
      date: v.iso_date, // fecha de publicación: el orden de la web va por lo reciente que sea cada reseña
      text: (v.extracted_snippet?.original || v.snippet || '').trim(),
      link: v.link || '',
    });
  }
}

const reviews = [...byId.values()]
  .filter((r) => r.rating >= MIN_STARS && r.text)
  .sort((a, b) => b.date.localeCompare(a.date))
  .slice(0, MAX_REVIEWS);

const out = { updated: new Date().toISOString(), places, reviews };
const same = JSON.stringify({ ...prev, updated: null }) === JSON.stringify({ ...out, updated: null });
if (same) {
  console.log('Sin reseñas nuevas.');
} else {
  fs.writeFileSync(OUT, JSON.stringify(out, null, 2) + '\n');
  console.log(`Guardadas ${reviews.length} reseñas (${reviews.map((r) => `${r.b} ${r.rating}★ ${r.date.slice(0, 10)}`).join(', ')}).`);
}
