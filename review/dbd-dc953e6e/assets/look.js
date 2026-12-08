// Look Inside slider: arrows, page dots and keyboard on top of a native scroll-snap track (works without this file too).
(function () {
  'use strict';
  function init(v) {
    var track = v.querySelector('.track');
    var slides = Array.prototype.slice.call(track.querySelectorAll('.slide'));
    var prev = v.querySelector('.prev'), next = v.querySelector('.next'), dots = v.querySelector('.dots');
    if (!track || slides.length < 2) return;
    var cur = 0;
    slides.forEach(function (s, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', 'Page ' + (i + 1) + ' of ' + slides.length);
      b.addEventListener('click', function () { go(i); });
      dots.appendChild(b);
    });
    prev.hidden = next.hidden = dots.hidden = false;
    function go(i) {
      i = Math.max(0, Math.min(slides.length - 1, i));
      track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' });
      mark(i);
    }
    function mark(i) {
      cur = i;
      prev.disabled = i === 0;
      next.disabled = i === slides.length - 1;
      Array.prototype.forEach.call(dots.children, function (d, k) { d.setAttribute('aria-current', k === i ? 'true' : 'false'); });
    }
    prev.addEventListener('click', function () { go(cur - 1); });
    next.addEventListener('click', function () { go(cur + 1); });
    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1); }
    });
    var t;
    track.addEventListener('scroll', function () {
      clearTimeout(t);
      t = setTimeout(function () { mark(Math.round(track.scrollLeft / track.clientWidth)); }, 80);
    }, { passive: true });
    track.addEventListener('contextmenu', function (e) { if (e.target.tagName === 'IMG') e.preventDefault(); });
    mark(0);
  }

  // Tap-to-enlarge: opens the high-resolution page in a full-screen viewer; "Zoom in" doubles the size, and pinch-zoom works on phones.
  function lightbox() {
    var dlg = document.querySelector('dialog.lightbox');
    if (!dlg || typeof dlg.showModal !== 'function') return;   // older browsers: pages still show at full width in the slider
    var img = dlg.querySelector('img'), zb = dlg.querySelector('.lb-zoom');
    function open(src, alt) {
      img.src = src; img.alt = alt || 'Enlarged page';
      dlg.classList.remove('zoomed'); zb.textContent = 'Zoom in';
      dlg.showModal(); dlg.querySelector('.lb-scroll').scrollTop = 0;
    }
    document.addEventListener('click', function (e) {
      var t = e.target;
      if (t.matches && t.matches('.look .slide img[data-zoom]')) open(t.getAttribute('data-zoom'), t.alt);
      else if (t.matches && t.matches('.look .zoom-btn')) {
        var im = t.parentNode.querySelector('img'); open(t.getAttribute('data-zoom-src'), im && im.alt);
      }
    });
    zb.addEventListener('click', function () { var z = dlg.classList.toggle('zoomed'); zb.textContent = z ? 'Fit to screen' : 'Zoom in'; });
    dlg.querySelector('.lb-close').addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  }
  document.addEventListener('DOMContentLoaded', function () {
    Array.prototype.forEach.call(document.querySelectorAll('[data-look]'), init);
    lightbox();
  });
})();
