Attempting to perform the InitializeDefaultDrives operation on the 'FileSystem' provider failed.

(function(){
  'use strict';

  var nav     = document.getElementById('siteNav');
  var bar     = document.getElementById('scrollBar');
  var toggle  = document.getElementById('navToggle');
  var links   = document.getElementById('navLinks');
  var navAs   = Array.prototype.slice.call(links.querySelectorAll('a[href^="#"]'));
  var ticking = false;

  /* ---- scroll: nav, barra de progreso y enlace activo (una sola pasada por frame) ---- */
  var sections = navAs
    .map(function(a){ return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);

  function onScroll(){
    var y = window.scrollY || window.pageYOffset;
    nav.classList.toggle('scrolled', y > 30);

    var max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(y / max, 1) : 0) + ')';

    var current = null;
    for (var i = 0; i < sections.length; i++){
      if (sections[i].getBoundingClientRect().top <= 140) current = sections[i];
    }
    for (var j = 0; j < navAs.length; j++){
      navAs[j].classList.toggle('active', !!current && navAs[j].getAttribute('href') === '#' + current.id);
    }
    ticking = false;
  }

  window.addEventListener('scroll', function(){
    if (!ticking){ ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  /* ---- menú móvil ---- */
  function setMenu(open){
    links.classList.toggle('open', open);
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  toggle.addEventListener('click', function(){ setMenu(!links.classList.contains('open')); });
  links.addEventListener('click', function(e){ if (e.target.tagName === 'A') setMenu(false); });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape') setMenu(false); });

  /* ---- revelado al entrar en pantalla ---- */
  var revealSel = '.section-head, .content-intro, .about-copy > p, .about-actions, .path-card,' +
                  '.video-card, .feature-item, .svc-row, .tool-card, .photo-card,' +
                  '.events-copy > p, .chip-cloud, .cta-section h2, .cta-section p, .cta-contacts';
  var revealEls = Array.prototype.slice.call(document.querySelectorAll(revealSel));

  if ('IntersectionObserver' in window){
    var revealIO = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if (entry.isIntersecting){
          entry.target.classList.add('is-in');
          revealIO.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealEls.forEach(function(el){ revealIO.observe(el); });
  } else {
    revealEls.forEach(function(el){ el.classList.add('is-in'); });
  }
  document.documentElement.setAttribute('data-rv', 'ready');

  /* ---- TikTok: el player se incrusta y arranca solo cuando el video entra en pantalla ---- */
  var frames = Array.prototype.slice.call(document.querySelectorAll('.tt-frame'));

  function loadFrame(frame){
    if (frame.getAttribute('data-loaded')) return;
    var rawId = frame.getAttribute('data-tiktok') || '';
    if (!/^\d+$/.test(rawId)) return;
    frame.setAttribute('data-loaded', '1');

    var iframe = document.createElement('iframe');
    iframe.src = 'https://www.tiktok.com/player/v1/' + rawId +
                 '?autoplay=1&loop=1&controls=1&music_info=0&description=0&rel=0';
    iframe.title = frame.getAttribute('data-title') || 'Video de TikTok';
    iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.setAttribute('allowfullscreen', '');
    iframe.addEventListener('load', function(){ frame.classList.add('is-ready'); });
    frame.appendChild(iframe);
    /* si la red va lenta, se retira el esqueleto igual */
    setTimeout(function(){ frame.classList.add('is-ready'); }, 8000);
  }

  if ('IntersectionObserver' in window){
    var videoIO = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if (entry.isIntersecting){
          loadFrame(entry.target);
          videoIO.unobserve(entry.target);
        }
      });
    }, { rootMargin: '300px 0px' });
    frames.forEach(function(f){ videoIO.observe(f); });
  } else {
    frames.forEach(loadFrame);
  }
})();

