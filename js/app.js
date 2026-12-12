(function () {
  var ENCARGO_URL = 'https://script.google.com/macros/s/AKfycbwsKQpXPkgI2Ef9eZtnxCMMx4u0WKktK_F8imRlYBqwLN-BE_fzkC3ll0QFMiyYrnNN/exec';
  var RAW = 'https://raw.githubusercontent.com/hhvivaldi/vhs-pixel-media/main/';
  var EPS = [
    { img: 'ep30', mp4: '30-camaleon/ep30-camaleon.mp4', es: '¿Cómo dispara el camaleón la lengua?', pt: 'Como o camaleão dispara a língua?' },
    { img: 'ep29', mp4: '29-hielo/ep29-hielo.mp4', es: '¿Por qué flota el hielo?', pt: 'Por que o gelo boia?' },
    { img: 'ep28', mp4: '28-costra/ep28-costra.mp4', es: '¿Cómo se forma una costra?', pt: 'Como se forma uma casca de ferida?' },
    { img: 'ep27', mp4: '27-mentos-cola/ep27-mentos-cola.mp4', es: '¿Por qué explota la cola con Mentos?', pt: 'Por que a cola explode com Mentos?' }
  ];
  var lang = 'es';
  /* hero: tramo con la lengua en acción (ep30, 9 s a 13,5 s) en bucle */
  var hv = document.getElementById('heroVideo'), HS = 9, HE = 13.5;
  if (hv) {
    hv.removeAttribute('loop'); hv.preload = 'metadata';
    var seek = function () { try { hv.currentTime = HS; } catch (e) {} };
    if (hv.readyState >= 1) seek(); else hv.addEventListener('loadedmetadata', seek, { once: true });
    hv.addEventListener('timeupdate', function () { if (hv.currentTime >= HE || hv.currentTime < HS - 0.5) { hv.currentTime = HS; hv.play().catch(function () {}); } });
    hv.addEventListener('ended', function () { hv.currentTime = HS; hv.play().catch(function () {}); });
  }
  var grid = document.getElementById('grid');
  var vids = [];

  EPS.forEach(function (e) {
    var f = document.createElement('figure'); f.className = 'ep';
    var fr = document.createElement('div'); fr.className = 'frame';
    var v = document.createElement('video');
    v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'metadata'; v.poster = 'img/' + e.img + '.png';
    v.src = RAW + e.mp4;
    var s = document.createElement('span'); s.className = 'snd'; s.textContent = '\u266A';
    fr.appendChild(v); fr.appendChild(s);
    var h = document.createElement('h3'); e.h = h;
    f.appendChild(fr); f.appendChild(h); grid.appendChild(f);
    vids.push(v);
    fr.addEventListener('click', function () {
      var on = v.muted;
      vids.forEach(function (o) { o.muted = true; });
      v.muted = !on ? true : false;
      if (v.muted === false) { v.currentTime = 0; }
      v.play();
      document.querySelectorAll('.snd').forEach(function (x) { x.style.display = ''; });
      if (!v.muted) s.style.display = 'none';
    });
  });

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) {
        if (x.isIntersecting) { var p = x.target.play(); if (p && p.catch) p.catch(function () {}); }
        else { x.target.pause(); x.target.muted = true; }
      });
    }, { threshold: 0.5 });
    vids.forEach(function (v) { io.observe(v); });
  }

  function setLang(l) {
    lang = l;
    document.documentElement.lang = l;
    document.querySelectorAll('[data-pt]').forEach(function (el) {
      if (el.dataset.es === undefined) el.dataset.es = el.innerHTML;
      el.innerHTML = l === 'pt' ? el.dataset.pt : el.dataset.es;
    });
    EPS.forEach(function (e) { e.h.textContent = e[l]; });
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.lang === l ? 'true' : 'false');
    });
    document.title = l === 'pt' ? 'VHS Pixel · O que ninguém vê, em 16 bits' : 'VHS Pixel · Lo que nadie ve, en 16 bits';
    var subj = l === 'pt' ? 'Encomenda de vídeo VHS Pixel' : 'Encargo de vídeo VHS Pixel';
    var body = l === 'pt'
      ? 'Olá! Quero encomendar um vídeo.\r\n\r\n1. O que você quer explicar?\r\n\r\n2. Para qual rede (TikTok, Reels, YouTube Shorts, tela, outra)?\r\n\r\n3. Para quando precisa?\r\n'
      : 'Hola, quiero encargar un vídeo.\r\n\r\n1. ¿Qué quieres explicar?\r\n\r\n2. ¿Para qué red (TikTok, Reels, YouTube Shorts, pantalla, otra)?\r\n\r\n3. ¿Para cuándo lo necesitas?\r\n';
    var href = 'mailto:contato@vhspixel.com?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(body);
    document.querySelectorAll('a.mail').forEach(function (a) { a.href = href; });
    var hl = document.querySelector('#encargo [name=idioma]'); if (hl) hl.value = l;
    var sb = document.querySelector('#encargo button[type=submit]'); if (sb && !sb.disabled) sb.textContent = l === 'pt' ? 'Enviar pedido' : 'Enviar encargo';
    document.querySelectorAll('footer a[data-pt]').forEach(function (a) { a.href = 'privacidad.html' + (l === 'pt' ? '#pt' : ''); });
    document.querySelectorAll('[data-pt-label]').forEach(function (el) {
      if (el.dataset.lblEs === undefined) el.dataset.lblEs = el.getAttribute('aria-label');
      el.setAttribute('aria-label', l === 'pt' ? el.dataset.ptLabel : el.dataset.lblEs);
    });
    document.querySelectorAll('[data-pt-placeholder]').forEach(function (el) {
      if (el.dataset.phEs === undefined) el.dataset.phEs = el.placeholder;
      el.placeholder = l === 'pt' ? el.dataset.ptPlaceholder : el.dataset.phEs;
    });
    try { localStorage.setItem('lang', l); } catch (e) {}
  }
  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.dataset.lang); });
  });
  var start = (navigator.language || '').toLowerCase().indexOf('pt') === 0 ? 'pt' : 'es';
  try { start = localStorage.getItem('lang') || start; } catch (e) {}
  setLang(start);

  /* ---- formulario de encargo (en la página, sin mailto) ---- */
  var fe = document.getElementById('encargo');
  if (fe) {
    fe.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var msg = fe.querySelector('.enc-msg'), btn = fe.querySelector('button[type=submit]');
      var em = fe.elements.email.value.trim();
      if (!fe.elements.nombre.value.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em) || !fe.elements.mensaje.value.trim()) {
        msg.textContent = lang === 'pt' ? 'Preencha nome, e-mail válido e o que quer explicar.' : 'Rellena nombre, un correo válido y qué quieres explicar.'; return;
      }
      if (!fe.elements.consent.checked) {
        msg.textContent = lang === 'pt' ? 'Marque a caixa de consentimento.' : 'Marca la casilla de consentimiento.'; return;
      }
      msg.textContent = '';
      if (!/^https:\/\//.test(ENCARGO_URL)) {
        msg.textContent = lang === 'pt' ? 'O envio por formulário abre em breve. Por enquanto, escreva para contato@vhspixel.com.' : 'El envío por formulario abre muy pronto. Mientras tanto, escríbenos a contato@vhspixel.com.';
        return;
      }
      fe.elements.pagina.value = location.href;
      var fd = new FormData(fe); fd.delete('consent'); fd.set('consentimiento', 'si');
      btn.disabled = true; btn.textContent = lang === 'pt' ? 'Enviando…' : 'Enviando…';
      var done = function () { fe.hidden = true; fe.parentNode.querySelector('.enc-ok').hidden = false; };
      fetch(ENCARGO_URL, { method: 'POST', body: fd, mode: 'no-cors' }).then(done, function () {
        btn.disabled = false; btn.textContent = lang === 'pt' ? 'Enviar pedido' : 'Enviar encargo';
        msg.textContent = lang === 'pt' ? 'Não foi possível enviar. Escreva para contato@vhspixel.com.' : 'No se pudo enviar. Escríbenos a contato@vhspixel.com.';
      });
    });
  }

  /* ---- mundos: fondo con parallax, partículas, ancla activa ---- */
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var worlds = [].slice.call(document.querySelectorAll('.world'));
  worlds.forEach(function (w) {
    var d = document.createElement('div'); d.className = 'wbg'; d.setAttribute('aria-hidden', 'true');
    d.appendChild(document.createElement('i')); w.insertBefore(d, w.firstChild);
    w._i = d.firstChild;
  });
  var ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var vh = window.innerHeight;
      worlds.forEach(function (w) {
        var r = w.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        if (!reduce) w._i.style.setProperty('--py', Math.max(-60, Math.min(60, (r.top + r.height / 2 - vh / 2) * -0.1)).toFixed(1) + 'px');
      });
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  var stk = document.getElementById('sticky'), hh = document.getElementById('inicio'), ec = document.getElementById('encarga');
  function stkUpd() {
    if (!stk) return;
    var vh = window.innerHeight, past = hh && hh.getBoundingClientRect().bottom < vh * 0.4;
    var r = ec ? ec.getBoundingClientRect() : null, inEnc = r && r.top < vh * 0.6 && r.bottom > vh * 0.2;
    stk.classList.toggle('on', !!past && !inEnc);
  }
  window.addEventListener('scroll', stkUpd, { passive: true }); stkUpd();

  var links = [].slice.call(document.querySelectorAll('.nav a'));
  if ('IntersectionObserver' in window) {
    var so = new IntersectionObserver(function (en) {
      en.forEach(function (x) {
        if (x.isIntersecting) links.forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + x.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    worlds.forEach(function (w) { so.observe(w); });
  }

  /* partículas lentas (píxeles que flotan), sin destellos */
  var cv = document.getElementById('fx');
  if (cv && cv.getContext && !reduce) {
    var cx = cv.getContext('2d'), W, H, P = [];
    var cols = ['#f1cc84', '#4d8fd1', '#6cc2a3', '#e8e2d2'];
    function size() { W = cv.width = Math.ceil(innerWidth / 3); H = cv.height = Math.ceil(innerHeight / 3); }
    size(); addEventListener('resize', size);
    for (var k = 0; k < 40; k++) P.push({ x: Math.random(), y: Math.random(), v: 0.02 + Math.random() * 0.05, c: cols[k % 4], ph: Math.random() * 6.28 });
    cv.style.imageRendering = 'pixelated';
    var t0 = 0;
    (function frame(t) {
      cx.clearRect(0, 0, W, H);
      P.forEach(function (p) {
        p.y -= p.v / 60; if (p.y < -0.02) { p.y = 1.02; p.x = Math.random(); }
        cx.globalAlpha = 0.35 + 0.25 * Math.sin(t / 2600 + p.ph);
        cx.fillStyle = p.c; cx.fillRect((p.x * W) | 0, (p.y * H) | 0, 1, 1);
      });
      requestAnimationFrame(frame);
    })(0);
  }
})();
