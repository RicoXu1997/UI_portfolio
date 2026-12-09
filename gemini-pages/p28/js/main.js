/* ============================================================
   p28 — 搜索布局（高标准农田数字化管理平台）
   Pure Vanilla ES6 JavaScript · Dynamic Leader Lines & Live Filter
   ============================================================ */

(() => {
  'use strict';

  const SCHEME_LABELS = {
    '01': '方案01（标签左对齐）',
    '02': '方案02（标签右对齐 · 最终采用）',
    '03': '方案03（上下堆叠布局）'
  };

  const state = {
    scheme: '02',
    folded: false,
    dateOpen: false,
    hotLeader: null // 'fold' | 'date' | null
  };

  const root = document.documentElement;
  const slide = document.getElementById('slide');
  const bottomSection = document.getElementById('bottomSection');
  const leaderSvg = document.getElementById('leaderSvg');

  const filterCard = document.getElementById('filterCard');
  const btnFold = document.getElementById('btnFold');
  const foldLbl = document.getElementById('foldLbl');
  const btnReset = document.getElementById('btnReset');
  const queryToast = document.getElementById('queryToast');

  const dateTrigger = document.getElementById('dateTrigger');
  const datePopover = document.getElementById('datePopover');
  const dateStartTxt = document.getElementById('dateStartTxt');
  const dateEndTxt = document.getElementById('dateEndTxt');
  const dpStart = document.getElementById('dpStart');
  const dpEnd = document.getElementById('dpEnd');
  const btnDateApply = document.getElementById('btnDateApply');
  const btnDateClear = document.getElementById('btnDateClear');

  const dotFold = document.getElementById('dotFold');
  const dotDate = document.getElementById('dotDate');
  const calloutFold = document.getElementById('calloutFold');
  const calloutDate = document.getElementById('calloutDate');

  const btnReplay = document.getElementById('btnReplay');
  const btnTheme = document.getElementById('btnTheme');
  const hoverTip = document.getElementById('hoverTip');

  // ==================== Settle & Toast ====================
  let settleTimer = null;
  function scheduleSettle() {
    clearTimeout(settleTimer);
    slide.classList.remove('is-settled');
    settleTimer = setTimeout(() => {
      slide.classList.add('is-settled');
      drawLeaders();
    }, 760);
  }
  function settleNow() {
    clearTimeout(settleTimer);
    slide.classList.add('is-settled');
  }

  let toastTimer = null;
  function showToast(msg) {
    queryToast.textContent = msg;
    queryToast.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => queryToast.classList.remove('is-show'), 1800);
  }

  // ==================== Hover Tooltip (Strictly ABOVE) ====================
  let tipTarget = null;
  function showTip(el) {
    const text = el.getAttribute('data-tip');
    if (!text) return;
    tipTarget = el;
    hoverTip.textContent = text;
    hoverTip.setAttribute('aria-hidden', 'false');
    hoverTip.classList.add('is-show');
    positionTip(el);
  }
  function positionTip(el) {
    const rect = el.getBoundingClientRect();
    const tw = hoverTip.offsetWidth;
    const th = hoverTip.offsetHeight;
    const pad = 8;
    const isLeft = el.getAttribute('data-tip-pos') === 'left';
    let left = isLeft ? rect.left - tw - pad : rect.left + (rect.width - tw) / 2;
    let top = isLeft ? rect.top + (rect.height - th) / 2 : rect.top - th - pad;
    left = Math.max(pad, Math.min(window.innerWidth - tw - pad, left));
    top = Math.max(pad, Math.min(window.innerHeight - th - pad, top));
    hoverTip.style.left = `${Math.round(left)}px`;
    hoverTip.style.top = `${Math.round(top)}px`;
  }
  function hideTip() {
    tipTarget = null;
    hoverTip.classList.remove('is-show');
    hoverTip.setAttribute('aria-hidden', 'true');
  }

  document.addEventListener('pointerover', (e) => {
    const t = e.target.closest('[data-tip]');
    if (t && t !== tipTarget) showTip(t);
  });
  document.addEventListener('pointerout', (e) => {
    if (!tipTarget) return;
    const rel = e.relatedTarget ? e.relatedTarget.closest('[data-tip]') : null;
    if (rel !== tipTarget) { if (rel) showTip(rel); else hideTip(); }
  });

  // ==================== Scheme Switching (01 / 02 / 03) ====================
  document.querySelectorAll('.scheme-card').forEach((card) => {
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); card.click(); }
    });
    card.addEventListener('click', () => {
      settleNow();
      const s = card.dataset.scheme;
      state.scheme = s;
      document.querySelectorAll('.scheme-card').forEach((c) => {
        const on = c.dataset.scheme === s;
        c.classList.toggle('is-active', on);
        c.setAttribute('aria-checked', String(on));
      });
      filterCard.classList.remove('scheme-01', 'scheme-02', 'scheme-03');
      filterCard.classList.add(`scheme-${s}`);
      showToast(`已切换下方筛选框为：${SCHEME_LABELS[s]}`);
      requestAnimationFrame(drawLeaders);
    });
  });

  // ==================== Fold / Expand Row 2 ====================
  function setFolded(next) {
    settleNow();
    state.folded = next;
    filterCard.classList.toggle('is-folded', state.folded);
    foldLbl.textContent = state.folded ? '展开' : '收起';
    if (state.folded) closeDatePopover();
    requestAnimationFrame(drawLeaders);
  }

  btnFold.addEventListener('click', () => setFolded(!state.folded));

  // ==================== Date Range Popover ====================
  function openDatePopover() {
    if (state.folded) setFolded(false);
    state.dateOpen = true;
    datePopover.hidden = false;
    dateTrigger.classList.add('is-open');
    dateTrigger.setAttribute('aria-expanded', 'true');
  }

  function closeDatePopover() {
    state.dateOpen = false;
    datePopover.hidden = true;
    dateTrigger.classList.remove('is-open');
    dateTrigger.setAttribute('aria-expanded', 'false');
  }

  function applyDateRange(s, e) {
    dateStartTxt.textContent = s;
    dateEndTxt.textContent = e;
    dpStart.value = s;
    dpEnd.value = e;
    dateTrigger.classList.add('has-val');
    closeDatePopover();
  }

  dateTrigger.addEventListener('click', (e) => {
    e.stopPropagation();
    settleNow();
    if (state.dateOpen) closeDatePopover();
    else openDatePopover();
  });

  dateTrigger.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (state.dateOpen) closeDatePopover();
      else openDatePopover();
    }
  });

  datePopover.querySelectorAll('[data-range]').forEach((chip) => {
    chip.addEventListener('click', (e) => {
      e.stopPropagation();
      const [s, en] = chip.dataset.range.split(',');
      applyDateRange(s, en);
    });
  });

  btnDateApply.addEventListener('click', (e) => {
    e.stopPropagation();
    if (dpStart.value && dpEnd.value) applyDateRange(dpStart.value, dpEnd.value);
  });

  btnDateClear.addEventListener('click', (e) => {
    e.stopPropagation();
    dateStartTxt.textContent = '开始时间';
    dateEndTxt.textContent = '结束时间';
    dateTrigger.classList.remove('has-val');
    closeDatePopover();
  });

  document.addEventListener('click', (e) => {
    if (state.dateOpen && !e.target.closest('#dateFieldWrap') && !e.target.closest('#calloutDate')) {
      closeDatePopover();
    }
  });

  // Select styling
  filterCard.querySelectorAll('.fc-sel').forEach((sel) => {
    sel.addEventListener('change', () => sel.classList.toggle('has-val', Boolean(sel.value)));
  });

  // Query & Reset
  filterCard.addEventListener('submit', (e) => {
    e.preventDefault();
    settleNow();
    const parts = [];
    const n = document.getElementById('inDevName').value.trim();
    const c = document.getElementById('inDevCode').value.trim();
    const t = document.getElementById('selDevType').value;
    const a = document.getElementById('selAlert').value;
    const o = document.getElementById('selOnline').value;
    if (n) parts.push(`名称:${n}`);
    if (c) parts.push(`编码:${c}`);
    if (t) parts.push(t);
    if (a) parts.push(a);
    if (o) parts.push(o);
    if (dateTrigger.classList.contains('has-val')) parts.push(`${dateStartTxt.textContent}~${dateEndTxt.textContent}`);
    const count = parts.length ? Math.max(1, 12 - parts.length * 2) : 12;
    showToast(parts.length ? `匹配 ${count} 台农田设备（${parts.join(' · ')}）` : '已查询全部 12 台高标准农田监测设备');
  });

  btnReset.addEventListener('click', () => {
    settleNow();
    filterCard.reset();
    filterCard.querySelectorAll('.fc-sel').forEach((s) => s.classList.remove('has-val'));
    dateStartTxt.textContent = '开始时间';
    dateEndTxt.textContent = '结束时间';
    dateTrigger.classList.remove('has-val');
    closeDatePopover();
    showToast('已重置所有筛选条件');
  });

  // ==================== Callout Buttons ====================
  calloutFold.addEventListener('click', () => {
    state.hotLeader = 'fold';
    calloutFold.classList.add('is-hot');
    calloutDate.classList.remove('is-hot');
    setFolded(!state.folded);
  });

  calloutDate.addEventListener('click', () => {
    state.hotLeader = 'date';
    calloutDate.classList.add('is-hot');
    calloutFold.classList.remove('is-hot');
    openDatePopover();
    drawLeaders();
  });

  // ==================== Dynamic Orthogonal Dashed Mint Leader Lines ====================
  function drawLeaders() {
    if (window.innerWidth <= 1020) {
      leaderSvg.innerHTML = '';
      return;
    }
    const br = bottomSection.getBoundingClientRect();
    const fr = btnFold.getBoundingClientRect();
    const cr = filterCard.getBoundingClientRect();
    const df = dotFold.getBoundingClientRect();
    const dd = dotDate.getBoundingClientRect();

    const rel = (x, y) => [x - br.left, y - br.top];

    // 1. Fold leader: clean single-elbow L from 收起 ∧ up to dotFold Y and straight right
    const [f1x, f1y] = rel(fr.left + fr.width * 0.42, fr.top - 2);
    const [f2x, f2y] = rel(df.left + df.width / 2, df.top + df.height / 2);
    const topElbowY = Math.min(f2y, cr.top - br.top - 12);
    const dFold =
      f2y <= cr.top - br.top - 6
        ? `M ${f1x.toFixed(1)} ${f1y.toFixed(1)} L ${f1x.toFixed(1)} ${f2y.toFixed(1)} L ${f2x.toFixed(1)} ${f2y.toFixed(1)}`
        : `M ${f1x.toFixed(1)} ${f1y.toFixed(1)} L ${f1x.toFixed(1)} ${topElbowY.toFixed(1)} L ${(f2x - 22).toFixed(1)} ${topElbowY.toFixed(1)} L ${(f2x - 22).toFixed(1)} ${f2y.toFixed(1)} L ${f2x.toFixed(1)} ${f2y.toFixed(1)}`;

    // 2. Date leader: clean single-elbow L from 安装时间 down to card-bottom+12 and straight right
    const dr = state.folded ? cr : dateTrigger.getBoundingClientRect();
    const [d1x, d1y] = state.folded
      ? rel(cr.left + cr.width * 0.62, cr.bottom)
      : rel(dr.left + dr.width * 0.44, dr.bottom + 2);
    const [d2x, d2y] = rel(dd.left + dd.width / 2, dd.top + dd.height / 2);
    const botElbowY = Math.min(br.height - 10, Math.max(d2y, cr.bottom - br.top + 10));
    const dDate =
      Math.abs(botElbowY - d2y) < 4
        ? `M ${d1x.toFixed(1)} ${d1y.toFixed(1)} L ${d1x.toFixed(1)} ${d2y.toFixed(1)} L ${d2x.toFixed(1)} ${d2y.toFixed(1)}`
        : `M ${d1x.toFixed(1)} ${d1y.toFixed(1)} L ${d1x.toFixed(1)} ${botElbowY.toFixed(1)} L ${(d2x - 22).toFixed(1)} ${botElbowY.toFixed(1)} L ${(d2x - 22).toFixed(1)} ${d2y.toFixed(1)} L ${d2x.toFixed(1)} ${d2y.toFixed(1)}`;

    leaderSvg.innerHTML = `
      <g class="l-grp ${state.hotLeader === 'fold' ? 'is-hot' : ''}">
        <path class="l-path" d="${dFold}" />
        <circle class="l-dot" cx="${f1x.toFixed(1)}" cy="${f1y.toFixed(1)}" r="3.1" />
      </g>
      <g class="l-grp ${state.hotLeader === 'date' ? 'is-hot' : ''}">
        <path class="l-path" d="${dDate}" />
        <circle class="l-dot" cx="${d1x.toFixed(1)}" cy="${d1y.toFixed(1)}" r="3.1" />
      </g>
    `;
  }

  const ro = new ResizeObserver(() => requestAnimationFrame(drawLeaders));
  ro.observe(bottomSection);
  ro.observe(filterCard);
  window.addEventListener('resize', () => {
    drawLeaders();
    if (tipTarget) positionTip(tipTarget);
  });

  // ==================== Utility Controls (Replay R / Theme T) ====================
  function replayAnimations() {
    hideTip();
    closeDatePopover();
    state.hotLeader = null;
    calloutFold.classList.remove('is-hot');
    calloutDate.classList.remove('is-hot');
    slide.classList.add('is-settled');
    void slide.offsetWidth;
    drawLeaders();
    scheduleSettle();
  }

  function toggleTheme() {
    settleNow();
    const isDark = root.getAttribute('data-surface') === 'dark';
    if (isDark) {
      root.removeAttribute('data-surface');
      btnTheme.setAttribute('aria-pressed', 'false');
      btnTheme.setAttribute('data-tip', '切换全局深色主题 (T)');
    } else {
      root.setAttribute('data-surface', 'dark');
      btnTheme.setAttribute('aria-pressed', 'true');
      btnTheme.setAttribute('data-tip', '恢复原稿分栏主题 (T)');
    }
    if (tipTarget === btnTheme) showTip(btnTheme);
  }

  btnReplay.addEventListener('click', replayAnimations);
  btnTheme.addEventListener('click', toggleTheme);

  document.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'SELECT') {
      if (e.key === 'Escape') { document.activeElement.blur(); closeDatePopover(); }
      return;
    }
    const k = e.key.toLowerCase();
    if (k === 'r') replayAnimations();
    else if (k === 't') toggleTheme();
    else if (k === 'escape') { closeDatePopover(); hideTip(); }
  });

  // ==================== Init ====================
  requestAnimationFrame(drawLeaders);
  scheduleSettle();
})();
