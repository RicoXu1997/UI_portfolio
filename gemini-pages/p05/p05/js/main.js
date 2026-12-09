(() => {
  'use strict';

  /* ========================================================================
     1. DOM 引用与状态
     ======================================================================== */
  const shell = document.getElementById('pageShell');
  const topBand = document.getElementById('topBand');
  const bottomBand = document.getElementById('bottomBand');
  const interviewZone = document.getElementById('interviewZone');
  const statusZone = document.getElementById('statusZone');
  const interviewList = document.getElementById('interviewList');
  const statusStack = document.getElementById('statusStack');

  const bridgeArrowBtn = document.getElementById('bridgeArrowBtn');
  const bridgePath = document.getElementById('bridgePath');
  const bridgeHead = document.getElementById('bridgeHead');
  const bridgeSpark = document.getElementById('bridgeSpark');
  const thinArrowBtn = document.getElementById('thinArrowBtn');
  const thinArrowPath = document.getElementById('thinArrowPath');
  const diamondBtn = document.getElementById('diamondBtn');

  const hashBtns = Array.from(document.querySelectorAll('.hash-btn'));
  const bubbleBtns = Array.from(document.querySelectorAll('.chat-bubble'));
  const personaCards = Array.from(document.querySelectorAll('.persona-card'));
  const statusCols = Array.from(document.querySelectorAll('.status-col'));
  const kwSpans = Array.from(document.querySelectorAll('.kw'));
  const miniTags = Array.from(document.querySelectorAll('.mini-tag'));

  const filterPill = document.getElementById('filterPill');
  const filterPillText = document.getElementById('filterPillText');
  const clearFilterBtn = document.getElementById('clearFilterBtn');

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
    mode: null,
    value: null,
    cycleIdx: 0,
    drawerOpen: false,
    theme: 'light'
  };

  const CYCLE_SEQ = [
    { mode: 'status', value: 'org' },
    { mode: 'status', value: 'ai' },
    { mode: 'status', value: 'iot' },
    { mode: 'status', value: 'easy' }
  ];

  const LABELS = {
    'role:leader': '王海洋 → 现状 01 / 02 / 03',
    'role:farmer': '孙志东 → 现状 04（操作门槛）',
    'bubble:easy': '诉求「操作简单易用」→ 现状 04',
    'bubble:org': '诉求「组织架构清晰」→ 现状 01',
    'status:org': '01 · 组织架构较为混乱',
    'status:ai': '02 · 智能化引用不全面',
    'status:iot': '03 · 物联网带动不足',
    'status:easy': '04 · 操作门槛较高'
  };

  const MOON_SVG = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
  const SUN_SVG = '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>';

  let toastTimer = null;
  let sparkRaf = null;
  let pulseTimer = null;

  function showToast(msg) {
    toastText.textContent = msg;
    toast.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-show'), 2100);
  }

  /* ========================================================================
     2. 矢量箭头描边绘制与流光
     ======================================================================== */
  function drawThinArrow(delayMs) {
    const len = thinArrowPath.getTotalLength();
    thinArrowPath.style.transition = 'none';
    thinArrowPath.style.strokeDasharray = `${len}`;
    if (prefersReducedMotion) {
      thinArrowPath.style.strokeDashoffset = '0';
      return;
    }
    thinArrowPath.style.strokeDashoffset = `${len}`;
    thinArrowPath.getBoundingClientRect();
    thinArrowPath.style.transition = `stroke-dashoffset 0.62s cubic-bezier(0.16, 1, 0.3, 1) ${delayMs / 1000}s, stroke 0.25s ease, transform 0.35s cubic-bezier(0.22, 1.24, 0.36, 1)`;
    thinArrowPath.style.strokeDashoffset = '0';
  }

  function drawBridgeArrow(delayMs) {
    const cLen = bridgePath.getTotalLength();
    const hLen = bridgeHead.getTotalLength();
    bridgePath.style.transition = 'none';
    bridgeHead.style.transition = 'none';
    bridgePath.style.strokeDasharray = `${cLen}`;
    bridgeHead.style.strokeDasharray = `${hLen}`;
    if (prefersReducedMotion) {
      bridgePath.style.strokeDashoffset = '0';
      bridgeHead.style.strokeDashoffset = '0';
      return;
    }
    bridgePath.style.strokeDashoffset = `${cLen}`;
    bridgeHead.style.strokeDashoffset = `${hLen}`;
    bridgePath.getBoundingClientRect();

    const d = delayMs / 1000;
    const dur = 1.0;
    bridgePath.style.transition = `stroke-dashoffset ${dur}s cubic-bezier(0.22, 0.84, 0.32, 1) ${d}s, stroke 0.25s ease, filter 0.25s ease`;
    bridgeHead.style.transition = `stroke-dashoffset 0.24s ease-out ${d + dur - 0.08}s, stroke 0.25s ease, filter 0.25s ease`;
    bridgePath.style.strokeDashoffset = '0';
    bridgeHead.style.strokeDashoffset = '0';
  }

  function shootBridgeSpark() {
    if (prefersReducedMotion || window.innerWidth <= 1140) return;
    if (sparkRaf) cancelAnimationFrame(sparkRaf);
    const total = bridgePath.getTotalLength();
    const dur = 880;
    const start = performance.now();
    bridgeSpark.style.opacity = '1';

    function step(now) {
      const t = Math.min((now - start) / dur, 1);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const pt = bridgePath.getPointAtLength(eased * total);
      bridgeSpark.setAttribute('cx', pt.x.toFixed(1));
      bridgeSpark.setAttribute('cy', pt.y.toFixed(1));
      const fade = t < 0.1 ? t / 0.1 : (t > 0.85 ? (1 - t) / 0.15 : 1);
      bridgeSpark.style.opacity = fade.toFixed(2);
      if (t < 1) {
        sparkRaf = requestAnimationFrame(step);
      } else {
        bridgeSpark.style.opacity = '0';
      }
    }
    sparkRaf = requestAnimationFrame(step);
  }

  function syncBridgePosition() {
    if (window.innerWidth <= 1140) return;
    const seamY = topBand.offsetHeight;
    const overlap = Math.max(18, Math.min(30, seamY * 0.068));
    bridgeArrowBtn.style.top = `${Math.round(seamY - overlap)}px`;
  }

  function pulseZones(target) {
    [interviewZone, statusZone].forEach((z) => z.classList.remove('is-pulsing'));
    if (target) {
      void target.offsetWidth;
      target.classList.add('is-pulsing');
    }
    clearTimeout(pulseTimer);
    pulseTimer = setTimeout(() => {
      interviewZone.classList.remove('is-pulsing');
      statusZone.classList.remove('is-pulsing');
    }, 800);
  }

  function playEntrance() {
    syncBridgePosition();
    shell.classList.remove('is-playing');
    void shell.offsetWidth;
    requestAnimationFrame(() => {
      shell.classList.add('is-playing');
      drawThinArrow(380);
      drawBridgeArrow(460);
    });
  }

  /* ========================================================================
     3. 全页四维因果联动高亮（#标签 <-> 气泡 <-> 访谈卡 <-> 现状 01–04）
     ======================================================================== */
  function renderLinks() {
    const { mode, value } = state;

    hashBtns.forEach((b) => { b.classList.remove('is-active'); b.setAttribute('aria-pressed', 'false'); });
    bubbleBtns.forEach((b) => { b.classList.remove('is-active'); b.setAttribute('aria-pressed', 'false'); });
    personaCards.forEach((c) => c.classList.remove('is-active'));
    statusCols.forEach((c) => c.classList.remove('is-active'));
    kwSpans.forEach((s) => s.classList.remove('is-lit', 'is-lit-mint'));
    miniTags.forEach((t) => t.classList.remove('is-lit', 'is-lit-mint'));
    interviewList.classList.remove('has-active');
    statusStack.classList.remove('has-active');
    filterPill.classList.remove('is-mint');

    if (!mode || !value) {
      filterPill.classList.remove('is-visible');
      return;
    }

    const key = `${mode}:${value}`;
    const isFarmerFocus = value === 'farmer' || value === 'easy';
    filterPill.classList.toggle('is-mint', isFarmerFocus);
    filterPillText.textContent = LABELS[key] || '';
    filterPill.classList.add('is-visible');

    const activateRole = (r) => {
      hashBtns.forEach((b) => {
        if (b.dataset.role === r) { b.classList.add('is-active'); b.setAttribute('aria-pressed', 'true'); }
      });
      interviewList.classList.add('has-active');
      personaCards.forEach((c) => {
        if (c.dataset.persona === r) c.classList.add('is-active');
      });
    };

    const activateBubble = (bid) => {
      bubbleBtns.forEach((b) => {
        if (b.dataset.bubble === bid) { b.classList.add('is-active'); b.setAttribute('aria-pressed', 'true'); }
      });
    };

    const activateStatus = (ids) => {
      statusStack.classList.add('has-active');
      statusCols.forEach((c) => {
        if (ids.includes(c.dataset.status)) c.classList.add('is-active');
      });
    };

    const litPains = (pains, useMint) => {
      kwSpans.forEach((s) => {
        if (pains.includes(s.dataset.pain)) s.classList.add(useMint ? 'is-lit-mint' : 'is-lit');
      });
      miniTags.forEach((t) => {
        if (pains.includes(t.dataset.mtag)) t.classList.add(useMint ? 'is-lit-mint' : 'is-lit');
      });
    };

    if (mode === 'role' && value === 'leader') {
      activateRole('leader');
      activateBubble('org');
      activateStatus(['org', 'ai', 'iot']);
      litPains(['org', 'ai', 'iot'], false);
    } else if (mode === 'role' && value === 'farmer') {
      activateRole('farmer');
      activateBubble('easy');
      activateStatus(['easy']);
      litPains(['easy'], true);
    } else if (mode === 'bubble' && value === 'easy') {
      activateRole('farmer');
      activateBubble('easy');
      activateStatus(['easy']);
      litPains(['easy'], true);
    } else if (mode === 'bubble' && value === 'org') {
      activateRole('leader');
      activateBubble('org');
      activateStatus(['org']);
      litPains(['org'], false);
    } else if (mode === 'status' && value === 'easy') {
      activateRole('farmer');
      activateBubble('easy');
      activateStatus(['easy']);
      litPains(['easy'], true);
    } else if (mode === 'status') {
      activateRole('leader');
      if (value === 'org') activateBubble('org');
      activateStatus([value]);
      litPains([value], false);
    }
  }

  function toggleLink(mode, value) {
    if (state.mode === mode && state.value === value) {
      state.mode = null;
      state.value = null;
      renderLinks();
      return;
    }
    state.mode = mode;
    state.value = value;
    renderLinks();
    shootBridgeSpark();
    pulseZones(mode === 'status' ? interviewZone : statusZone);
  }

  function clearLinks() {
    state.mode = null;
    state.value = null;
    renderLinks();
  }

  hashBtns.forEach((btn) => btn.addEventListener('click', () => toggleLink('role', btn.dataset.role)));

  bubbleBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const bid = btn.dataset.bubble;
      if (bid === 'more') {
        const next = CYCLE_SEQ[state.cycleIdx % CYCLE_SEQ.length];
        state.cycleIdx += 1;
        state.mode = next.mode;
        state.value = next.value;
        renderLinks();
        shootBridgeSpark();
        return;
      }
      toggleLink('bubble', bid);
    });
  });

  personaCards.forEach((card) => {
    card.addEventListener('click', () => toggleLink('role', card.dataset.persona));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleLink('role', card.dataset.persona); }
    });
  });

  statusCols.forEach((col) => {
    col.addEventListener('click', () => toggleLink('status', col.dataset.status));
    col.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleLink('status', col.dataset.status); }
    });
  });

  clearFilterBtn.addEventListener('click', clearLinks);

  /* ========================================================================
     4. 优化说明抽屉
     ======================================================================== */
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

  /* ========================================================================
     5. 顶部微视差、箭头、工具栏与快捷键
     ======================================================================== */
  topBand.addEventListener('pointermove', (e) => {
    if (prefersReducedMotion || e.pointerType === 'touch') return;
    const rect = topBand.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    topBand.classList.add('has-pointer');
    topBand.style.setProperty('--mx', `${x.toFixed(0)}px`);
    topBand.style.setProperty('--my', `${y.toFixed(0)}px`);
    topBand.style.setProperty('--px', ((x / rect.width - 0.5) * 2).toFixed(3));
    topBand.style.setProperty('--py', ((y / rect.height - 0.5) * 2).toFixed(3));
  });

  topBand.addEventListener('pointerleave', () => {
    topBand.classList.remove('has-pointer');
    topBand.style.setProperty('--px', '0');
    topBand.style.setProperty('--py', '0');
  });

  bridgeArrowBtn.addEventListener('mouseenter', shootBridgeSpark);
  bridgeArrowBtn.addEventListener('click', () => {
    drawBridgeArrow(0);
    pulseZones(statusZone);
    setTimeout(shootBridgeSpark, 460);
  });

  thinArrowBtn.addEventListener('click', () => {
    bottomBand.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    shootBridgeSpark();
    pulseZones(interviewZone);
  });

  diamondBtn.addEventListener('click', () => {
    clearLinks();
    drawBridgeArrow(0);
    showToast('已重置筛选并重绘引导动效');
  });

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
      else clearLinks();
    } else if (e.key === 'r' || e.key === 'R') {
      replayBtn.click();
    } else if (e.key === 't' || e.key === 'T') {
      themeBtn.click();
    }
  });

  window.addEventListener('resize', syncBridgePosition);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', playEntrance);
  } else {
    playEntrance();
  }
})();
