(function () {
  var NUM = '5493856086918';
  var N = 7; // cuadros: img/cuadro-1.jpg ... img/cuadro-N.jpg (reemplazar el archivo = cambiar la foto)
  var NS = 'http://www.w3.org/2000/svg';
  var grid = document.getElementById('grid');
  var root = document.documentElement;

  function chat() {
    var s = document.createElementNS(NS, 'svg');
    var u = document.createElementNS(NS, 'use');
    u.setAttribute('href', '#i-chat');
    s.appendChild(u);
    return s;
  }
  for (var i = 1; i <= N; i++) {
    var n = ('0' + i).slice(-2);
    var card = document.createElement('article');
    card.className = 'card rv';
    var img = document.createElement('img');
    img.src = 'img/cuadro-' + i + '.jpg';
    img.alt = 'Cuadro decorativo JOTA ' + n;
    img.loading = 'lazy';
    var meta = document.createElement('div');
    meta.className = 'meta';
    var h = document.createElement('h3');
    h.textContent = 'Cuadro ' + n;
    var a = document.createElement('a');
    a.href = 'https://wa.me/' + NUM + '?text=' +
      encodeURIComponent('Hola! Vi la web de JOTA y quiero consultar por el cuadro ' + n);
    a.target = '_blank';
    a.rel = 'noopener';
    a.appendChild(chat());
    a.appendChild(document.createTextNode('Consultar'));
    meta.appendChild(h);
    meta.appendChild(a);
    card.appendChild(img);
    card.appendChild(meta);
    grid.appendChild(card);
  }

  // Animaciones: completas / reducidas / sin (se guarda; si el storage falla, vale en la sesión)
  var modes = ['full', 'reduced', 'none'];
  var names = { full: 'completas', reduced: 'reducidas', none: 'sin animaciones' };
  var mode;
  try { mode = localStorage.getItem('jota_anim'); } catch (e) {}
  if (modes.indexOf(mode) < 0) {
    mode = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'none' : 'full';
  }
  var btn = document.getElementById('animbtn');
  function apply() {
    root.setAttribute('data-anim', mode);
    btn.textContent = 'Animaciones: ' + names[mode];
  }
  btn.addEventListener('click', function () {
    mode = modes[(modes.indexOf(mode) + 1) % 3];
    try { localStorage.setItem('jota_anim', mode); } catch (e) {}
    apply();
  });
  apply();

  // Aparición al hacer scroll (solo opacity/transform)
  var els = document.querySelectorAll('.rv');
  if (!('IntersectionObserver' in window)) {
    els.forEach(function (e) { e.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (list) {
    list.forEach(function (x) {
      if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); }
    });
  }, { threshold: 0.12 });
  els.forEach(function (e) { io.observe(e); });
})();
