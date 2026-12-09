/* PART.1 reader: forward wheel / arrow keys from embedded pages to the deck.
   Inner scrollable areas keep native behaviour; otherwise one gesture = one page. */
(function () {
  var LOCK_MS = 820;
  var lockUntil = 0;

  function bannerH() {
    var v = getComputedStyle(document.documentElement).getPropertyValue('--banner');
    var n = parseFloat(v);
    return isNaN(n) ? 78 : n;
  }

  function pageEls() {
    return Array.prototype.slice.call(document.querySelectorAll('.page'));
  }

  function currentIndex(ps) {
    var idx = 0;
    ps.forEach(function (p, i) {
      if (p.getBoundingClientRect().top <= 120) idx = i;
    });
    return idx;
  }

  function go(dir) {
    var now = performance.now();
    if (now < lockUntil) return;
    var ps = pageEls();
    if (!ps.length) return;
    var i = currentIndex(ps);
    var t = Math.max(0, Math.min(ps.length - 1, i + dir));
    if (t === i) return;
    lockUntil = now + LOCK_MS;
    var top = ps[t].getBoundingClientRect().top + window.pageYOffset - bannerH();
    window.scrollTo({ top: top, behavior: 'smooth' });
  }

  window.addEventListener('message', function (e) {
    var d = e.data;
    if (!d || d.__deck !== 1) return;
    if (d.kind === 'wheel') go(d.delta > 0 ? 1 : -1);
    else if (d.kind === 'key') go(d.dir > 0 ? 1 : -1);
  });

  /* Static (image) mode: pages have no iframe to forward from, so intercept
     the wheel here and page by one screen. */
  var wheelAcc = 0;
  window.addEventListener('wheel', function (e) {
    if (!document.querySelector('.page')) return;
    if (!e.deltaY) return;
    e.preventDefault();
    var now = performance.now();
    if (now < lockUntil) { wheelAcc = 0; return; }
    wheelAcc += e.deltaY;
    if (Math.abs(wheelAcc) >= 36) {
      var dir = wheelAcc > 0 ? 1 : -1;
      wheelAcc = 0;
      go(dir);
    }
  }, { passive: false, capture: true });

  function isScrollable(el, win) {
    while (el && el !== win.document.body && el !== win.document.documentElement) {
      var cs = win.getComputedStyle(el);
      if (/(auto|scroll)/.test(cs.overflowY) && el.scrollHeight > el.clientHeight + 4) return true;
      el = el.parentElement;
    }
    return false;
  }

  function attach(frame) {
    if (!frame || frame.dataset.deckBound === '1') return;
    var doc;
    try { doc = frame.contentDocument; } catch (err) { return; }
    if (!doc) return;
    frame.dataset.deckBound = '1';
    var win = frame.contentWindow;

    doc.addEventListener('wheel', function (ev) {
      if (Math.abs(ev.deltaY) < 8) return;
      if (isScrollable(ev.target, win)) return;
      ev.preventDefault();
      try { win.parent.postMessage({ __deck: 1, kind: 'wheel', delta: ev.deltaY }, '*'); } catch (err) {}
    }, { passive: false, capture: true });

    doc.addEventListener('keydown', function (ev) {
      var tag = ev.target && ev.target.tagName;
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(tag) || (ev.target && ev.target.isContentEditable)) return;
      var dir = 0;
      if (ev.key === 'ArrowDown' || ev.key === 'PageDown' || ev.key === 'ArrowRight') dir = 1;
      if (ev.key === 'ArrowUp' || ev.key === 'PageUp' || ev.key === 'ArrowLeft') dir = -1;
      if (!dir) return;
      ev.preventDefault();
      try { win.parent.postMessage({ __deck: 1, kind: 'key', dir: dir }, '*'); } catch (err) {}
    }, { capture: true });
  }

  function fitFrames() {
    var mobile = window.matchMedia('(max-width:760px)').matches;
    var frames = document.querySelectorAll('.page.is-restored iframe');
    for (var i = 0; i < frames.length; i++) {
      var f = frames[i];
      if (!mobile) {
        if (f.style.height) f.style.height = '';
        continue;
      }
      try {
        var d = f.contentDocument;
        if (!d) continue;
        var h = Math.max(d.documentElement.scrollHeight, d.body ? d.body.scrollHeight : 0);
        if (h > 10 && Math.abs((parseFloat(f.style.height) || 0) - h) > 2) f.style.height = h + 'px';
      } catch (err) {}
    }
  }

  function fitStage() {
    var page = document.querySelector('.page.is-restored');
    var s = 1;
    if (page) {
      var cs = getComputedStyle(page);
      var w = page.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      var h = page.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      if (w > 10 && h > 10) s = Math.min(w / 1600, h / 900);
    }
    document.documentElement.style.setProperty('--page-fit', String(s));
  }

  function scan() {
    var frames = document.querySelectorAll('.page iframe');
    for (var i = 0; i < frames.length; i++) attach(frames[i]);
    fitFrames();
    fitStage();
  }

  function centerNav() {
    var nav = document.querySelector('.banner-links');
    if (!nav) return;
    var on = nav.querySelector('button.on');
    if (!on) return;
    var target = on.offsetLeft - nav.clientWidth / 2 + on.offsetWidth / 2;
    nav.scrollLeft = Math.max(0, target);
  }

  scan();
  var timer = setInterval(scan, 700);
  window.addEventListener('hashchange', function () { setTimeout(scan, 400); setTimeout(centerNav, 500); });
  window.addEventListener('load', function () { scan(); centerNav(); });
  window.addEventListener('resize', function () { setTimeout(scan, 300); centerNav(); });
  setTimeout(centerNav, 800);
  setTimeout(scan, 1500);
})();
