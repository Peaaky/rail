// RAIL, le site : le menu sur petit écran, et le téléchargement sur téléphone.
(function(){
  var html = document.documentElement;

  // ── Le menu (petits écrans) ──
  var btn = document.querySelector('.menu-btn'), nav = document.getElementById('menu');
  function setMenu(open){ btn.setAttribute('aria-expanded', open ? 'true' : 'false'); html.classList.toggle('menu-open', open); }
  if(btn && nav){
    btn.addEventListener('click', function(){ setMenu(btn.getAttribute('aria-expanded') !== 'true'); });
    nav.addEventListener('click', function(e){ if(e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function(e){ if(e.key === 'Escape' && html.classList.contains('menu-open')){ setMenu(false); btn.focus(); } });
  }

  // ── La vidéo : le lecteur YouTube remplace l'image au clic (rien n'est demandé à YouTube avant) ──
  var film = document.querySelector('.film a[data-video]');
  if(film) film.addEventListener('click', function(e){
    if(e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + film.dataset.video + '?autoplay=1&rel=0&playsinline=1';
    f.title = 'Vidéo de présentation de RAIL';
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    f.allowFullscreen = true;
    film.replaceWith(f); f.focus();
  });

  // ── Téléphone : RAIL s'installe sur un PC, on propose de garder le lien ──
  var phone = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent) || (matchMedia('(pointer: coarse)').matches && innerWidth < 900);
  if(!phone) return;
  html.classList.add('is-phone');
  var URL_SITE = 'https://rail-poker.com';
  document.querySelectorAll('a[href*="RAIL-Setup.exe"]').forEach(function(a){
    var box = document.createElement('div');
    box.className = 'on-pc';
    box.innerHTML = '<p><b>RAIL s’installe sur ton PC Windows.</b> Ouvre ce lien sur ton ordinateur pour le télécharger.</p>'
      + '<div class="on-pc-btns"><button type="button" class="btn btn-gold" data-act="copy">Copier le lien</button>'
      + (navigator.share ? '<button type="button" class="btn btn-line" data-act="share">Me l’envoyer</button>' : '') + '</div>'
      + '<p class="on-pc-done" role="status"></p>';
    a.insertAdjacentElement('afterend', box);
    var done = box.querySelector('.on-pc-done');
    box.addEventListener('click', function(e){
      var b = e.target.closest('button'); if(!b) return;
      if(b.dataset.act === 'share'){ navigator.share({ title: 'RAIL', url: URL_SITE }).catch(function(){}); return; }
      var ok = function(){ done.textContent = 'Lien copié. Colle-le sur ton PC, ou envoie-le toi.'; };
      if(navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(URL_SITE).then(ok, function(){ done.textContent = URL_SITE; });
      else done.textContent = URL_SITE;
    });
  });
})();
