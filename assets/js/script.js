/**
 * CAVE STORE · interacciones
 * JavaScript puro, sin librerías.
 */
(function () {
  'use strict';

  /* ==========================================================================
     1. CONFIGURACIÓN (edita aquí)
     ========================================================================== */
  const CONFIG = {
    // Número de WhatsApp con código de país, sin "+" ni espacios.
    // Bolivia = 591 + tu número. REVISA que sea el correcto.
    whatsappNumber: '59157360383',

    defaultMessage: '¡Hola Cave Store! Vengo desde su página web y quiero consultar por sus planes de streaming.',
    comboMessage: '¡Hola Cave Store! Quiero armar un combo de streaming. ¿Me pasan el precio?',

    serviceMessages: {
      hbo: '¡Hola Cave Store! Quiero HBO Max. ¿Tienen perfil privado (30 Bs) o compartido (20 Bs) disponible?',
      bf1: '¡Hola Cave Store! Vi la oferta de Black Friday y quiero el combo HBO Max + Crunchyroll privado a 40 Bs. ¿Hay cupo?',
      bf2: '¡Hola Cave Store! Vi la oferta de Black Friday y quiero el combo HBO Max + Crunchyroll compartido a 29 Bs. ¿Hay cupo?',
      bf3: '¡Hola Cave Store! Vi la oferta de Black Friday y quiero el combo HBO Max + Prime Video privado a 49 Bs. ¿Hay cupo?',
      netflix: '¡Hola Cave Store! Quiero Netflix Premium. ¿Tienen perfil privado (33 Bs) o compartido (27 Bs) disponible?',
      prime: '¡Hola Cave Store! Quiero Prime Video. ¿Tienen perfil privado (30 Bs) o compartido (20 Bs) disponible?',
      youtube: '¡Hola Cave Store! Quiero consultar disponibilidad de YouTube Premium.',
      disney: '¡Hola Cave Store! Quiero un perfil de Disney+ (30 Bs). ¿Tienen disponible?',
      paramount: '¡Hola Cave Store! Quiero consultar disponibilidad de Paramount+.',
      crunchyroll: '¡Hola Cave Store! Quiero Crunchyroll. ¿Tienen perfil privado (20 Bs) o compartido (15 Bs) disponible?',
      spotify: '¡Hola Cave Store! Quiero consultar disponibilidad de Spotify Premium.'
    },

    // Canales que va pasando la tele del inicio
    channels: [
      { name: 'Netflix Premium', price: 'desde 27 Bs/mes', img: 'assets/images/netflix.webp' },
      { name: 'Prime Video', price: 'desde 20 Bs/mes', img: 'assets/images/prime.webp' },
      { name: 'YouTube Premium', price: 'desde 20 Bs/mes', img: 'assets/images/youtube.webp' },
      { name: 'Disney+', price: 'desde 30 Bs/mes', img: 'assets/images/disney.webp' },
      { name: 'Paramount+', price: 'desde 20 Bs/mes', img: 'assets/images/paramount.webp' },
      { name: 'Crunchyroll', price: 'desde 15 Bs/mes', img: 'assets/images/crunchyroll.webp' },
      { name: 'Spotify Premium', price: 'desde 20 Bs/mes', img: 'assets/images/spotify.webp' },
      { name: 'Arma tu combo', price: 'precio especial', img: 'assets/images/combo.webp' }
    ],
    channelSeconds: 3.2,

    // Video de ambiente del cuarto hecho en Google Flow (cámara fija, pantalla de la tele en negro).
    // null = solo la foto. El de celular es más liviano.
    roomVideo: 'assets/video/cuarto-loop.mp4',
    roomVideoMovil: 'assets/video/cuarto-loop-movil.mp4',

    /* ----- Clientes (prueba social) -----
       La sección "Ya están viendo" aparece sola cuando hay al menos un testimonio con real: true
       o una cifra en stats. Pon SOLO datos reales (con permiso del cliente).
       captura: opcional, ruta a una captura de WhatsApp sin número ni foto de perfil.
       Para ver cómo queda con los ejemplos: abre la página con ?demo al final de la dirección. */
    clientes: {
      stats: [
        // { valor: '+300', etiqueta: 'clientes atendidos' },
        // { valor: '2023', etiqueta: 'vendiendo desde' }
      ],
      testimonios: [
        { nombre: 'Ejemplo', ciudad: 'Santa Cruz', plataforma: 'Netflix', texto: 'Pagué con QR y a los 10 minutos ya estaba viendo en la tele.', real: false },
        { nombre: 'Ejemplo', ciudad: 'La Paz', plataforma: 'Combo', texto: 'Armé mi combo con Disney+ y Prime, un solo pago al mes y me avisan antes de que venza.', real: false },
        { nombre: 'Ejemplo', ciudad: 'Cochabamba', plataforma: 'Crunchyroll', texto: 'Se me cayó el perfil una vez y me lo repusieron el mismo día.', real: false }
      ]
    },

    /* ----- Precios que dependen del dólar (solo Netflix y Disney+) -----
       Tus precios de abajo valen con el dólar de "dolarDeTusPrecios".
       Si el dólar del día sube, el precio sube lo mismo que te sube el
       costo por cliente, redondeado a 5 Bs. Si baja, se queda igual. */
    dolar: {
      dolarDeTusPrecios: 11.75, // dólar de banco con el que pusiste tus precios
      automatico: true,         // true = consulta el dólar del día en internet
      redondeo: 5,              // los aumentos van de 5 en 5 Bs
      descuentoCombo: 5         // Bs de descuento por cada plataforma extra en combo
    },
    usd: {
      netflix: { nombre: 'Netflix Premium', costoUSD: 8.99,
        privado:    { precio: 35, clientes: 5 },
        compartido: { precio: 27, clientes: 6 } },
      disney:  { nombre: 'Disney+', costoUSD: 18.99,
        privado:    { precio: 40, clientes: 7 },
        compartido: { precio: 35, clientes: 8 } }
    }
  };

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const waUrl = (msg) => `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg || CONFIG.defaultMessage)}`;

  /* 2. Botones de WhatsApp ------------------------------------------------ */
  function initWhatsApp() {
    $$('[data-wa-action]').forEach((btn) => {
      const action = btn.dataset.waAction;
      const msg = action === 'combo' ? CONFIG.comboMessage : (CONFIG.serviceMessages[action] || CONFIG.defaultMessage);
      btn.href = waUrl(msg);
      btn.target = '_blank';
      btn.rel = 'noopener noreferrer';
    });
  }

  /* 2b. Precios según el dólar (Netflix y Disney+) ------------------------ */
  const PRECIOS = {};

  function calcularPrecios(dolar) {
    const r = CONFIG.dolar.redondeo || 1;
    const base = CONFIG.dolar.dolarDeTusPrecios;
    Object.entries(CONFIG.usd).forEach(([key, s]) => {
      ['privado', 'compartido'].forEach((tipo) => {
        const t = s[tipo];
        const subida = Math.max(0, (s.costoUSD * (dolar - base)) / t.clientes);
        PRECIOS[key + '.' + tipo] = t.precio + Math.round(subida / r) * r;
      });
    });
  }

  function aplicarPrecios() {
    $$('[data-precio]').forEach((el) => { const v = PRECIOS[el.dataset.precio]; if (v) el.textContent = v + ' Bs'; });
    $$('[data-precio-num]').forEach((el) => { const v = PRECIOS[el.dataset.precioNum]; if (v) el.textContent = v; });
    $$('[data-usd]').forEach((el) => { const v = PRECIOS[el.dataset.usd]; if (v) el.dataset.price = v; });

    // Combos listos: suma por separado y descuento por plataforma extra
    const chips = $$('.combo-options input');
    $$('.combo-preset[data-auto]').forEach((b) => {
      const names = b.dataset.combo.split('|');
      const separado = names.reduce((t, n) => {
        const i = chips.find((c) => c.value === n);
        return t + Number(i ? i.dataset.price : 0);
      }, 0);
      const precio = separado - (names.length - 1) * CONFIG.dolar.descuentoCombo;
      b.dataset.price = precio; b.dataset.separate = separado;
      const cp = $('.cp-price', b), old = $('s', b);
      if (cp) cp.textContent = precio + ' Bs';
      if (old) old.textContent = separado + ' Bs';
    });

    // Mensajes de WhatsApp y la tele del inicio
    const n = PRECIOS;
    CONFIG.serviceMessages.netflix = `¡Hola Cave Store! Quiero Netflix Premium. ¿Tienen perfil privado (${n['netflix.privado']} Bs) o compartido (${n['netflix.compartido']} Bs) disponible?`;
    CONFIG.serviceMessages.disney = `¡Hola Cave Store! Quiero un perfil de Disney+ (desde ${n['disney.compartido']} Bs). ¿Tienen disponible?`;
    CONFIG.channels.forEach((c) => {
      if (c.name === CONFIG.usd.netflix.nombre) c.price = `desde ${n['netflix.compartido']} Bs/mes`;
      if (c.name === CONFIG.usd.disney.nombre) c.price = `desde ${n['disney.compartido']} Bs/mes`;
    });
    const tvName = $('#tv-name'), tvPrice = $('#tv-price');
    const ch = tvName && CONFIG.channels.find((c) => c.name === tvName.textContent);
    if (ch && tvPrice) tvPrice.textContent = ch.price;
  }

  function initPreciosDolar() {
    calcularPrecios(CONFIG.dolar.dolarDeTusPrecios);
    aplicarPrecios();
    if (!CONFIG.dolar.automatico || !window.fetch) return;

    // Dólar del día (gratis, se guarda 12 h para no consultar a cada rato).
    // Si el dólar baja, tus precios se quedan como los pusiste.
    const KEY = 'cave_dolar', DOCE_HORAS = 12 * 60 * 60 * 1000;
    const usar = (tasa) => {
      const dolar = Math.max(Number(tasa) || 0, CONFIG.dolar.dolarDeTusPrecios);
      calcularPrecios(dolar);
      aplicarPrecios();
      initWhatsApp();
      document.dispatchEvent(new Event('cave:precios'));
    };
    try {
      const c = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (c && Date.now() - c.t < DOCE_HORAS) { usar(c.v); return; }
    } catch (e) { /* sin almacenamiento: seguimos */ }

    fetch('https://open.er-api.com/v6/latest/USD')
      .then((r) => r.json())
      .then((d) => {
        const v = d && d.rates && d.rates.BOB;
        if (!v) return;
        try { localStorage.setItem(KEY, JSON.stringify({ v, t: Date.now() })); } catch (e) { /* ok */ }
        usar(v);
      })
      .catch(() => { /* sin internet: se quedan tus precios */ });
  }

  /* 2c. Cuenta regresiva de Black Friday (se oculta sola al terminar) ---- */
  function initBlackFriday() {
    const sec = $('#black-friday');
    if (!sec) return;
    const fin = new Date(sec.dataset.bfHasta).getTime();
    const ocultar = () => { sec.hidden = true; $$('a[href="#black-friday"]').forEach((a) => a.closest('li')?.remove()); };
    if (!fin || Date.now() >= fin) { ocultar(); return; }
    const d = $('#bf-d'), h = $('#bf-h'), m = $('#bf-m'), s = $('#bf-s');
    const dos = (n) => String(n).padStart(2, '0');
    const tick = () => {
      const t = Math.max(0, fin - Date.now());
      if (t === 0) { clearInterval(timer); ocultar(); return; }
      d.textContent = dos(Math.floor(t / 864e5));
      h.textContent = dos(Math.floor(t / 36e5) % 24);
      m.textContent = dos(Math.floor(t / 6e4) % 60);
      s.textContent = dos(Math.floor(t / 1e3) % 60);
    };
    const timer = setInterval(tick, 1000);
    tick();
  }

  /* 3. Portada: la tele se enciende y, al bajar, la cámara entra a la pantalla */
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const easeInOut = (t) => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  function initHeroTV() {
    const stage = $('.hero-stage');
    const screen = $('#tv-screen');
    if (!stage || !screen) return;

    // Video de ambiente de Flow (opcional)
    const ahorroDatos = navigator.connection && navigator.connection.saveData;
    const movil = window.matchMedia('(max-width: 820px)').matches;
    const videoSrc = movil && CONFIG.roomVideoMovil ? CONFIG.roomVideoMovil : CONFIG.roomVideo;
    if (videoSrc && !reduceMotion && !ahorroDatos) {
      const v = document.createElement('video');
      Object.assign(v, { muted: true, loop: true, autoplay: true, playsInline: true, preload: 'auto', src: videoSrc });
      v.style.opacity = '0';
      v.addEventListener('playing', () => { v.style.transition = 'opacity .6s ease'; v.style.opacity = '1'; }, { once: true });
      v.className = 'scene-video';
      v.setAttribute('aria-hidden', 'true');
      v.addEventListener('error', () => { v.hidden = true; });
      $('.scene-img').after(v);
    }

    // Precargar logos
    CONFIG.channels.forEach((c) => { const i = new Image(); i.src = c.img; });

    const logo = $('#tv-logo'), name = $('#tv-name'), price = $('#tv-price'), osd = $('#tv-osd');
    const N = CONFIG.channels.length;
    let index = 0, switchTimer = null;

    const show = (i) => {
      const c = CONFIG.channels[i];
      logo.src = c.img;
      name.textContent = c.name;
      price.textContent = c.price;
      osd.textContent = 'CH ' + String(i + 1).padStart(2, '0');
    };
    const goTo = (i) => {
      if (i === index) return;
      index = i;
      if (reduceMotion) { show(index); return; }
      screen.classList.add('is-switching');
      clearTimeout(switchTimer);
      switchTimer = setTimeout(() => { show(index); screen.classList.remove('is-switching'); }, 160);
    };

    requestAnimationFrame(() => screen.classList.add('is-on'));

    // Sin recorrido (sin JS de sobra o pantalla sin la clase): cambio automático como antes
    const tour = $('.hero-tour');
    let zapping = false;
    let timer = null;
    const start = () => { if (!timer && !zapping && !reduceMotion) timer = setInterval(() => goTo((index + 1) % N), CONFIG.channelSeconds * 1000); };
    const stop = () => { clearInterval(timer); timer = null; };
    setTimeout(start, 1600);
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
    if (!tour || !document.documentElement.classList.contains('js')) return;

    /* --- Cámara: encuadre inicial (tele arriba del texto) → pantalla completa --- */
    const hero = $('.hero', tour), scene = $('.scene', tour);
    const content = $('.hero-content', tour), shade = $('.hero-shade', tour);
    const W = 1672, H = 941;
    const TV = { x: .2595 * W, y: .129 * H, w: .48 * W, h: .404 * H };
    const tvC = { x: TV.x + TV.w / 2, y: TV.y + TV.h / 2 };
    let m = null, lastP = -1, ticking = false;

    const measure = () => {
      const vw = hero.clientWidth, vh = hero.clientHeight;
      const head = 76, pad = vw < 600 ? 16 : 32;
      const ch = content.offsetHeight + parseFloat(getComputedStyle(hero).paddingBottom);
      const box = { x: pad, y: head, w: Math.min(vw - pad * 2, vw * .74), h: Math.max(110, vh - ch - head - 20) };
      box.x = (vw - box.w) / 2;
      const s0 = Math.min(box.w / TV.w, box.h / TV.h);
      // horizontal: la pantalla llena todo · vertical (celular): acercar hasta que el canal llene el ancho
      const cover = Math.max(vw / TV.w, vh / TV.h) * 1.03;
      const s1 = vw < vh ? Math.min(cover, (vw / TV.w) * 3) : cover;
      m = { vw, vh, s0, s1, c0: { x: box.x + box.w / 2, y: box.y + box.h / 2 }, c1: { x: vw / 2, y: vh / 2 } };
      lastP = -1;
      update();
    };

    const progress = () => {
      const r = tour.getBoundingClientRect();
      return clamp(-r.top / Math.max(1, tour.offsetHeight - m.vh));
    };

    const update = () => {
      ticking = false;
      if (!m) return;
      const p = progress();
      if (Math.abs(p - lastP) < .0005) return;
      lastP = p;

      // cámara (zoom en escala logarítmica para que se sienta parejo)
      const t = easeInOut(clamp((p - .04) / .82));
      const s = m.s0 * Math.pow(m.s1 / m.s0, t);
      const cx = m.c0.x + (m.c1.x - m.c0.x) * t;
      const cy = m.c0.y + (m.c1.y - m.c0.y) * t;
      scene.style.transform = `translate3d(${(cx - tvC.x * s).toFixed(2)}px, ${(cy - tvC.y * s).toFixed(2)}px, 0) scale(${s.toFixed(4)})`;

      // el texto se va al empezar a bajar
      const f = clamp(p / .12);
      content.style.opacity = (1 - f).toFixed(3);
      content.style.transform = f ? `translateY(${(f * 28).toFixed(1)}px)` : '';
      content.style.visibility = f >= 1 ? 'hidden' : '';
      shade.style.opacity = (1 - f).toFixed(3);

      // canales: el scroll manda una vez que empezaste a bajar
      const nowZapping = p > .02;
      if (nowZapping !== zapping) { zapping = nowZapping; zapping ? stop() : start(); }
      tour.classList.toggle('is-zapping', p > .12 && p < .9);
      if (zapping) goTo(Math.min(N - 1, Math.floor(clamp((p - .1) / .82) * N)));
    };

    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    if ('ResizeObserver' in window) new ResizeObserver(measure).observe(hero);
    else window.addEventListener('resize', measure);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    measure();
  }

  /* 3b. Clientes: testimonios y cifras reales ----------------------------- */
  function initClientes() {
    const sec = $('#clientes');
    if (!sec || !CONFIG.clientes) return;
    const demo = /[?&]demo\b/.test(location.search);
    const items = CONFIG.clientes.testimonios.filter((t) => demo || t.real === true);
    const stats = CONFIG.clientes.stats || [];
    if (!items.length && !stats.length) return;

    const esc = (v) => String(v || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const grid = $('#proof-grid');
    grid.innerHTML = items.map((t) => `
      <li class="proof-card">
        ${t.real === true ? '' : '<span class="proof-demo">Ejemplo</span>'}
        ${t.captura ? `<img src="${esc(t.captura)}" alt="Captura del mensaje de ${esc(t.nombre)}" loading="lazy">` : ''}
        ${t.texto ? `<blockquote>${esc(t.texto)}</blockquote>` : ''}
        <p class="proof-who"><span><b>${esc(t.nombre)}</b>${t.ciudad ? ' · ' + esc(t.ciudad) : ''}</span>${t.plataforma ? `<span class="proof-plat">${esc(t.plataforma)}</span>` : ''}</p>
      </li>`).join('');

    const dl = $('#proof-stats');
    if (stats.length) {
      dl.innerHTML = stats.map((x) => `<div><dt>${esc(x.etiqueta)}</dt><dd>${esc(x.valor)}</dd></div>`).join('');
      dl.hidden = false;
    }
    sec.hidden = false;
  }

  /* 4. Marquesina infinita ----------------------------------------------- */
  function initMarquee() {
    const track = $('.marquee-track');
    const list = $('.marquee-list', track || document);
    if (!track || !list) return;
    const clone = list.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    track.appendChild(clone);
  }

  /* 5. Header y enlace activo -------------------------------------------- */
  function initHeader() {
    const header = $('.site-header');
    const fab = $('.floating-whatsapp-btn');
    const onScroll = () => {
      const y = window.scrollY;
      header && header.classList.toggle('scrolled', y > 30);
      fab && fab.classList.toggle('show', y > window.innerHeight * 0.6);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (!('IntersectionObserver' in window)) return;
    const links = $$('.nav-link');
    const map = new Map(links.map((l) => [l.getAttribute('href').slice(1), l]));
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((l) => l.classList.remove('active'));
        const link = map.get(e.target.id);
        if (link) link.classList.add('active');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach((s) => spy.observe(s));
  }

  /* 6. Menú móvil --------------------------------------------------------- */
  function initMobileMenu() {
    const toggle = $('.mobile-toggle');
    const drawer = $('.mobile-drawer');
    const overlay = $('.mobile-drawer-overlay');
    if (!toggle || !drawer || !overlay) return;

    const setOpen = (open) => {
      drawer.classList.toggle('open', open);
      overlay.classList.toggle('active', open);
      document.body.style.overflow = open ? 'hidden' : '';
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    };
    toggle.addEventListener('click', () => setOpen(!drawer.classList.contains('open')));
    overlay.addEventListener('click', () => setOpen(false));
    $$('a', drawer).forEach((a) => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
  }

  /* 7. Filtros del catálogo (con transición) ----------------------------- */
  function initFilters() {
    const btns = $$('.filter-btn');
    const cards = $$('.service-card');
    if (!btns.length) return;

    btns.forEach((btn) => btn.addEventListener('click', () => {
      btns.forEach((b) => { b.classList.toggle('active', b === btn); b.setAttribute('aria-pressed', String(b === btn)); });
      const f = btn.dataset.filter;
      const match = (c) => f === 'all' || c.dataset.category.split(' ').includes(f);

      cards.forEach((c) => { if (!match(c) && !c.classList.contains('is-hidden')) c.classList.add('is-hiding'); });
      setTimeout(() => {
        cards.forEach((c, i) => {
          c.classList.remove('is-hiding', 'is-entering');
          if (match(c)) {
            c.classList.remove('is-hidden');
            void c.offsetWidth;
            c.style.animationDelay = (i % 4) * 50 + 'ms';
            c.classList.add('is-entering');
          } else {
            c.classList.add('is-hidden');
          }
        });
      }, reduceMotion ? 0 : 220);
    }));
  }

  /* 8. Luz que sigue al cursor en las tarjetas ---------------------------- */
  function initCardSpotlight() {
    if (!window.matchMedia('(hover: hover)').matches) return;
    $$('.service-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });
  }

  /* 9. Arma tu combo ------------------------------------------------------ */
  function initComboBuilder() {
    const inputs = $$('.combo-options input');
    const send = $('#combo-send');
    const count = $('#combo-count');
    const label = $('#combo-count-label');
    const note = $('#combo-note');
    const presets = $$('.combo-preset');
    if (!inputs.length || !send) return;

    presets.forEach((b) => b.addEventListener('click', () => {
      const want = b.dataset.combo.split('|');
      inputs.forEach((i) => {
        const on = want.includes(i.value);
        if (i.checked !== on) {
          i.checked = on;
          const chip = i.closest('.combo-chip');
          chip.classList.remove('pop'); void chip.offsetWidth; chip.classList.add('pop');
        }
      });
      update();
    }));

    const update = () => {
      const chosen = inputs.filter((i) => i.checked);
      const n = chosen.length;
      const sum = chosen.reduce((t, i) => t + Number(i.dataset.price || 0), 0);

      count.textContent = n;
      count.classList.remove('bump'); void count.offsetWidth; count.classList.add('bump');
      label.textContent = n === 1 ? 'plataforma elegida' : 'plataformas elegidas';

      const key = chosen.map((i) => i.value).sort().join('|');
      const preset = presets.find((b) => b.dataset.combo.split('|').sort().join('|') === key);
      presets.forEach((b) => b.classList.toggle('active', b === preset));

      if (n === 0) note.textContent = 'Elige al menos dos para armar un combo.';
      else if (n === 1) note.textContent = 'Elige una más para que sea combo.';
      else if (preset) note.innerHTML = `Precio combo: <strong>${preset.dataset.price} Bs/mes</strong> (por separado ${preset.dataset.separate} Bs).`;
      else note.textContent = `Por separado serían ${sum} Bs/mes. Escríbenos y te damos precio especial.`;

      const ready = n >= 2;
      send.classList.toggle('is-disabled', !ready);
      send.setAttribute('aria-disabled', String(!ready));

      const names = chosen.map((i) => i.value).join(', ');
      const msg = !ready ? CONFIG.comboMessage
        : preset ? `¡Hola Cave Store! Quiero el combo ${names} a ${preset.dataset.price} Bs/mes. ¿Está disponible?`
        : `¡Hola Cave Store! Quiero armar un combo con: ${names}. ¿Cuál sería el precio especial?`;
      send.href = waUrl(msg);
    };

    document.addEventListener('cave:precios', () => update());
    inputs.forEach((i) => i.addEventListener('change', () => {
      const chip = i.closest('.combo-chip');
      chip.classList.remove('pop'); void chip.offsetWidth; chip.classList.add('pop');
      update();
    }));
    update();
    count.classList.remove('bump');
  }

  /* 10. Línea de progreso de los pasos ----------------------------------- */
  function initStepsProgress() {
    const steps = $('#steps');
    if (!steps) return;
    const items = $$('.step', steps);

    const onScroll = () => {
      const r = steps.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.75 - r.top) / (r.height + vh * 0.25)));
      steps.style.setProperty('--progress', p.toFixed(3));
      items.forEach((it, i) => it.classList.toggle('is-lit', p >= i / items.length + 0.02 || p === 1));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
  }

  /* 11. FAQ --------------------------------------------------------------- */
  function initFaq() {
    const items = $$('.faq-item');
    items.forEach((item) => {
      const btn = $('.faq-question-btn', item);
      btn.addEventListener('click', () => {
        const open = !item.classList.contains('active');
        items.forEach((o) => { o.classList.remove('active'); $('.faq-question-btn', o).setAttribute('aria-expanded', 'false'); });
        item.classList.toggle('active', open);
        btn.setAttribute('aria-expanded', String(open));
      });
    });
  }

  /* 12. Aparición suave de secciones -------------------------------------- */
  function initReveal() {
    if (reduceMotion || !('IntersectionObserver' in window)) return;
    const els = $$('.section-header, .combo-panel, .steps, .trust-row, .faq-layout, .contact-card');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('revealed'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    els.forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight) { el.classList.add('reveal'); io.observe(el); }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const year = $('#year'); if (year) year.textContent = new Date().getFullYear();
    initPreciosDolar();
    initBlackFriday();
    initWhatsApp();
    initHeroTV();
    initClientes();
    initMarquee();
    initHeader();
    initMobileMenu();
    initFilters();
    initCardSpotlight();
    initComboBuilder();
    initStepsProgress();
    initFaq();
    initReveal();
  });

  window.__CAVE_STORE__ = CONFIG;
})();
