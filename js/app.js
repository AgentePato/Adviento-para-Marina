/* =====================================================================
   Adviento para Marina · calendario y ventana de cada día
   No hace falta tocar este archivo: el contenido está en js/data.js
   ===================================================================== */
(function () {
  'use strict';
  const D = window.ADVIENTO;
  const $ = (s) => document.querySelector(s);
  const CLAVE = 'adviento-marina';

  /* ---------------- utilidades ---------------- */
  function h(tag, props, ...kids) {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'html') el.innerHTML = v;
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (const kid of kids.flat()) {
      if (kid == null || kid === false) continue;
      el.append(kid.nodeType ? kid : String(kid));
    }
    return el;
  }
  // **negrita** y `código` dentro de los textos
  const conFormato = (t) => String(t)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/`(.+?)`/g, '<code>$1</code>');
  const parrafo = (t, tag = 'p') => h(tag, { html: conFormato(t) });

  /* ---------------- sonidos (sintetizados, sin archivos) ---------------- */
  let actx = null;
  const sonidoActivo = () => { try { return localStorage.getItem(CLAVE + '-sonido') !== 'no'; } catch { return true; } };
  function audio() {
    if (!actx) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; actx = new C(); }
    if (actx.state === 'suspended') actx.resume();
    return actx;
  }
  function tono(freq, t0, dur, tipo = 'sine', vol = 0.2) {
    const a = audio(); if (!a) return;
    const t = a.currentTime + t0;
    const o = a.createOscillator(); const g = a.createGain();
    o.type = tipo; o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur + 0.05);
  }
  const sonido = {
    cuac() {
      if (!sonidoActivo()) return;
      const a = audio(); if (!a) return;
      const t = a.currentTime;
      const o = a.createOscillator(); o.type = 'sawtooth';
      o.frequency.setValueAtTime(560, t); o.frequency.exponentialRampToValueAtTime(250, t + 0.2);
      const f = a.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1150; f.Q.value = 2.5;
      const g = a.createGain();
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.5, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);
      o.connect(f).connect(g).connect(a.destination); o.start(t); o.stop(t + 0.28);
    },
    bien() { if (!sonidoActivo()) return; [660, 880, 1175].forEach((f, i) => tono(f, i * 0.09, 0.22, 'triangle', 0.18)); },
    mal() { if (!sonidoActivo()) return; tono(180, 0, 0.18, 'square', 0.08); tono(140, 0.12, 0.22, 'square', 0.08); },
    victoria() { if (!sonidoActivo()) return; [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tono(f, i * 0.11, 0.3, 'triangle', 0.16)); },
  };

  /* ---------------- el pato ---------------- */
  function pato() {
    return `<svg viewBox="0 0 190 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M40 124 C 40 98, 72 94, 102 102 C 132 108, 150 98, 174 84 C 182 112, 172 152, 132 164 C 96 174, 42 168, 40 124 Z" fill="#FFD43B" stroke="#2b2118" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M94 124 C 112 108, 148 110, 154 128 C 142 148, 110 150, 94 124 Z" fill="#F2B705" stroke="#2b2118" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="73" cy="84" r="40" fill="#FFD43B" stroke="#2b2118" stroke-width="3.5"/>
      <path d="M38 88 C 24 82, 10 88, 7 95 C 20 100, 32 100, 41 97 Z" fill="#FF8C1A" stroke="#2b2118" stroke-width="3" stroke-linejoin="round"/>
      <path d="M40 98 C 28 102, 16 104, 11 101 C 18 109, 32 109, 42 104 Z" fill="#E8730C" stroke="#2b2118" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="62" cy="78" r="6.5" fill="#1d1d1d"/>
      <circle cx="64.5" cy="75.5" r="2.2" fill="#fff"/>
      <circle cx="74" cy="98" r="7" fill="#FF8FA3" opacity=".6"/>
      <g class="gorro">
        <path d="M40 58 C 48 14, 100 2, 128 30 C 136 38, 140 48, 141 60 C 130 47, 118 43, 106 53 Z" fill="#E63946" stroke="#2b2118" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="141" cy="61" r="11" fill="#fff" stroke="#2b2118" stroke-width="3"/>
        <rect x="33" y="46" width="80" height="18" rx="9" fill="#fff" stroke="#2b2118" stroke-width="3" transform="rotate(-6 73 55)"/>
      </g>
    </svg>`;
  }

  function confeti(n = 40) {
    const capa = $('#confeti'); if (!capa) return;
    const cosas = ['🦆', '🐥', '❄️', '⭐', '🎄', '🎁', '🐤', '✏️', '📚', '🍎'];
    for (let i = 0; i < n; i++) {
      const s = h('span', {}, cosas[Math.floor(Math.random() * cosas.length)]);
      s.style.left = Math.random() * 100 + 'vw';
      s.style.fontSize = 18 + Math.random() * 22 + 'px';
      s.style.animationDuration = 2 + Math.random() * 2.2 + 's';
      s.style.animationDelay = Math.random() * 0.6 + 's';
      s.style.setProperty('--giro', (Math.random() * 900 - 450) + 'deg');
      capa.append(s);
      setTimeout(() => s.remove(), 5200);
    }
  }

  /* ---------------- estado ---------------- */
  const leer = () => { try { return JSON.parse(localStorage.getItem(CLAVE)) || {}; } catch { return {}; } };
  const estado = leer();
  estado.hechos = estado.hechos || {};
  const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(estado)); } catch { /* sin almacenamiento */ } };
  const totalHechos = () => Object.keys(estado.hechos).filter((k) => estado.hechos[k]).length;

  const dia = (n) => D.dias.find((d) => d.dia === n);
  const hoy = () => new Date();
  const fechaCaja = (n) => new Date(D.anio, 11, n);
  const abierta = (n) => D.todasAbiertas === true || hoy() >= fechaCaja(n);
  const esHoy = (n) => { const t = hoy(); return t.getFullYear() === D.anio && t.getMonth() === 11 && t.getDate() === n; };

  /* ---------------- nieve ---------------- */
  (function nevar() {
    const capa = $('#nieve');
    const n = window.innerWidth < 600 ? 22 : 40;
    for (let i = 0; i < n; i++) {
      const c = h('span', { class: 'copo' }, Math.random() < 0.4 ? '❄' : '•');
      c.style.fontSize = 8 + Math.random() * 14 + 'px';
      c.style.left = Math.random() * 100 + 'vw';
      c.style.animationDuration = 8 + Math.random() * 12 + 's';
      c.style.animationDelay = -Math.random() * 20 + 's';
      c.style.opacity = 0.4 + Math.random() * 0.6;
      c.style.setProperty('--deriva', (Math.random() * 80 - 40) + 'px');
      capa.append(c);
    }
  })();

  /* ---------------- el pato grande ---------------- */
  const patoGrande = $('#pato-principal');
  patoGrande.innerHTML = pato();
  const bocadillo = $('#bocadillo');
  function decirPato(texto) {
    bocadillo.textContent = texto;
    bocadillo.style.animation = 'none'; void bocadillo.offsetWidth; bocadillo.style.animation = '';
  }
  function saludo() {
    const t = hoy();
    if (totalHechos() >= 24) return '¡Los 24 recursos probados! Eres una crack 🏆';
    if (t < fechaCaja(1)) {
      const faltan = Math.ceil((fechaCaja(1) - t) / 86400000);
      return `¡Cuac! ${faltan === 1 ? 'Falta 1 día' : `Faltan ${faltan} días`} para la primera caja`;
    }
    if (t.getFullYear() === D.anio && t.getMonth() === 11 && t.getDate() <= 24) {
      const n = t.getDate();
      return estado.hechos[n] ? '¡Caja de hoy probada! Mañana, más 🦆' : `¡Hoy toca la caja ${n}! 🎁`;
    }
    return '¡Feliz Navidad! 🎄🦆';
  }
  const frases = D.frasesPato && D.frasesPato.length ? D.frasesPato : ['¡Cuac!'];
  let ultima = -1;
  patoGrande.addEventListener('click', () => {
    sonido.cuac();
    patoGrande.classList.remove('cuac'); void patoGrande.offsetWidth; patoGrande.classList.add('cuac');
    let i; do { i = Math.floor(Math.random() * frases.length); } while (frases.length > 1 && i === ultima);
    ultima = i; decirPato(frases[i]);
  });
  $('#subtitulo').innerHTML = conFormato(D.subtitulo || '');

  /* ---------------- sonido ---------------- */
  const btnSonido = $('#btn-sonido');
  const pintarSonido = () => { btnSonido.textContent = sonidoActivo() ? '🔊' : '🔇'; };
  btnSonido.addEventListener('click', () => {
    try { localStorage.setItem(CLAVE + '-sonido', sonidoActivo() ? 'no' : 'si'); } catch { /* nada */ }
    pintarSonido(); sonido.cuac();
  });
  pintarSonido();

  /* ---------------- toast ---------------- */
  let toastT;
  function toast(texto) {
    const t = $('#toast'); t.textContent = texto; t.classList.add('visible');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('visible'), 2600);
  }

  /* ---------------- progreso ---------------- */
  function pintarProgreso() {
    const pista = h('div', { class: 'progreso-pista' });
    for (let i = 1; i <= 24; i++) pista.append(h('span', { class: estado.hechos[i] ? 'si' : '' }));
    $('#progreso').replaceChildren(h('div', {}, `🦆 ${totalHechos()}/24 recursos probados`), pista);
  }

  /* ---------------- calendario ---------------- */
  function pintarCalendario() {
    const cal = $('#calendario');
    const cajas = [];
    for (let n = 1; n <= 24; n++) {
      const ab = abierta(n), hecho = !!estado.hechos[n];
      const clases = ['puerta', ab ? 'abierta' : 'cerrada', hecho && 'hecha', esHoy(n) && !hecho && 'hoy', n === 24 && 'grande'].filter(Boolean).join(' ');
      cajas.push(h('button', { class: clases, 'aria-label': `Día ${n}${ab ? '' : ' (cerrado)'}`, onclick: (e) => tocarCaja(n, e.currentTarget) },
        ab ? null : h('span', { class: 'puerta-candado' }, '🔒'),
        h('span', { class: 'puerta-num' }, hecho ? '🦆' : n),
        h('span', { class: 'puerta-etiqueta' }, hecho ? `${n} ✓` : esHoy(n) ? '¡Hoy!' : n === 24 ? '🎄 Nochebuena' : '')));
    }
    cal.replaceChildren(...cajas);
    pintarProgreso();
    decirPato(saludo());
  }

  function tocarCaja(n, boton) {
    if (!abierta(n)) {
      sonido.mal();
      boton.classList.remove('temblar'); void boton.offsetWidth; boton.classList.add('temblar');
      toast(`🔒 ¡Cuac! Esta caja se abre el ${n} de diciembre`);
      return;
    }
    sonido.cuac();
    abrirDia(n);
  }

  /* ---------------- ventana de cada día ---------------- */
  const modal = $('#modal');
  const contenido = $('#modal-contenido');
  function cerrar() {
    contenido.innerHTML = '';
    modal.hidden = true;
    document.body.classList.remove('sin-scroll');
  }
  $('#modal-cerrar').addEventListener('click', cerrar);
  modal.addEventListener('click', (e) => { if (e.target === modal) cerrar(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.hidden) cerrar(); });

  function bloque(titulo, ...hijos) {
    return h('section', { class: 'rec-bloque' }, h('h3', {}, titulo), ...hijos);
  }

  function cajaPrompt(texto) {
    const aviso = h('span', { class: 'rec-copiado' });
    const copiar = async () => {
      try { await navigator.clipboard.writeText(texto); }
      catch {
        const t = h('textarea', {}); t.value = texto; document.body.append(t); t.select();
        try { document.execCommand('copy'); } catch { /* nada */ } t.remove();
      }
      sonido.bien(); aviso.textContent = '¡Copiado! Pégalo en la IA 📋';
      setTimeout(() => { aviso.textContent = ''; }, 2500);
    };
    return h('div', { class: 'rec-prompt' },
      h('pre', {}, texto),
      h('div', { class: 'rec-prompt-pie' }, h('button', { class: 'btn primario', onclick: copiar }, '📋 Copiar prompt'), aviso));
  }

  function abrirDia(n) {
    cerrar();
    const cfg = dia(n);
    modal.hidden = false;
    document.body.classList.add('sin-scroll');
    modal.scrollTop = 0;
    if (!cfg) {
      contenido.append(h('div', { class: 'dia-cab' }, h('span', { class: 'dia-num' }, `Día ${n}`), h('h2', {}, 'Caja vacía 🥚'), h('p', { class: 'dia-intro' }, 'Este huevo aún no ha eclosionado.')));
      return;
    }
    const hecho = !!estado.hechos[n];
    const herramientas = (cfg.herramientas || []).map((t) =>
      h('a', { class: 'btn rec-enlace', href: t.url, target: '_blank', rel: 'noopener' }, `${t.nombre} ↗`));
    const zonaFin = h('div', { class: 'rec-fin' });
    const marcar = () => {
      estado.hechos[n] = true; guardar();
      sonido.victoria(); confeti(n === 24 ? 90 : 45);
      pintarCalendario();
      zonaFin.replaceChildren(h('div', { class: 'premio' },
        h('div', { html: pato() }),
        h('h3', {}, `¡Patito ${n} conseguido!`),
        h('p', {}, n === 24 ? '¡Has completado los 24 recursos! Feliz Navidad 🎄' : 'Mañana, otra caja. ¡Cuac! 🦆'),
        h('button', { class: 'btn primario', onclick: cerrar }, 'Volver al calendario 🏠')));
    };
    if (hecho) zonaFin.append(h('div', { class: 'ya-hecho' }, '✅ Este ya lo has probado. ¡Puedes volver a mirarlo cuando quieras!'));
    else zonaFin.append(h('button', { class: 'btn primario rec-hecho', onclick: marcar }, '✅ ¡Lo he probado!'));

    contenido.append(
      h('div', { class: 'dia-cab' },
        h('span', { class: 'dia-num' }, `Día ${n}`),
        h('h2', {}, cfg.titulo),
        cfg.intro ? h('p', { class: 'dia-intro', html: conFormato(cfg.intro) }) : null),
      herramientas.length ? h('div', { class: 'rec-herramientas' }, ...herramientas) : null,
      cfg.gratis ? h('p', { class: 'rec-gratis', html: '💸 ' + conFormato(cfg.gratis) }) : null,
      cfg.explicacion ? bloque('🧠 Qué es', ...[].concat(cfg.explicacion).map((t) => parrafo(t))) : null,
      cfg.pasos ? bloque('👣 Paso a paso', h('ol', {}, ...cfg.pasos.map((p) => parrafo(p, 'li')))) : null,
      cfg.prompt ? bloque('✨ Prompt para copiar', cajaPrompt(cfg.prompt)) : null,
      cfg.extra ? bloque(cfg.extra.titulo, ...[].concat(cfg.extra.texto).map((t) => parrafo(t))) : null,
      cfg.aula ? bloque('🏫 Idea para el aula', ...[].concat(cfg.aula).map((t) => parrafo(t))) : null,
      cfg.truco ? h('p', { class: 'rec-truco', html: '💡 ' + conFormato(cfg.truco) }) : null,
      zonaFin);
  }

  /* ---------------- bienvenida ---------------- */
  const B = D.bienvenida;
  function abrirBienvenida() {
    cerrar();
    modal.hidden = false;
    document.body.classList.add('sin-scroll');
    modal.scrollTop = 0;
    contenido.append(
      h('div', { class: 'dia-cab' }, h('h2', {}, B.titulo || '¡Hola!')),
      h('div', { class: 'carta-texto' }, ...String(B.texto).split(/\n\s*\n/).map((t) => parrafo(t.trim()))),
      h('div', { class: 'rec-fin', style: { marginTop: '18px' } }, h('button', { class: 'btn primario', onclick: cerrar }, '¡Vamos allá! 🎁')));
    estado.bienvenidaLeida = true; guardar();
  }
  if (B) {
    $('main').append(h('p', { class: 'rec-fin' }, h('button', { class: 'btn', onclick: abrirBienvenida }, '👋 Leer la bienvenida')));
  }

  /* ---------------- arrancar ---------------- */
  pintarCalendario();
  if (B && !estado.bienvenidaLeida && !new URLSearchParams(location.search).get('dia')) abrirBienvenida();
  const directo = Number(new URLSearchParams(location.search).get('dia'));
  if (directo >= 1 && directo <= 24 && abierta(directo)) abrirDia(directo);
  let fechaPintada = hoy().toDateString();
  setInterval(() => {
    if (hoy().toDateString() !== fechaPintada) { fechaPintada = hoy().toDateString(); pintarCalendario(); }
  }, 60 * 1000);
})();
