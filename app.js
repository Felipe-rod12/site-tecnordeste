(function () {
  var C = window.TECNORDESTE || {};
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  // Contatos e WhatsApp
  var contatos = (C.contatos || []).filter(function (c) { return c && (c.whatsapp || c.telefone); });
  var soNum = function (c) {
    var n = String(c.whatsapp || c.telefone || '').replace(/\D/g, '');
    return n.indexOf('55') === 0 ? n : '55' + n;
  };
  var waLink = function (c) {
    return 'https://wa.me/' + soNum(c) + '?text=' + encodeURIComponent(C.mensagemWhatsapp || '');
  };
  var modal = document.getElementById('waModal');
  var ultimoFoco = null;
  var abreModal = function () {
    ultimoFoco = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    var b = modal.querySelector('.wa-op'); if (b) b.focus();
  };
  var fechaModal = function () {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (ultimoFoco) ultimoFoco.focus();
  };
  document.getElementById('waOpcoes').innerHTML = contatos.map(function (c) {
    return '<a class="wa-op" href="' + esc(waLink(c)) + '" target="_blank" rel="noopener">' +
      '<span class="avatar">' + esc((c.nome || '?').charAt(0)) + '</span>' +
      '<span><b>' + esc(c.nome) + '</b><small>' + esc(c.telefone || '') + '</small></span>' +
      '<svg aria-hidden="true"><use href="#i-wa"/></svg></a>';
  }).join('');
  $$('[data-wa]').forEach(function (a) {
    if (contatos.length === 1) { a.href = waLink(contatos[0]); a.target = '_blank'; a.rel = 'noopener'; return; }
    if (!contatos.length) return;
    a.addEventListener('click', function (e) { e.preventDefault(); abreModal(); });
  });
  $$('#waOpcoes a').forEach(function (a) { a.addEventListener('click', fechaModal); });
  document.getElementById('waFechar').addEventListener('click', fechaModal);
  modal.addEventListener('click', function (e) { if (e.target === modal) fechaModal(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) fechaModal(); });

  var lt = document.getElementById('listaTel');
  if (lt) lt.innerHTML = contatos.map(function (c) {
    return '<span class="pessoa">' + esc(c.nome) + ': <a href="tel:+' + soNum(c) + '">' + esc(c.telefone) + '</a> · <a href="' + esc(waLink(c)) + '" target="_blank" rel="noopener">WhatsApp</a></span>';
  }).join('');
  var emails = (C.emails || []).filter(Boolean);
  C.emails = emails.length ? emails : '';
  var le = document.getElementById('listaEmail');
  if (le) le.innerHTML = emails.map(function (m) { return '<a class="pessoa" href="mailto:' + esc(m) + '">' + esc(m) + '</a>'; }).join('');

  $$('[data-horario]').forEach(function (e) { e.textContent = C.horario || ''; });
  $$('[data-cnpj]').forEach(function (e) { e.textContent = C.cnpj || ''; });
  $$('[data-end]').forEach(function (e) { if (C.endereco) e.textContent = C.endereco; });
  $$('[data-insta]').forEach(function (a) { a.href = C.instagram || '#'; });
  $$('[data-insta-txt]').forEach(function (a) {
    var m = String(C.instagram || '').match(/instagram\.com\/([^\/?#]+)/);
    a.textContent = m ? '@' + m[1] : (C.instagram || '');
  });
  $$('[data-maps]').forEach(function (a) { if (C.linkGoogleMaps) a.href = C.linkGoogleMaps; });
  $$('[data-if]').forEach(function (e) { if (!C[e.getAttribute('data-if')]) e.hidden = true; });
  $$('[data-nota]').forEach(function (e) { if (C.notaGoogle) e.textContent = C.notaGoogle; });
  $$('[data-total]').forEach(function (e) { if (C.totalAvaliacoes) e.textContent = C.totalAvaliacoes; });

  // Avaliações
  var cores = ['#8a4b55', '#b4631f', '#5f7d8c', '#3b3633', '#AD8397'];
  var avals = (C.avaliacoes || []).filter(function (a) { return a && a.texto; });
  var boxA = document.getElementById('avals');
  if (boxA) {
    boxA.innerHTML = avals.map(function (a, i) {
      var n = Math.max(1, Math.min(5, a.estrelas || 5));
      return '<figure class="aval revela">' +
        '<span class="estrelas" aria-label="' + n + ' de 5 estrelas">' + '★★★★★'.slice(0, n) + '</span>' +
        '<blockquote>' + esc(a.texto) + '</blockquote>' +
        '<figcaption><span class="avatar" style="background:' + cores[i % cores.length] + '">' + esc((a.nome || '?').trim().charAt(0).toUpperCase()) + '</span>' +
        '<span><b>' + esc(a.nome) + '</b><small>Avaliação no Google</small></span></figcaption></figure>';
    }).join('');
    if (!avals.length) document.getElementById('avaliacoes').hidden = true;
  }

  // Projetos
  var boxP = document.getElementById('galeria');
  if (boxP) {
    var proj = (C.projetos || []).filter(function (p) { return p && p.foto; });
    if (proj.length) {
      boxP.innerHTML = proj.map(function (p) {
        return '<figure class="proj revela"><img src="' + esc(p.foto) + '" alt="' + esc(p.titulo || 'Projeto') + '" loading="lazy" width="900" height="675">' +
          ((p.titulo || p.tipo) ? '<figcaption>' + (p.tipo ? '<small>' + esc(p.tipo) + '</small>' : '') + (p.titulo ? '<b>' + esc(p.titulo) + '</b>' : '') + '</figcaption>' : '') +
          '</figure>';
      }).join('');
      if (proj.some(function (p) { return p.exemplo; })) document.getElementById('notaIlus').hidden = false;
    } else {
      var tipos = ['Concreto', 'Asfalto', 'Solos', 'Sondagem', 'Revestimentos', 'Consultoria'];
      boxP.innerHTML = tipos.map(function (t) {
        return '<div class="proj proj-vazio revela"><div><div class="faixas"></div><b>Foto de obra · ' + t + '</b><small>Espaço reservado para foto de projeto</small></div></div>';
      }).join('');
    }
  }

  // Topo: fica sólido ao rolar
  var topo = document.getElementById('topo');
  var onScroll = function () { topo.classList.toggle('solido', window.scrollY > 40); };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Menu móvel
  var hamb = document.getElementById('hamb'), menu = document.getElementById('menu');
  var fecha = function () { menu.classList.remove('aberto'); topo.classList.remove('menu-on'); hamb.setAttribute('aria-expanded', 'false'); };
  hamb.addEventListener('click', function () {
    var abre = !menu.classList.contains('aberto');
    menu.classList.toggle('aberto', abre); topo.classList.toggle('menu-on', abre);
    hamb.setAttribute('aria-expanded', String(abre));
  });
  $$('#menu a').forEach(function (a) { a.addEventListener('click', fecha); });

  // Animação de entrada
  $$('.srv, .ens, .passos li, .dif, .valores li, .faq details').forEach(function (e) { e.classList.add('revela'); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('ok'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    $$('.revela').forEach(function (e) { io.observe(e); });
  } else {
    $$('.revela').forEach(function (e) { e.classList.add('ok'); });
  }

  var ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();
})();
