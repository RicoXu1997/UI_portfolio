(() => {
  'use strict';

  const shell = document.getElementById('pageShell');
  const swatches = Array.from(document.querySelectorAll('.swatch'));
  const loopArrowBtn = document.getElementById('loopArrowBtn');
  const laPath = document.getElementById('laPath');
  const laHead = document.getElementById('laHead');
  const diamondBtn = document.getElementById('diamondBtn');
  const replayBtn = document.getElementById('replayBtn');
  const themeBtn = document.getElementById('themeBtn');
  const themeIcon = document.getElementById('themeIcon');
  const toast = document.getElementById('toast');
  const toastDot = document.getElementById('toastDot');
  const toastText = document.getElementById('toastText');

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const MOON_SVG = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
  const SUN_SVG = '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>';

  let theme = 'light';
  let toastTimer = null;
  let settleTimer = null;
  const copyTimers = new WeakMap();

  function showToast(msg, color) {
    toastText.textContent = msg;
    toastDot.style.backgroundColor = color || '#42C2A3';
    toast.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-show'), 1800);
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try { await navigator.clipboard.writeText(text); return true; }
      catch (err) { return fallbackCopy(text); }
    }
    return fallbackCopy(text);
  }

  swatches.forEach((sw) => {
    sw.addEventListener('click', async () => {
      shell.classList.add('is-settled');
      const hex = sw.dataset.hex;
      const ok = await copyText(hex);
      sw.classList.add('is-copied');
      clearTimeout(copyTimers.get(sw));
      copyTimers.set(sw, setTimeout(() => sw.classList.remove('is-copied'), 800));
      showToast(ok ? `已复制 ${hex}` : hex, hex);
    });
  });

  function drawLoopArrow() {
    const pLen = laPath.getTotalLength();
    const hLen = laHead.getTotalLength();
    laPath.style.transition = 'none';
    laHead.style.transition = 'none';
    laPath.style.strokeDasharray = `${pLen}`;
    laHead.style.strokeDasharray = `${hLen}`;
    if (prefersReducedMotion) {
      laPath.style.strokeDashoffset = '0';
      laHead.style.strokeDashoffset = '0';
      return;
    }
    laPath.style.strokeDashoffset = `${pLen}`;
    laHead.style.strokeDashoffset = `${hLen}`;
    laPath.getBoundingClientRect();

    laPath.style.transition = 'stroke-dashoffset 0.3s cubic-bezier(0.22, 0.85, 0.32, 1), stroke 0.3s ease';
    laHead.style.transition = 'stroke-dashoffset 0.14s ease-out 0.16s, stroke 0.3s ease';
    laPath.style.strokeDashoffset = '0';
    laHead.style.strokeDashoffset = '0';

    loopArrowBtn.classList.remove('is-burst');
    void loopArrowBtn.offsetWidth;
    loopArrowBtn.classList.add('is-burst');
  }

  function playEntrance() {
    clearTimeout(settleTimer);
    shell.classList.remove('is-playing', 'is-settled');
    void shell.offsetWidth;
    requestAnimationFrame(() => {
      shell.classList.add('is-playing');
      drawLoopArrow();
      settleTimer = setTimeout(() => shell.classList.add('is-settled'), 310);
    });
  }

  loopArrowBtn.addEventListener('click', drawLoopArrow);
  diamondBtn.addEventListener('click', playEntrance);

  replayBtn.addEventListener('click', () => {
    replayBtn.classList.remove('is-spinning');
    void replayBtn.offsetWidth;
    replayBtn.classList.add('is-spinning');
    playEntrance();
  });

  function applyTheme(next, persist) {
    theme = next;
    if (next === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      themeIcon.innerHTML = SUN_SVG;
    } else {
      document.documentElement.removeAttribute('data-theme');
      themeIcon.innerHTML = MOON_SVG;
    }
    if (persist) {
      try { localStorage.setItem('wdp_portfolio_theme', next); } catch (err) {}
    }
  }

  try {
    if (localStorage.getItem('wdp_portfolio_theme') === 'dark') applyTheme('dark', false);
  } catch (err) {}

  themeBtn.addEventListener('click', () => applyTheme(theme === 'dark' ? 'light' : 'dark', true));

  document.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (e.key === 'r' || e.key === 'R') replayBtn.click();
    else if (e.key === 't' || e.key === 'T') themeBtn.click();
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', playEntrance);
  } else {
    playEntrance();
  }
})();
