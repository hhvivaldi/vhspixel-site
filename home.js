(function () {
  var ENCARGO_URL = 'https://script.google.com/macros/s/AKfycbwsKQpXPkgI2Ef9eZtnxCMMx4u0WKktK_F8imRlYBqwLN-BE_fzkC3ll0QFMiyYrnNN/exec';
  // topic: body | things | nature. views: opcional, solo si hay cifra verificada.
  var EPS = [
    { n: 18, t: 'body', views: 42301, es: '¿Qué pasa en tu piel cuando te haces un tatuaje?', pt: 'O que acontece na pele quando você faz uma tatuagem?' },
    { n: 14, t: 'body', views: 41214, es: '¿Por qué pican tanto las picaduras de mosquito?', pt: 'Por que a picada de mosquito coça tanto?' },
    { n: 17, t: 'body', views: 9935, es: '¿Por qué se te duerme el pie?', pt: 'Por que o pé dorme?' },
    { n: 15, t: 'body', views: 6770, es: '¿Por qué se arrugan los dedos en el agua?', pt: 'Por que os dedos enrugam na água?' },
    { n: 35, t: 'nature', es: '¿Por qué la luz de la luciérnaga no quema?', pt: 'Por que a luz do vaga-lume não queima?' },
    { n: 34, t: 'body', es: '¿Por qué se te pone la piel de gallina?', pt: 'Por que a pele fica arrepiada?' },
    { n: 33, t: 'body', es: '¿Por qué la cebolla te hace llorar?', pt: 'Por que a cebola faz você chorar?' },
    { n: 32, t: 'things', es: '¿Por qué la lasaña queda helada dentro?', pt: 'Por que a lasanha fica gelada por dentro?' },
    { n: 31, t: 'body', es: '¿Por qué hacen «pop» tus oídos en el avión?', pt: 'Por que seus ouvidos fazem «pop» no avião?' },
    { n: 30, t: 'nature', es: '¿Cómo dispara el camaleón la lengua?', pt: 'Como o camaleão dispara a língua?' },
    { n: 29, t: 'nature', es: 'El hielo está lleno de agujeros: ¿por eso flota?', pt: 'O gelo está cheio de buracos: por isso boia?' },
    { n: 28, t: 'body', es: '¿La costra es piel nueva? No: es sangre seca', pt: 'A casca de ferida é pele nova? Não: é sangue seco' },
    { n: 27, t: 'things', es: 'El Mentos no reacciona con la cola: ¿entonces?', pt: 'O Mentos não reage com a cola: então?' },
    { n: 26, t: 'body', views: 1924, es: '¿Por qué hacemos «hic»? El portazo de tu garganta', pt: 'Por que damos «hic»? A porta da garganta' }
  ];
  var lang = 'es', topic = 'all', order = 'views';
  var wall = document.getElementById('wall');
  var cards = [];
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var T = { es: { tap: 'Toca para oír', on: 'Sonando', views: ' vistas en Instagram · 13-12' },
            pt: { tap: 'Toque para ouvir', on: 'Tocando', views: ' visualizações no Instagram · 13-12' } };

  function el(tag, cls, txt) { var x = document.createElement(tag); if (cls) x.className = cls; if (txt) x.textContent = txt; return x; }
  function silence() { cards.forEach(function (o) { o.v.muted = true; o.el.classList.remove('on'); o.el.setAttribute('aria-pressed', 'false'); o.lab.textContent = T[lang].tap; }); }

  EPS.forEach(function (e) {
    var b = el('button', 'card vid'); b.type = 'button'; b.dataset.n = e.n; b.dataset.t = e.t; b.setAttribute('aria-pressed', 'false');
    b.style.viewTransitionName = 'ep' + e.n;
    var v = document.createElement('video');
    v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'none'; v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1;
    v.poster = 'v/ep' + e.n + '.webp'; v.dataset.src = 'v/ep' + e.n + '.mp4';
    var s = el('span', 'snd'), q = el('span', 'eq'); q.setAttribute('aria-hidden', 'true');
    q.appendChild(el('i')); q.appendChild(el('i')); q.appendChild(el('i'));
    var lab = el('u'); s.appendChild(q); s.appendChild(lab);
    var c = el('span', 'cap'), bar = el('span', 'bar');
    b.appendChild(v); b.appendChild(el('span', 'ep px', 'EP ' + e.n)); b.appendChild(s); b.appendChild(c); b.appendChild(bar);
    wall.appendChild(b); e.el = b; e.v = v; e.cap = c; e.lab = lab;
    cards.push(e);
    v.addEventListener('timeupdate', function () { if (!v.muted && v.duration) b.style.setProperty('--p', (v.currentTime / v.duration).toFixed(3)); });
    b.addEventListener('click', function () {
      var on = !v.muted && !v.paused;
      silence();
      if (!on) {
        load(v); v.muted = false; v.currentTime = 0; b.style.setProperty('--p', 0);
        v.play().catch(function () {});
        b.classList.add('on'); b.setAttribute('aria-pressed', 'true'); lab.textContent = T[lang].on;
      }
    });
  });

  function load(v) { if (!v.src && v.dataset.src) { v.src = v.dataset.src; } }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) {
        var v = x.target, c = v.parentNode;
        if (x.isIntersecting && !reduce) { load(v); var p = v.play(); if (p && p.catch) p.catch(function () {}); }
        else if (!x.isIntersecting) {
          v.pause();
          if (!v.muted) { v.muted = true; c.classList.remove('on'); c.setAttribute('aria-pressed', 'false'); }
        }
      });
    }, { threshold: 0.2, rootMargin: '120px 0px' });
    cards.forEach(function (e) { io.observe(e.v); });

    if (!reduce) {
      document.documentElement.classList.add('rv');
      document.querySelectorAll('.tapes li').forEach(function (li, i) { li.style.setProperty('--i', i); });
      var ro = new IntersectionObserver(function (en) {
        en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('seen'); ro.unobserve(x.target); } });
      }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
      document.querySelectorAll('[data-rv]').forEach(function (n) { ro.observe(n); });
    }
  }

  function render() {
    var list = cards.slice().sort(function (a, b) {
      if (order === 'views') { var va = a.views || -1, vb = b.views || -1; if (va !== vb) return vb - va; return b.n - a.n; }
      return order === 'new' ? b.n - a.n : a.n - b.n;
    });
    var k = 0;
    list.forEach(function (e, i) {
      var show = topic === 'all' || e.t === topic;
      e.el.style.order = (i + 1) * 10; e.el.hidden = !show;
      // ritmo del mural: el 1.º y el 10.º visibles van grandes (encaja sin huecos en 2, 4 y 6 columnas)
      e.el.classList.toggle('big', show && (k === 0 || k === 9));
      if (show) k++;
    });
    cards.forEach(function (e) {
      var vt = e.views ? e.views.toLocaleString('de-DE') + T[lang].views : '';
      e.cap.textContent = ''; e.cap.appendChild(document.createTextNode(e[lang]));
      if (vt) { var i = document.createElement('i'); i.textContent = vt; e.cap.appendChild(i); }
      e.lab.textContent = e.el.classList.contains('on') ? T[lang].on : T[lang].tap;
      e.el.setAttribute('aria-label', e[lang] + (vt ? ' · ' + vt : '') + ' · ' + T[lang].tap);
    });
  }
  function change(fn) {
    if (document.startViewTransition && !reduce) document.startViewTransition(fn); else fn();
  }
  function bindChips(id, attr, set) {
    var box = document.getElementById(id);
    box.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b) return;
      box.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      change(function () { set(b.dataset[attr]); render(); });
    });
  }
  bindChips('f-topic', 't', function (x) { topic = x; });
  bindChips('f-order', 'o', function (x) { order = x; });

  function setLang(l) {
    lang = l; document.documentElement.lang = l;
    document.querySelectorAll('[data-pt]').forEach(function (el) {
      if (el.dataset.es === undefined) el.dataset.es = el.innerHTML;
      el.innerHTML = l === 'pt' ? el.dataset.pt : el.dataset.es;
    });
    document.querySelectorAll('footer a[data-href-pt]').forEach(function (a) {
      if (!a.dataset.hes) a.dataset.hes = a.getAttribute('href');
      a.href = l === 'pt' ? a.dataset.hrefPt : a.dataset.hes;
    });
    document.querySelectorAll('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.lang === l ? 'true' : 'false'); });
    document.title = l === 'pt' ? 'VHS Pixel · O que ninguém vê, em 16 bits' : 'VHS Pixel · Lo que nadie ve, en 16 bits';
    var hl = document.querySelector('#encargo [name=idioma]'); if (hl) hl.value = l;
    var sb = document.querySelector('#encargo button[type=submit]'); if (sb && !sb.disabled) sb.textContent = l === 'pt' ? 'Enviar pedido' : 'Enviar encargo';
    render();
    try { localStorage.setItem('lang', l); } catch (e) {}
  }
  document.querySelectorAll('.lang button').forEach(function (b) { b.addEventListener('click', function () { setLang(b.dataset.lang); }); });
  var start = (navigator.language || '').toLowerCase().indexOf('pt') === 0 ? 'pt' : 'es';
  try { start = localStorage.getItem('lang') || start; } catch (e) {}
  setLang(start);

  var fe = document.getElementById('encargo');
  if (fe) fe.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var msg = fe.querySelector('.enc-msg'), btn = fe.querySelector('button[type=submit]');
    var em = fe.elements.email.value.trim();
    if (!fe.elements.nombre.value.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em) || !fe.elements.mensaje.value.trim()) {
      msg.textContent = lang === 'pt' ? 'Preencha nome, e-mail válido e o que quer explicar.' : 'Rellena nombre, un correo válido y qué quieres explicar.'; return;
    }
    if (!fe.elements.consent.checked) { msg.textContent = lang === 'pt' ? 'Marque a caixa de consentimento.' : 'Marca la casilla de consentimiento.'; return; }
    msg.textContent = '';
    fe.elements.pagina.value = location.href;
    var fd = new FormData(fe); fd.delete('consent'); fd.set('consentimiento', 'si');
    btn.disabled = true; btn.textContent = '…';
    fetch(ENCARGO_URL, { method: 'POST', body: fd, mode: 'no-cors' }).then(function () {
      fe.hidden = true; fe.parentNode.querySelector('.enc-ok').hidden = false;
    }, function () {
      btn.disabled = false; btn.textContent = lang === 'pt' ? 'Enviar pedido' : 'Enviar encargo';
      msg.textContent = lang === 'pt' ? 'Não foi possível enviar. Escreva para contato@vhspixel.com.' : 'No se pudo enviar. Escríbenos a contato@vhspixel.com.';
    });
  });
})();
