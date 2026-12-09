/* Static-image / interactive-page mode switch.
   Injected into .banner-meta (top-right). Toggling flips window.__DYNAMIC__,
   persists the choice and asks React to re-render the page list. */
(function () {
  var KEY = 'pf-mode';

  function isDynamic() { return !!window.__DYNAMIC__; }

  function bannerH() {
    var v = getComputedStyle(document.documentElement).getPropertyValue('--banner');
    var n = parseFloat(v);
    return isNaN(n) ? 78 : n;
  }

  /* Remember which page is under the banner and how far into it we are. */
  function capturePage() {
    var ps = document.querySelectorAll('.page');
    if (!ps.length) return null;
    var b = bannerH(), best = null;
    for (var i = 0; i < ps.length; i++) {
      var r = ps[i].getBoundingClientRect();
      if (r.top <= b + 4) best = { id: ps[i].id, offset: Math.max(0, b - r.top) };
    }
    if (!best) best = { id: ps[0].id, offset: 0 };
    return best;
  }

  /* Mode switching can change page heights (especially the stacked mobile
     document layout). Keep the captured page pinned until layout settles. */
  function pinPage(pos) {
    if (!pos) return;
    var until = performance.now() + 4600;
    var cancelled = false;
    function cancel() { cancelled = true; }
    window.addEventListener('wheel', cancel, { once: true, passive: true });
    window.addEventListener('touchstart', cancel, { once: true, passive: true });
    function step() {
      if (cancelled || performance.now() > until) return;
      var el = document.getElementById(pos.id);
      if (el) {
        var b = bannerH();
        var top = el.getBoundingClientRect().top + window.pageYOffset;
        var target = top - b + pos.offset;
        if (Math.abs(window.pageYOffset - target) > 2) window.scrollTo(0, target);
      }
      requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function sync(sw) {
    var on = isDynamic();
    sw.setAttribute('aria-checked', on ? 'true' : 'false');
    var lbl = sw.querySelector('.mode-lbl');
    if (lbl) lbl.textContent = on ? '交互' : '图片';
    sw.title = on ? '当前：交互页面（点击切换为静态图片）' : '当前：静态图片（点击切换为交互页面）';
  }

  function toggle(sw) {
    var __pos = capturePage();
    var __h0 = document.documentElement.scrollHeight;
    window.__DYNAMIC__ = !isDynamic();
    try { localStorage.setItem(KEY, window.__DYNAMIC__ ? 'dynamic' : 'static'); } catch (e) {}
    try {
      var u = new URL(location.href);
      if (window.__DYNAMIC__) u.searchParams.set('mode', 'dynamic');
      else u.searchParams.delete('mode');
      history.replaceState(null, '', u.toString());
    } catch (e) {}
    sw.classList.remove('is-fluid');
    void sw.offsetWidth;
    sw.classList.add('is-fluid');
    setTimeout(function () { sw.classList.remove('is-fluid'); }, 620);
    sync(sw);
    window.dispatchEvent(new Event('pf-mode'));
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        if (__pos && Math.abs(document.documentElement.scrollHeight - __h0) > 20) pinPage(__pos);
      });
    });
  }

  function mount() {
    var meta = document.querySelector('.banner-meta');
    if (!meta) return false;
    var existing = meta.querySelector('.mode-switch');
    if (existing) { sync(existing); return true; }

    var sw = document.createElement('button');
    sw.type = 'button';
    sw.className = 'mode-switch';
    sw.setAttribute('role', 'switch');
    sw.setAttribute('aria-label', '切换静态图片与交互页面');
        sw.innerHTML = '<span class="mode-glass">' +'<span class="mode-sheen"></span>' +
      '<span class="mode-fill"></span>' +
      '<span class="mode-knob"><span class="mode-glint"></span>' +
      '<svg class="mi mi-img" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.2" y="4.2" width="17.6" height="15.6" rx="2.8"/><circle cx="8.6" cy="9.4" r="1.5"/><path d="M4.2 17.4l5-5 3.6 3.6 2.9-2.9 4.1 4.1"/></svg>' +
      '<svg class="mi mi-live" viewBox="0 0 24 24" aria-hidden="true"><path d="M5.6 4l10.4 6.5-4.6 1.6-1.7 4.7z"/><path d="M17.6 15.4l.8 1.9 1.9.8-1.9.8-.8 1.9-.8-1.9-1.9-.8 1.9-.8z"/></svg>' +
      '</span></span><span class="mode-lbl"></span>';
    sync(sw);

    sw.addEventListener('click', function () { toggle(sw); });
    sw.addEventListener('keydown', function (e) {
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggle(sw); }
    });

    meta.insertBefore(sw, meta.firstChild);
    return true;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
  window.addEventListener('hashchange', function () { setTimeout(mount, 300); });
  setInterval(mount, 1200);
})();
