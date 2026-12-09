(() => {
  'use strict';

  /* ========================================================================
     1. DOM 引用与状态
     ======================================================================== */
  const shell = document.getElementById('pageShell');
  const mainStage = document.getElementById('mainStage');
  const diagramGrid = document.getElementById('diagramGrid');

  const tiers = Array.from(document.querySelectorAll('.pyr-tier'));
  const cards = Array.from(document.querySelectorAll('.insight-card'));
  const arrowGroups = Array.from(document.querySelectorAll('.wave-arrow-group'));
  const axisBtns = Array.from(document.querySelectorAll('[data-group-btn]'));

  const filterPill = document.getElementById('filterPill');
  const filterPillText = document.getElementById('filterPillText');
  const clearFilterBtn = document.getElementById('clearFilterBtn');

  const diamondBtn = document.getElementById('diamondBtn');
  const ooddBtn = document.getElementById('ooddBtn');
  const ooddGlyphs = Array.from(document.querySelectorAll('.oodd-glyph'));

  const infoBtn = document.getElementById('infoBtn');
  const auditBackdrop = document.getElementById('auditBackdrop');
  const auditDrawer = document.getElementById('auditDrawer');
  const auditCloseBtn = document.getElementById('auditCloseBtn');

  const replayBtn = document.getElementById('replayBtn');
  const themeBtn = document.getElementById('themeBtn');
  const themeIcon = document.getElementById('themeIcon');
  const printBtn = document.getElementById('printBtn');
  const toast = document.getElementById('toast');
  const toastText = document.getElementById('toastText');

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const state = {
    mode: null,   // 'tier' | 'group' | 'card' | null
    value: null,  // 't1'..'t4' | 'func' | 'emo' | '01'..'06'
    drawerOpen: false,
    theme: 'light'
  };

  const TIER_INFO = {
    t1: { label: 'L1 · 基本需求 → 01 / 02', lower: false },
    t2: { label: 'L2 · 细分场景 → 03', lower: false },
    t3: { label: 'L3 · 主观心理 → 04 / 05', lower: true },
    t4: { label: 'L4 · 潜在需求 → 06', lower: true }
  };

  const GROUP_INFO = {
    func: { label: '功能诉求 · 显性需求（01–03）', lower: false, tiers: ['t1', 't2'] },
    emo: { label: '感情诉求 · 隐性需求（04–06）', lower: true, tiers: ['t3', 't4'] }
  };

  const MOON_SVG = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
  const SUN_SVG = '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>';

  let toastTimer = null;
  const sparkRafs = {};

  function showToast(msg) {
    toastText.textContent = msg;
    toast.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-show'), 2100);
  }

  /* ========================================================================
     2. 4 条手绘波浪绿色箭头描边绘制 & 流光粒子发射
     ======================================================================== */
  function drawWaveArrow(tid, delayMs) {
    const path = document.getElementById(`wp_${tid}`);
    const head = document.getElementById(`wh_${tid}`);
    if (!path || !head) return;
    const pLen = path.getTotalLength();
    const hLen = head.getTotalLength();

    path.style.transition = 'none';
    head.style.transition = 'none';
    path.style.strokeDasharray = `${pLen}`;
    head.style.strokeDasharray = `${hLen}`;

    if (prefersReducedMotion) {
      path.style.strokeDashoffset = '0';
      head.style.strokeDashoffset = '0';
      return;
    }

    path.style.strokeDashoffset = `${pLen}`;
    head.style.strokeDashoffset = `${hLen}`;
    path.getBoundingClientRect();

    const d = delayMs / 1000;
    const dur = 0.3;
    path.style.transition = `stroke-dashoffset ${dur}s cubic-bezier(0.22, 0.85, 0.32, 1) ${d}s, stroke 0.3s ease, filter 0.3s ease, stroke-width 0.3s ease`;
    head.style.transition = `stroke-dashoffset 0.14s ease-out ${d + dur - 0.08}s, stroke 0.3s ease, filter 0.3s ease, stroke-width 0.3s ease`;
    path.style.strokeDashoffset = '0';
    head.style.strokeDashoffset = '0';
  }

  function drawAllArrows(baseDelay) {
    ['t1', 't2', 't3', 't4'].forEach((tid) => drawWaveArrow(tid, baseDelay));
  }

  function shootSpark(tid) {
    if (prefersReducedMotion || window.innerWidth <= 1080) return;
    const path = document.getElementById(`wp_${tid}`);
    const spark = document.getElementById(`ws_${tid}`);
    if (!path || !spark) return;
    if (sparkRafs[tid]) cancelAnimationFrame(sparkRafs[tid]);

    const total = path.getTotalLength();
    const dur = 300;
    const start = performance.now();
    spark.style.opacity = '1';

    function step(now) {
      const t = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - t, 2.2);
      const pt = path.getPointAtLength(eased * total);
      spark.setAttribute('cx', pt.x.toFixed(1));
      spark.setAttribute('cy', pt.y.toFixed(1));
      const fade = t < 0.14 ? t / 0.14 : (t > 0.82 ? (1 - t) / 0.18 : 1);
      spark.style.opacity = fade.toFixed(2);
      if (t < 1) {
        sparkRafs[tid] = requestAnimationFrame(step);
      } else {
        spark.style.opacity = '0';
        delete sparkRafs[tid];
      }
    }
    sparkRafs[tid] = requestAnimationFrame(step);
  }

  let settleTimer = null;
  function playEntrance() {
    clearTimeout(settleTimer);
    shell.classList.remove('is-playing', 'is-settled');
    void shell.offsetWidth;
    requestAnimationFrame(() => {
      shell.classList.add('is-playing');
      drawAllArrows(0);
      settleTimer = setTimeout(() => shell.classList.add('is-settled'), 310);
    });
  }

  /* ========================================================================
     3. 全页双向联动高亮（金字塔层级 <-> 01–06 卡片 <-> 箭头 <-> 诉求纵轴）
     ======================================================================== */
  function renderFocus() {
    const { mode, value } = state;

    tiers.forEach((el) => el.classList.remove('is-active'));
    cards.forEach((el) => el.classList.remove('is-active'));
    arrowGroups.forEach((el) => el.classList.remove('is-active'));
    axisBtns.forEach((el) => { el.classList.remove('is-active'); el.setAttribute('aria-pressed', 'false'); });
    diagramGrid.classList.remove('has-focus');
    filterPill.classList.remove('is-visible', 'is-mint');

    if (!mode || !value) return;

    diagramGrid.classList.add('has-focus');

    if (mode === 'tier') {
      const info = TIER_INFO[value];
      const grp = info.lower ? 'emo' : 'func';
      tiers.filter((t) => t.dataset.tier === value).forEach((t) => t.classList.add('is-active'));
      cards.filter((c) => c.dataset.tier === value).forEach((c) => c.classList.add('is-active'));
      arrowGroups.filter((a) => a.dataset.arrow === value).forEach((a) => a.classList.add('is-active'));
      axisBtns.filter((b) => b.dataset.groupBtn === grp).forEach((b) => { b.classList.add('is-active'); b.setAttribute('aria-pressed', 'true'); });
      filterPill.classList.toggle('is-mint', info.lower);
      filterPillText.textContent = info.label;
      filterPill.classList.add('is-visible');
    } else if (mode === 'group') {
      const g = GROUP_INFO[value];
      tiers.filter((t) => t.dataset.group === value).forEach((t) => t.classList.add('is-active'));
      cards.filter((c) => c.dataset.group === value).forEach((c) => c.classList.add('is-active'));
      arrowGroups.filter((a) => a.dataset.group === value).forEach((a) => a.classList.add('is-active'));
      axisBtns.filter((b) => b.dataset.groupBtn === value).forEach((b) => { b.classList.add('is-active'); b.setAttribute('aria-pressed', 'true'); });
      filterPill.classList.toggle('is-mint', g.lower);
      filterPillText.textContent = g.label;
      filterPill.classList.add('is-visible');
    } else if (mode === 'card') {
      const card = cards.find((c) => c.dataset.card === value);
      if (!card) return;
      const tid = card.dataset.tier;
      const grp = card.dataset.group;
      const title = card.querySelector('.ic-title').textContent;
      card.classList.add('is-active');
      tiers.filter((t) => t.dataset.tier === tid).forEach((t) => t.classList.add('is-active'));
      arrowGroups.filter((a) => a.dataset.arrow === tid).forEach((a) => a.classList.add('is-active'));
      axisBtns.filter((b) => b.dataset.groupBtn === grp).forEach((b) => { b.classList.add('is-active'); b.setAttribute('aria-pressed', 'true'); });
      filterPill.classList.toggle('is-mint', grp === 'emo');
      filterPillText.textContent = `${value} · ${title}`;
      filterPill.classList.add('is-visible');
    }
  }

  function toggleFocus(mode, value) {
    shell.classList.add('is-settled');
    if (state.mode === mode && state.value === value) {
      state.mode = null;
      state.value = null;
      renderFocus();
      return;
    }
    state.mode = mode;
    state.value = value;
    renderFocus();

    if (mode === 'tier') {
      shootSpark(value);
    } else if (mode === 'group') {
      GROUP_INFO[value].tiers.forEach((tid) => shootSpark(tid));
    } else if (mode === 'card') {
      const c = cards.find((el) => el.dataset.card === value);
      if (c) shootSpark(c.dataset.tier);
    }
  }

  function clearFocus() {
    state.mode = null;
    state.value = null;
    renderFocus();
  }

  tiers.forEach((tier) => {
    tier.addEventListener('click', () => toggleFocus('tier', tier.dataset.tier));
    tier.addEventListener('mouseenter', () => shootSpark(tier.dataset.tier));
    tier.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleFocus('tier', tier.dataset.tier); }
    });
  });

  cards.forEach((card) => {
    card.addEventListener('click', () => toggleFocus('card', card.dataset.card));
    card.addEventListener('mouseenter', () => shootSpark(card.dataset.tier));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleFocus('card', card.dataset.card); }
    });
  });

  arrowGroups.forEach((ag) => {
    ag.addEventListener('click', () => {
      const tid = ag.dataset.arrow;
      drawWaveArrow(tid, 0);
      toggleFocus('tier', tid);
    });
  });

  axisBtns.forEach((btn) => {
    btn.addEventListener('click', () => toggleFocus('group', btn.dataset.groupBtn));
  });

  clearFilterBtn.addEventListener('click', clearFocus);

  /* ========================================================================
     4. 鼠标聚光灯、OODD 波浪、优化说明抽屉与工具栏
     ======================================================================== */
  mainStage.addEventListener('pointermove', (e) => {
    if (prefersReducedMotion || e.pointerType === 'touch') return;
    const rect = mainStage.getBoundingClientRect();
    mainStage.classList.add('has-pointer');
    mainStage.style.setProperty('--mx', `${(e.clientX - rect.left).toFixed(0)}px`);
    mainStage.style.setProperty('--my', `${(e.clientY - rect.top).toFixed(0)}px`);
  });

  mainStage.addEventListener('pointerleave', () => mainStage.classList.remove('has-pointer'));

  diamondBtn.addEventListener('click', () => {
    clearFocus();
    drawAllArrows(0);
    showToast('已重置筛选并重绘引导箭头');
  });

  ooddBtn.addEventListener('click', () => {
    if (prefersReducedMotion) return;
    ooddGlyphs.forEach((g, idx) => {
      g.classList.remove('is-wave');
      void g.getBoundingClientRect();
      setTimeout(() => g.classList.add('is-wave'), idx * 35);
    });
  });

  function setDrawer(open) {
    state.drawerOpen = open;
    auditDrawer.classList.toggle('is-open', open);
    auditBackdrop.classList.toggle('is-open', open);
    infoBtn.classList.toggle('is-active', open);
    auditDrawer.setAttribute('aria-hidden', String(!open));
    auditBackdrop.setAttribute('aria-hidden', String(!open));
  }

  infoBtn.addEventListener('click', () => setDrawer(!state.drawerOpen));
  auditCloseBtn.addEventListener('click', () => setDrawer(false));
  auditBackdrop.addEventListener('click', () => setDrawer(false));

  function applyTheme(next, persist) {
    state.theme = next;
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

  replayBtn.addEventListener('click', () => {
    replayBtn.classList.remove('is-spinning');
    void replayBtn.offsetWidth;
    replayBtn.classList.add('is-spinning');
    playEntrance();
    showToast('已重播入场动效');
  });

  themeBtn.addEventListener('click', () => {
    const next = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next, true);
    showToast(next === 'dark' ? '已切换至深色模式' : '已切换至原稿浅色模式');
  });

  printBtn.addEventListener('click', () => window.print());

  document.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (e.key === 'Escape') {
      if (state.drawerOpen) setDrawer(false);
      else clearFocus();
    } else if (e.key === 'r' || e.key === 'R') {
      replayBtn.click();
    } else if (e.key === 't' || e.key === 'T') {
      themeBtn.click();
    }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', playEntrance);
  } else {
    playEntrance();
  }
})();
