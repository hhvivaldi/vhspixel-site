(function () {
  var lang = 'es', reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function setLang(l) {
    lang = l; document.documentElement.lang = l;
    document.querySelectorAll('[data-pt]').forEach(function (el) {
      if (el.dataset.es === undefined) el.dataset.es = el.innerHTML;
      el.innerHTML = l === 'pt' ? el.dataset.pt : el.dataset.es;
    });
    document.querySelectorAll('footer a[data-pt]').forEach(function (a) { a.href = l === 'pt' ? '../privacidad.html#pt' : '../privacidad.html'; });
    document.querySelectorAll('[data-pt-placeholder]').forEach(function (el) {
      if (el.dataset.phEs === undefined) el.dataset.phEs = el.placeholder;
      el.placeholder = l === 'pt' ? el.dataset.ptPlaceholder : el.dataset.phEs;
    });
    document.querySelectorAll('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.lang === l ? 'true' : 'false'); });
    document.title = l === 'pt' ? 'Guia + Kit do Estúdio · VHS Pixel' : 'Guía + Kit del Estudio · VHS Pixel';
    try { localStorage.setItem('lang', l); } catch (e) {}
  }
  document.querySelectorAll('.lang button').forEach(function (b) { b.addEventListener('click', function () { setLang(b.dataset.lang); }); });
  var start = (navigator.language || '').toLowerCase().indexOf('pt') === 0 ? 'pt' : 'es';
  try { start = localStorage.getItem('lang') || start; } catch (e) {}
  setLang(start);

  var v = document.getElementById('hv'), chip = document.getElementById('hvchip');
  if (v) v.parentNode.addEventListener('click', function () {
    v.muted = !v.muted; if (!v.muted) { v.currentTime = 0; } v.play();
    if (chip) chip.style.display = v.muted ? '' : 'none';
  });

  var worlds = [].slice.call(document.querySelectorAll('.world'));
  worlds.forEach(function (w) {
    var d = document.createElement('div'); d.className = 'wbg'; d.setAttribute('aria-hidden', 'true');
    d.appendChild(document.createElement('i')); w.insertBefore(d, w.firstChild); w._i = d.firstChild;
  });
  var ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      ticking = false; var vh = innerHeight;
      worlds.forEach(function (w) {
        var r = w.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        if (!reduce) w._i.style.setProperty('--py', Math.max(-60, Math.min(60, (r.top + r.height / 2 - vh / 2) * -0.1)).toFixed(1) + 'px');
      });
    });
  }
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); onScroll();

  var stk = document.getElementById('sticky'), hh = document.getElementById('inicio'), li = document.getElementById('lista');
  function stkUpd() {
    if (!stk) return; var vh = innerHeight, past = hh.getBoundingClientRect().bottom < vh * 0.4;
    var r = li.getBoundingClientRect(), inL = r.top < vh * 0.6;
    stk.classList.toggle('on', past && !inL);
  }
  addEventListener('scroll', stkUpd, { passive: true }); stkUpd();

  var links = [].slice.call(document.querySelectorAll('.nav a'));
  if ('IntersectionObserver' in window) {
    var so = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) links.forEach(function (a) { a.classList.toggle('on', a.getAttribute('href') === '#' + x.target.id); }); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    worlds.forEach(function (w) { so.observe(w); });
  }
})();
