/* =========================================================
   Parrot's House — páginas legales (aviso legal, privacidad, cookies y condiciones)
   El texto de cada idioma está en assets/js/legal/<idioma>.js.
   Los datos de la empresa y las reglas salen de data.js (PH.LEGAL, PH.DEPOSIT, PH.CHECKIN…):
   lo que allí esté en null se ve aquí como «pendiente».
   ========================================================= */
(function () {
  const PH = window.PH;
  const doc = document.body.dataset.doc;          // aviso · privacidad · cookies · condiciones
  const root = document.getElementById('lg');
  if (!doc || !root) return;

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function render() {
    const T = PH.LEGAL_TEXT, ui = T.ui, D = T[doc], C = PH.LEGAL;
    const gap = `<mark class="lg-gap">${ui.gap}</mark>`;
    // un dato puede ser un texto o un objeto por idioma: { es: '…', en: '…' }
    const val = (v) => (v && typeof v === 'object' ? v[PH.lang] || v.es : v);
    const show = (v) => (val(v) ? esc(val(v)) : gap);
    const link = (href, text, out) => `<a href="${href}"${out ? ' target="_blank" rel="noopener"' : ''}>${text}</a>`;

    const email = link(`mailto:${PH.CONTACT.email}`, PH.CONTACT.email);
    const phone = link(`tel:+${PH.CONTACT.phoneRaw}`, PH.CONTACT.phone.replace(/ /g, '&nbsp;'));
    const ownerRows = [show(C.company), show(C.nif), show(C.address), show(C.registry), email, phone];

    // licencias: una fila por número, con los pisos que lo comparten
    const rows = [];
    PH.APTS.filter((a) => a.b !== 'madagascar').forEach((a) => {
      const same = a.lic && rows.find((r) => r.b === a.b && r.lic === a.lic);
      const name = a.code || a.name;
      if (same) same.names.push(name); else rows.push({ b: a.b, lic: a.lic, names: [name] });
    });
    const table = (head, body, cls) => `<table class="lg-table ${cls}"><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${
      body.map((r) => `<tr>${r.map((c, i) => `<td data-h="${esc(head[i])}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

    const V = {
      company: show(C.company), nif: show(C.nif), address: show(C.address), registry: show(C.registry),
      rest: show(C.rest), late: show(C.late), email, phone,
      dep: PH.DEPOSIT.toLocaleString(PH.locale, { style: 'percent' }), in: PH.CHECKIN, out: PH.CHECKOUT,
      tm: PH.TRADEMARK_URL,
      aepd: link('https://www.aepd.es', 'www.aepd.es', true),
      acc: link('https://consum.gencat.cat', 'consum.gencat.cat', true),
      owner: `<dl class="lg-owner">${ui.owner.map((k, i) => `<div><dt>${k}</dt><dd>${ownerRows[i]}</dd></div>`).join('')}</dl>`,
      licences: table(ui.lic, rows.map((r) => [PH.BUILDINGS[r.b].name, r.names.map(esc).join(', '), r.lic || gap]), 'lg-table--lic'),
      store: table(ui.storeHead, ui.store.map((r) => [`<code>${r[0]}</code>`, r[1], r[2]]), 'lg-table--store'),
      date: PH.parse(C.updated).toLocaleDateString(PH.locale, { day: 'numeric', month: 'long', year: 'numeric' }),
    };
    const fill = (s) => s.replace(/\{(\w+)\}/g, (m, k) => (k in V ? V[k] : m));

    root.innerHTML = `
      ${C.draft ? `<p class="lg-draft" role="note">${ui.draft}</p>` : ''}
      <p class="lg-lead">${fill(D.lead)}</p>
      ${D.brief ? `<ul class="lg-brief">${D.brief.map((b) => `<li>${fill(b)}</li>`).join('')}</ul>` : ''}
      ${D.s.map(([h, html], i) => `<section><h2><span>${i + 1}</span>${h}</h2>${fill(html)}</section>`).join('')}
      <p class="lg-date">${fill(ui.updated)}</p>`;
    document.title = `${PH.t(`lg.${doc}`)} · Parrot's House`;
  }

  function load(lang) {
    const s = document.createElement('script');
    s.src = `assets/js/legal/${lang}.js?v=1`;
    s.onload = render;
    s.onerror = () => { if (lang !== 'es') load('es'); };
    document.head.appendChild(s);
  }
  load(PH.lang);
})();
