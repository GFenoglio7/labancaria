(() => {
  const d = document, $ = (s, p = d) => p.querySelector(s), $$ = (s, p = d) => [...p.querySelectorAll(s)]; d.documentElement.classList.add('js');
  const plano = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  const m = $('.menu'), nav = $('#nav'); if (m) { m.addEventListener('click', () => { const a = nav.classList.toggle('abierto'); m.setAttribute('aria-expanded', a); m.textContent = a ? 'Cerrar' : 'Menú'; }); d.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('abierto')) { m.click(); m.focus(); } }); }

  const cab = $('.cab'), baja = () => cab.classList.toggle('firme', scrollY > 40 || nav.classList.contains('abierto')); baja(); addEventListener('scroll', baja, { passive: true }); m?.addEventListener('click', baja);
  const calma = matchMedia('(prefers-reduced-motion:reduce)').matches;

  // Fotos de la portada
  const lam = $$('.lamina'); if (lam.length) {
    const bs = $$('[data-lam]'), caja = $('.laminas'), pausa = $('.pausa'); let i = 0, reloj, anda = !calma;
    const va = n => { i = n % lam.length; lam.forEach((l, k) => { l.classList.toggle('ve', k === i); l.inert = k !== i; }); bs.forEach((x, k) => x.setAttribute('aria-pressed', k === i)); };
    const sigue = si => { anda = si; clearInterval(reloj); caja.classList.toggle('quieto', !si); if (si) reloj = setInterval(() => { if (!d.hidden) va(i + 1); }, 7000); pausa.setAttribute('aria-label', si ? 'Pausar el pase de fotos' : 'Seguir con el pase de fotos'); pausa.style.opacity = si ? 1 : .55; };
    bs.forEach((x, k) => x.addEventListener('click', () => { va(k); sigue(false); })); pausa.addEventListener('click', () => sigue(!anda)); sigue(anda);
  }
  for (const x of $$('[data-mueve]')) x.addEventListener('click', () => $('.carril').scrollBy({ left: x.dataset.mueve * 356, behavior: calma ? 'auto' : 'smooth' }));

  // Listas con filtros: beneficios, localidades, turismo y noticias
  const lista = $('#lista') || $('#noticias'), f = $('#filtros'), mas = $('#mas');
  if (lista) {
    const filas = [...lista.children], paso = lista.id === 'lista' ? 24 : 12, est = { q: '', lugar: '', rubro: '', pago: '', orden: '', tema: '' }, campos = Object.keys(est), url = new URLSearchParams(location.search), iguales = { restaurant: 'restaurante', comida: 'restaurante', lentes: 'optica', anteojos: 'optica', gimnasio: 'deporte', gym: 'deporte', hotel: 'alojamiento', hospedaje: 'alojamiento', cabana: 'cabana', supermercado: 'almacen', doctor: 'salud', medico: 'salud', masaje: 'masajes', zapatillas: 'calzado', auto: 'auto', perro: 'mascota', gato: 'mascota' };
    let tope = paso; const el = c => f?.elements[c];
    if (f) for (const c of campos) if (url.get(c) && el(c)) el(c).value = url.get(c);
    const ver = () => {
      if (f) for (const c of campos) if (el(c)) est[c] = el(c).value;
      const v = est, pal = plano(v.q).split(/\s+/).filter(Boolean).map(p => { const s = p.length > 4 ? p.replace(/(es|s)$/, '') : p; return [s, iguales[p] || iguales[s] || s].map(x => x.length > 5 ? x.replace(/s$/, '') : x); }); let n = 0;
      const orden = v.orden === 'mayor' ? [...filas].sort((a, b) => b.dataset.n - a.dataset.n) : v.orden === 'nombre' ? [...filas].sort((a, b) => $('h2', a).textContent.localeCompare($('h2', b).textContent, 'es')) : filas;
      for (const li of orden) { const s = li.dataset, ok = (!v.tema || s.t === v.tema) && (!v.lugar || s.l.split(' ').includes(v.lugar)) && (!v.rubro || s.r === v.rubro) && (!v.pago || s.p.split(' ').includes(v.pago)) && pal.every(o => o.some(x => s.q.includes(x))); li.hidden = !ok; n += ok; li.classList.toggle('oculta', ok && n > tope); }
      if (v.orden || lista.dataset.movida) { lista.append(...orden); lista.dataset.movida = 1; }
      if (mas) mas.hidden = n <= tope; for (const b of $$('[data-f]')) b.setAttribute('aria-pressed', est[b.dataset.f] === b.dataset.v);
      const cu = $('#cuenta'); if (cu) cu.textContent = n === 1 ? '1 comercio' : `${n} comercios`; const na = $('#nada'); if (na) na.hidden = n > 0; const li = $('#limpiar'); if (li) li.hidden = !campos.some(c => v[c]);
      if (f) { const q = new URLSearchParams(Object.entries(v).filter(x => x[1])).toString(); try { history.replaceState(null, '', location.pathname + (q ? '?' + q : '')); } catch { } }
    };
    const otra = () => { tope = paso; ver(); };
    for (const b of $$('[data-f]')) b.addEventListener('click', () => { if (el(b.dataset.f)) el(b.dataset.f).value = b.dataset.v; est[b.dataset.f] = b.dataset.v; otra(); });
    mas?.addEventListener('click', () => { const antes = filas.filter(l => !l.hidden && !l.classList.contains('oculta')).length; tope += paso; ver(); [...lista.children].filter(l => !l.hidden)[antes]?.querySelector('a').focus({ preventScroll: true }); });
    if (f) { f.addEventListener('input', otra); f.addEventListener('submit', e => e.preventDefault()); $('#limpiar').addEventListener('click', () => { for (const c of campos) if (el(c)) el(c).value = ''; otra(); el('q').focus(); }); } ver();
  }

  // Fotos en grande
  const gal = $$('.galeria a'); if (gal.length) {
    const g = d.createElement('dialog'), dib = p => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>`; let k = 0; g.setAttribute('aria-label', 'Fotos'); g.innerHTML = `<img alt=""><button class="c" aria-label="Cerrar">${dib('M5 5l14 14M19 5 5 19')}</button><button class="a" aria-label="Foto anterior">${dib('M15 5l-7 7 7 7')}</button><button class="s" aria-label="Foto siguiente">${dib('M9 5l7 7-7 7')}</button>`; d.body.append(g);
    const pone = n => { k = (n + gal.length) % gal.length; const i = $('img', g); i.src = gal[k].href; i.alt = $('img', gal[k]).alt; };
    gal.forEach((x, n) => x.addEventListener('click', e => { e.preventDefault(); pone(n); g.showModal(); })); $('.c', g).onclick = () => g.close(); $('.a', g).onclick = () => pone(k - 1); $('.s', g).onclick = () => pone(k + 1); g.addEventListener('click', e => { if (e.target === g) g.close(); }); g.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') pone(k - 1); if (e.key === 'ArrowRight') pone(k + 1); });
  }

  // Aparición suave al bajar
  if (!calma && 'IntersectionObserver' in window) { const o = new IntersectionObserver(l => l.forEach(x => { if (x.isIntersecting) { x.target.classList.add('visto'); o.unobserve(x.target); } }), { rootMargin: '0px 0px -8% 0px' }); for (const x of $$('.franjas,.destinos,.buscador:not(.filtros),.familia .w>div,.revista>div>.notas:not(#noticias),.minis,.momentos,.faqs,.carril')) if (x.getBoundingClientRect().top > innerHeight) { x.classList.add('rev'); o.observe(x); } }

  // Formularios
  const nombre = c => ($(`label[for="${c.id}"]`)?.firstChild.textContent || c.name).trim(), dia = v => v.split('-').reverse().join('/');
  const revisar = form => {
    const err = $('.error', form); let primero;
    for (const c of $$('input,select,textarea', form)) { let mal = c.required && !c.value.trim() || !c.checkValidity(); if (!mal && c.inputMode === 'numeric' && c.value && !/^[\d.\s-]+$/.test(c.value)) mal = true; c.setAttribute('aria-invalid', mal); if (mal && !primero) primero = c; }
    let t = primero ? `Revisá este dato: ${nombre(primero)}.` : ''; const i = form.elements.ingreso, s = form.elements.salida;
    if (!primero && i && s && s.value <= i.value) { primero = s; t = 'El día de salida tiene que ser posterior al de ingreso.'; s.setAttribute('aria-invalid', true); }
    err.textContent = t; err.hidden = !primero; primero?.focus(); return !primero;
  };
  const hoy = () => { const x = new Date(); return new Date(x.getFullYear(), x.getMonth(), x.getDate()); }, iso = x => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`;
  for (const c of $$('input[name=nacimiento]')) c.max = iso(hoy());
  const p = $('form[data-pedido]');
  if (p) {
    const res = $('#resumen'), dl = $('dl', res), i = p.elements.ingreso, s = p.elements.salida;
    if (i) {
      i.min = s.min = iso(hoy());
      const plazo = () => { const o = $('#plazo'); if (i.value) s.min = i.value; if (!i.value || !s.value || s.value <= i.value) { o.hidden = true; return; } const n = Math.round((new Date(s.value) - new Date(i.value)) / 864e5), falta = Math.round((new Date(i.value) - new Date(iso(hoy()))) / 864e5); o.hidden = false; o.textContent = `${n} ${n === 1 ? 'noche' : 'noches'}. ` + (falta < 15 ? 'Como faltan menos de 15 días para el ingreso, se paga todo dentro de las 48 horas de activada la reserva.' : 'Se paga el 30% dentro de las 48 horas de activada la reserva y el resto dentro de los 15 días.'); };
      i.addEventListener('change', plazo); s.addEventListener('change', plazo);
      let k = 0; const caja = $('#viajeros'), numerar = () => $$('.viajero h3', caja).forEach((h, j) => { h.textContent = `Acompañante ${j + 1}`; });
      $('#sumar').addEventListener('click', () => { k++; const v = $('#t-viajero').content.cloneNode(true); for (const l of $$('label', v)) l.htmlFor += k; for (const c of $$('input,select', v)) { c.id += k; c.name += k; } caja.append(v); numerar(); $('input', caja.lastElementChild).focus(); });
      caja.addEventListener('click', e => { if (e.target.matches('[data-quitar]')) { e.target.closest('.viajero').remove(); numerar(); $('#sumar').focus(); } });
      const h = new URLSearchParams(location.search).get('plan'); if (h) p.elements.plan.value = h;
    }
    p.addEventListener('submit', e => { e.preventDefault(); if (!revisar(p)) return; dl.replaceChildren(); const pone = (t, c, x) => { const n = d.createElement(t); n.textContent = c; if (x) n.className = x; dl.append(n); };
      for (const g of $$('fieldset', p)) { const cs = $$('input,select,textarea', g).filter(c => c.value); if (!cs.length) continue; pone('dt', $('legend', g).textContent.replace(/^\d\. /, ''), 's'); for (const c of cs) { pone('dt', nombre(c)); pone('dd', c.type === 'date' ? dia(c.value) : c.tagName === 'SELECT' ? c.selectedOptions[0].textContent : c.value); } }
      p.hidden = true; res.hidden = false; res.focus(); res.scrollIntoView({ block: 'start' }); });
    $('[data-volver]').addEventListener('click', () => { res.hidden = true; p.hidden = false; $('input,select', p).focus(); });
  }
  const correo = (a, t, c) => { location.href = `mailto:${a}?subject=${encodeURIComponent(t)}&body=${encodeURIComponent(c)}`; };
  const k = $('form[data-correo]'); k?.addEventListener('submit', e => { e.preventDefault(); if (!revisar(k)) return; const x = k.elements; correo(k.dataset.correo, `Web: ${x.tema.value}`, `${x.mensaje.value}\n\n${x.nombre.value}${x.banco.value ? `\n${x.banco.value}` : ''}`); });
  const cal = $('.califica'); if (cal) { const bs = $$('.estrellas button', cal), mal = $('#mal'); let n = 0; for (const b of bs) b.addEventListener('click', () => { n = +b.dataset.e; bs.forEach(o => { o.classList.toggle('si', +o.dataset.e <= n); o.setAttribute('aria-pressed', +o.dataset.e === n); }); $('#bien').hidden = n < 4; mal.hidden = n > 3; }); mal.addEventListener('submit', e => { e.preventDefault(); const t = $('textarea', mal); if (t.value.trim()) correo(cal.dataset.mail, `Opinión sobre la atención: ${n} de 5`, t.value); else t.focus(); }); }
})();
