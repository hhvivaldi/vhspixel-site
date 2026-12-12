(function () {
  var RAW = 'https://raw.githubusercontent.com/hhvivaldi/vhs-pixel-media/main/';
  var EPS = [
    { img: 'ep30', mp4: '30-camaleon/ep30-camaleon.mp4', es: '¿Cómo dispara el camaleón la lengua?', pt: 'Como o camaleão dispara a língua?' },
    { img: 'ep29', mp4: '29-hielo/ep29-hielo.mp4', es: '¿Por qué flota el hielo?', pt: 'Por que o gelo boia?' },
    { img: 'ep28', mp4: '28-costra/ep28-costra.mp4', es: '¿Cómo se forma una costra?', pt: 'Como se forma uma casca de ferida?' },
    { img: 'ep26', mp4: '26-hipo/26-hipo-vhs-pixel.mp4', es: '¿Qué es el hipo?', pt: 'O que é o soluço?' }
  ];
  var lang = 'es';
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
    document.querySelectorAll('footer a[data-pt]').forEach(function (a) { a.href = 'privacidad.html' + (l === 'pt' ? '#pt' : ''); });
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
})();
