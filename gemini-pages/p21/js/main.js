/* ============================================================
   p21 — 渔资采购系统商户平台（PART.1 Cover）
   Pure Vanilla ES6 JavaScript · Zero dependencies
   ============================================================ */

(() => {
  'use strict';

  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Read single deduplicated raster background from hidden pool
  const loginBgSrc = document.getElementById('imgLoginBg').getAttribute('src');
  document.querySelectorAll('img[data-asset="loginBg"]').forEach((img) => {
    img.src = loginBgSrc;
  });

  const CAP_CHARS = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  const CAP_COLORS = ['#129c62', '#dc3e36', '#1568e8', '#6d3ff5', '#c96a04'];

  const DASH_DATA = {
    stock: [
      { name: '南美白对虾高蛋白配合饲料 (40kg)', pct: 86, stat: '428 袋' },
      { name: '变频叶轮式智能增氧机 1.5kW', pct: 64, stat: '64 台' },
      { name: '复合芽孢杆菌水质改良渔药', pct: 92, stat: '310 桶' },
      { name: '高强度防挂网围网与抄网套装', pct: 52, stat: '95 套' }
    ],
    orders: [
      { name: '#YZ-1205-088 · 日照岚山海水养殖场', pct: 100, stat: '已付款 ¥12,480' },
      { name: '#YZ-1205-087 · 烟台蓬莱海参合作社', pct: 72, stat: '配货中 ¥8,920' },
      { name: '#YZ-1205-086 · 威海荣成网箱基地', pct: 45, stat: '待发货 ¥6,350' },
      { name: '#YZ-1205-085 · 青岛即墨生态渔业', pct: 100, stat: '已签收 ¥15,600' }
    ],
    logistics: [
      { name: '鲁L·82A61 冷链专车 → 岚山港码头', pct: 84, stat: '距目的地 18km' },
      { name: '鲁F·39K10 农资专线 → 蓬莱渔港站', pct: 58, stat: '运输中 · 今日达' },
      { name: '鲁K·61D08 仓储干线 → 荣成石岛仓', pct: 32, stat: '已出库装车' },
      { name: '鲁B·14M92 城配直达 → 即墨田横镇', pct: 100, stat: '已安全签收' }
    ]
  };

  const state = {
    captcha: '537A',
    loggedIn: false,
    username: 'admin',
    dashTab: 'stock',
    modalOpen: false,
    typingLocked: false
  };

  const root = document.documentElement;
  const slide = document.getElementById('slide');
  const btnReplay = document.getElementById('btnReplay');
  const btnTheme = document.getElementById('btnTheme');
  const hoverTip = document.getElementById('hoverTip');
  const btnExpand = document.getElementById('btnExpand');
  const accentDiamonds = document.getElementById('accentDiamonds');
  const displayStage = document.getElementById('displayStage');
  const displayBody = document.getElementById('displayBody');
  const displayBezel = document.getElementById('displayBezel');

  const portalLogin = document.getElementById('portalLogin');
  const portalDash = document.getElementById('portalDash');

  const stageModal = document.getElementById('stageModal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalClose = document.getElementById('modalClose');
  const modalLogin = document.getElementById('modalLogin');
  const modalDash = document.getElementById('modalDash');

  // Mirror clean templates into fullscreen modal
  modalLogin.innerHTML = portalLogin.innerHTML;
  modalDash.innerHTML = portalDash.innerHTML;
  const modalForm = modalLogin.querySelector('form');
  if (modalForm) modalForm.id = 'modalLoginForm';

  // ==================== Settle Timer ====================
  let settleTimer = null;
  function scheduleSettle() {
    clearTimeout(settleTimer);
    slide.classList.remove('is-settled');
    settleTimer = setTimeout(() => {
      slide.classList.add('is-settled');
    }, 1080);
  }

  function settleNow() {
    clearTimeout(settleTimer);
    slide.classList.add('is-settled');
  }

  // ==================== Subtle Damped 3D Mouse Parallax Tilt ====================
  let targetRx = 0;
  let targetRy = 0;
  let curRx = 0;
  let curRy = 0;
  let tiltRaf = null;

  function stepTilt() {
    curRx += (targetRx - curRx) * 0.12;
    curRy += (targetRy - curRy) * 0.12;
    root.style.setProperty('--tilt-rx', `${curRx.toFixed(3)}deg`);
    root.style.setProperty('--tilt-ry', `${curRy.toFixed(3)}deg`);
    if (Math.abs(targetRx - curRx) > 0.015 || Math.abs(targetRy - curRy) > 0.015) {
      tiltRaf = requestAnimationFrame(stepTilt);
    } else {
      curRx = targetRx;
      curRy = targetRy;
      root.style.setProperty('--tilt-rx', `${curRx.toFixed(3)}deg`);
      root.style.setProperty('--tilt-ry', `${curRy.toFixed(3)}deg`);
      tiltRaf = null;
    }
  }

  function queueTilt(rx, ry) {
    targetRx = rx;
    targetRy = ry;
    if (!tiltRaf) tiltRaf = requestAnimationFrame(stepTilt);
  }

  if (!reducedMotion) {
    slide.addEventListener('pointermove', (e) => {
      if (state.modalOpen || state.typingLocked || window.innerWidth <= 980) return;
      if (!slide.classList.contains('is-settled')) return;
      const nx = (e.clientX / window.innerWidth - 0.64) * 2; // centered near monitor
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      const clampedX = Math.max(-1, Math.min(1, nx));
      const clampedY = Math.max(-1, Math.min(1, ny));
      queueTilt(-clampedY * 1.9, clampedX * 2.8);

      const rect = displayStage.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const gx = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
        const gy = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
        root.style.setProperty('--glare-x', `${gx.toFixed(1)}%`);
        root.style.setProperty('--glare-y', `${gy.toFixed(1)}%`);
      }
    }, { passive: true });

    slide.addEventListener('pointerleave', () => {
      queueTilt(0, 0);
    });
  }

  // ==================== Hover Tooltip (Strictly ABOVE; left for edge tools) ====================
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
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const isLeft = el.getAttribute('data-tip-pos') === 'left';

    let left;
    let top;
    if (isLeft) {
      left = rect.left - tw - pad;
      top = rect.top + (rect.height - th) / 2;
    } else {
      left = rect.left + (rect.width - tw) / 2;
      top = rect.top - th - pad;
    }

    left = Math.max(pad, Math.min(vw - tw - pad, left));
    top = Math.max(pad, Math.min(vh - th - pad, top));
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
    if (rel !== tipTarget) {
      if (rel) showTip(rel);
      else hideTip();
    }
  });

  window.addEventListener('resize', () => {
    if (tipTarget) positionTip(tipTarget);
  });

  // ==================== High-Contrast Crisp Vector Captcha ====================
  function randomCaptcha() {
    let code = '';
    for (let i = 0; i < 4; i++) {
      code += CAP_CHARS[Math.floor(Math.random() * CAP_CHARS.length)];
    }
    return code;
  }

  function renderCaptchas() {
    const chars = state.captcha.split('');
    const presetAngles = [-8, 7, -6, 9];
    const presetColors =
      state.captcha === '537A'
        ? ['#129c62', '#dc3e36', '#1568e8', '#1e293b']
        : chars.map((_, i) => CAP_COLORS[(i + state.captcha.charCodeAt(i)) % CAP_COLORS.length]);

    const lettersSvg = chars
      .map((ch, i) => {
        const x = 13 + i * 16;
        const y = 18.5 + (i % 2 === 0 ? -0.5 : 0.8);
        const rot = presetAngles[i];
        return `<text x="${x}" y="${y}" fill="${presetColors[i]}" font-size="16.5" font-weight="900" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" transform="rotate(${rot} ${x} ${y})" text-anchor="middle">${ch}</text>`;
      })
      .join('');

    const noiseSvg = `
      <path d="M4 16 Q 26 7, 48 17 T 70 10" fill="none" stroke="#64748b" stroke-width="0.8" opacity="0.38" />
      <circle cx="18" cy="5.5" r="0.9" fill="#3b82f6" opacity="0.55" />
      <circle cx="56" cy="21" r="0.95" fill="#10b981" opacity="0.55" />
    `;

    document.querySelectorAll('.cap-svg').forEach((svg) => {
      svg.innerHTML = noiseSvg + lettersSvg;
    });
  }

  // ==================== Dashboard KPI Count-Up ====================
  function animateDashKpis() {
    const nodes = Array.from(document.querySelectorAll('[data-kpi-target]'));
    if (reducedMotion) return;
    const dur = 480;
    const start = performance.now();
    const items = nodes.map((el) => ({
      el,
      target: parseFloat(el.dataset.kpiTarget),
      isFloat: el.dataset.kpiTarget.includes('.'),
      prefix: el.dataset.kpiPrefix || '',
      suffix: el.dataset.kpiSuffix || ''
    }));
    const tick = (now) => {
      const p = Math.min(1, (now - start) / dur);
      const ease = 1 - Math.pow(1 - p, 3);
      items.forEach(({ el, target, isFloat, prefix, suffix }) => {
        const val = isFloat ? (target * ease).toFixed(1) : Math.round(target * ease);
        el.textContent = `${prefix}${val}${suffix}`;
      });
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  function renderDashPanels() {
    const rows = DASH_DATA[state.dashTab] || DASH_DATA.stock;
    const html = rows
      .map(
        (r) => `
        <div class="dp-row">
          <span>${r.name}</span>
          <span class="dp-bar"><i style="width:${r.pct}%"></i></span>
          <span class="dp-stat">${r.stat}</span>
        </div>
      `
      )
      .join('');

    document.querySelectorAll('[data-dash-content]').forEach((el) => {
      el.innerHTML = html;
    });
    document.querySelectorAll('[data-dash-tab]').forEach((b) => {
      b.classList.toggle('is-on', b.dataset.dashTab === state.dashTab);
    });
    document.querySelectorAll('[data-user-label]').forEach((el) => {
      el.textContent = state.username || 'admin';
    });
  }

  function syncPortalState(justLoggedIn = false) {
    portalLogin.hidden = state.loggedIn;
    portalDash.hidden = !state.loggedIn;
    modalLogin.hidden = state.loggedIn;
    modalDash.hidden = !state.loggedIn;
    if (state.loggedIn) {
      renderDashPanels();
      if (justLoggedIn) animateDashKpis();
    }
  }

  function showFormMsg(form, msg, isInfo = false) {
    const box = form.querySelector('.lc-msg');
    if (!box) return;
    box.textContent = msg;
    box.classList.toggle('is-info', isInfo);
  }

  function bindForm(form) {
    form.addEventListener('focusin', () => {
      settleNow();
      state.typingLocked = true;
      displayBody.classList.add('is-locked');
      queueTilt(0, 0);
    });

    form.addEventListener('focusout', () => {
      setTimeout(() => {
        if (!form.contains(document.activeElement)) {
          state.typingLocked = false;
          displayBody.classList.remove('is-locked');
        }
      }, 60);
    });

    form.addEventListener('input', settleNow);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      settleNow();
      const userVal = form.elements.username.value.trim();
      const capVal = form.elements.captcha.value.trim().toUpperCase();

      if (!userVal) {
        showFormMsg(form, '请输入商户账号');
        form.classList.remove('is-shake');
        void form.offsetWidth;
        form.classList.add('is-shake');
        return;
      }

      if (capVal && capVal !== state.captcha) {
        showFormMsg(form, `验证码有误（当前：${state.captcha}）`);
        form.classList.remove('is-shake');
        void form.offsetWidth;
        form.classList.add('is-shake');
        return;
      }

      showFormMsg(form, '');
      state.username = userVal;
      state.loggedIn = true;
      state.typingLocked = false;
      displayBody.classList.remove('is-locked');
      syncPortalState(true);
    });

    form.querySelectorAll('[data-toggle-pw]').forEach((btn) => {
      btn.addEventListener('click', () => {
        settleNow();
        const pw = form.elements.password;
        const show = pw.type === 'password';
        pw.type = show ? 'text' : 'password';
        btn.querySelector('.eye-closed').hidden = show;
        btn.querySelector('.eye-open').hidden = !show;
      });
    });

    form.querySelectorAll('[data-forgot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        settleNow();
        showFormMsg(form, `演示账号 admin，直接点击登录或输入 ${state.captcha}`, true);
      });
    });
  }

  bindForm(document.getElementById('inlineLoginForm'));
  if (modalForm) bindForm(modalForm);

  document.addEventListener('click', (e) => {
    const refBtn = e.target.closest('[data-refresh-cap]');
    if (refBtn) {
      settleNow();
      state.captcha = randomCaptcha();
      renderCaptchas();
      return;
    }

    const logoutBtn = e.target.closest('[data-logout]');
    if (logoutBtn) {
      settleNow();
      state.loggedIn = false;
      syncPortalState(false);
      return;
    }

    const dashTabBtn = e.target.closest('[data-dash-tab]');
    if (dashTabBtn) {
      settleNow();
      state.dashTab = dashTabBtn.dataset.dashTab;
      renderDashPanels();
    }
  });

  // ==================== Straight-On Modal ====================
  function openModal() {
    settleNow();
    hideTip();
    state.modalOpen = true;
    queueTilt(0, 0);
    stageModal.hidden = false;
    syncPortalState(false);
  }

  function closeModal() {
    hideTip();
    state.modalOpen = false;
    stageModal.hidden = true;
  }

  btnExpand.addEventListener('click', openModal);
  accentDiamonds.addEventListener('click', openModal);
  accentDiamonds.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openModal();
    }
  });

  displayBezel.addEventListener('dblclick', (e) => {
    if (e.target.closest('input, button, label')) return;
    openModal();
  });

  modalBackdrop.addEventListener('click', closeModal);
  modalClose.addEventListener('click', closeModal);

  // ==================== Utility Controls (Replay R / Theme T) ====================
  function replayAnimations() {
    hideTip();
    closeModal();
    queueTilt(0, 0);
    slide.classList.add('is-settled');
    void slide.offsetWidth;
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
    if (tag === 'INPUT' || tag === 'TEXTAREA') {
      if (e.key === 'Escape') {
        document.activeElement.blur();
        closeModal();
      }
      return;
    }
    const k = e.key.toLowerCase();
    if (k === 'r') replayAnimations();
    else if (k === 't') toggleTheme();
    else if (k === 'f') {
      if (state.modalOpen) closeModal();
      else openModal();
    } else if (k === 'escape') {
      closeModal();
      hideTip();
    }
  });

  // ==================== Init ====================
  renderCaptchas();
  renderDashPanels();
  syncPortalState(false);
  scheduleSettle();
})();
