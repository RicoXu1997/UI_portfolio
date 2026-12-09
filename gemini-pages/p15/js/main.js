/* ==========================================================================
   掌上丰收小程序 · 视觉引导 / 浮窗下潜 (p15)
   Pure Vanilla JS · Studio SVG Modal Art · Interactive Thumb-Zone & Position
   ========================================================================== */

(function () {
  "use strict";

  const root = document.documentElement;
  const tractorSrc = document.getElementById("assetTractor").getAttribute("src");
  const expSrc = document.getElementById("assetExp").getAttribute("src");

  const afterScreen = document.getElementById("afterScreen");
  const afterDim = document.getElementById("afterDim");
  const afterModal = document.getElementById("afterModal");
  const bpThumbBtn = document.getElementById("bpThumbBtn");
  const bpDropBtn = document.getElementById("bpDropBtn");
  const hoverTip = document.getElementById("hoverTip");
  const toastEl = document.getElementById("toast");
  const toastText = document.getElementById("toastText");
  const replayBtn = document.getElementById("replayBtn");
  const themeBtn = document.getElementById("themeBtn");

  /* ------------------------------------------------------------------------
     1. 3 Studio-Grade Pure-SVG Layered Mint Modal Illustrations
     ------------------------------------------------------------------------ */
  function artPlanetSVG(uid) {
    return `
      <svg viewBox="0 0 180 112" aria-hidden="true">
        <defs>
          <radialGradient id="pl-glow-${uid}" cx="50%" cy="52%" r="48%">
            <stop offset="0%" stop-color="#c9f5e6" stop-opacity="0.72"/>
            <stop offset="100%" stop-color="#e9faf4" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="pl-body-${uid}" x1="20%" y1="15%" x2="85%" y2="85%">
            <stop offset="0%" stop-color="#e3fbf3"/>
            <stop offset="48%" stop-color="#8ae2c5"/>
            <stop offset="100%" stop-color="#3cc499"/>
          </linearGradient>
          <linearGradient id="pl-ring-${uid}" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stop-color="#9be8cf" stop-opacity="0.4"/>
            <stop offset="50%" stop-color="#34c498" stop-opacity="0.88"/>
            <stop offset="100%" stop-color="#aef0da" stop-opacity="0.35"/>
          </linearGradient>
        </defs>
        <ellipse cx="90" cy="58" rx="72" ry="44" fill="url(#pl-glow-${uid})"/>
        <ellipse cx="90" cy="96" rx="46" ry="6" fill="#d9f2e8" opacity="0.75"/>
        <!-- Tiny side sprout bushes -->
        <path d="M36 86 Q40 68 44 86 Z" fill="#46c99f" opacity="0.85"/>
        <path d="M29 88 Q32 76 35 88 Z" fill="#8be2c5"/>
        <path d="M138 86 Q142 70 146 86 Z" fill="#46c99f" opacity="0.82"/>
        <!-- Back ring -->
        <path d="M40 68 C48 48 128 32 142 46" fill="none" stroke="url(#pl-ring-${uid})" stroke-width="5" stroke-linecap="round" opacity="0.45"/>
        <!-- Planet sphere -->
        <circle cx="90" cy="56" r="28" fill="url(#pl-body-${uid})"/>
        <ellipse cx="80" cy="44" rx="10" ry="6" transform="rotate(-24 80 44)" fill="#ffffff" opacity="0.58"/>
        <circle cx="101" cy="64" r="5" fill="#2cb086" opacity="0.22"/>
        <circle cx="77" cy="61" r="3" fill="#2cb086" opacity="0.18"/>
        <!-- Front orbiting ring -->
        <path d="M38 69 C48 82 134 62 143 45" fill="none" stroke="#ffffff" stroke-width="7.5" stroke-linecap="round" opacity="0.72"/>
        <path d="M38 69 C48 82 134 62 143 45" fill="none" stroke="url(#pl-ring-${uid})" stroke-width="4" stroke-linecap="round"/>
        <!-- Floating sparkles & micro orbs -->
        <circle cx="52" cy="36" r="2.8" fill="#5fd9b2"/>
        <circle cx="132" cy="30" r="2.2" fill="#8ce4c7"/>
        <circle cx="136" cy="70" r="3" fill="#b7f0dc"/>
        <path d="M120 22 L122 26 L126 28 L122 30 L120 34 L118 30 L114 28 L118 26 Z" fill="#5bd8b0" opacity="0.75"/>
      </svg>
    `;
  }

  function artDishSVG(uid) {
    return `
      <svg viewBox="0 0 180 112" aria-hidden="true">
        <defs>
          <radialGradient id="ds-glow-${uid}" cx="50%" cy="54%" r="46%">
            <stop offset="0%" stop-color="#c9f5e6" stop-opacity="0.72"/>
            <stop offset="100%" stop-color="#e9faf4" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="ds-cup-${uid}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#d8f9ee"/>
            <stop offset="55%" stop-color="#76dcb9"/>
            <stop offset="100%" stop-color="#2eb88d"/>
          </linearGradient>
        </defs>
        <ellipse cx="90" cy="60" rx="70" ry="42" fill="url(#ds-glow-${uid})"/>
        <ellipse cx="90" cy="95" rx="44" ry="6" fill="#d9f2e8" opacity="0.8"/>
        <!-- Signal arcs -->
        <path d="M108 32 A16 16 0 0 1 124 48" fill="none" stroke="#47c99f" stroke-width="2.2" stroke-linecap="round" opacity="0.6"/>
        <path d="M114 24 A26 26 0 0 1 134 44" fill="none" stroke="#85e0c2" stroke-width="1.8" stroke-linecap="round" opacity="0.45"/>
        <!-- Base stand -->
        <path d="M88 68 L74 92 H108 L96 68 Z" fill="#46c49b"/>
        <ellipse cx="91" cy="92" rx="18" ry="4" fill="#2ea880" opacity="0.45"/>
        <!-- Dish bowl -->
        <g transform="rotate(-34 90 54)">
          <path d="M56 54 A34 26 0 0 0 124 54 Z" fill="url(#ds-cup-${uid})"/>
          <ellipse cx="90" cy="54" rx="34" ry="11" fill="#ecfcf6" stroke="#62d7b0" stroke-width="1.4"/>
          <line x1="90" y1="54" x2="90" y2="30" stroke="#2fb48a" stroke-width="2.6" stroke-linecap="round"/>
          <circle cx="90" cy="28" r="4.5" fill="#26b387"/>
          <circle cx="88.5" cy="26.5" r="1.5" fill="#ffffff" opacity="0.8"/>
        </g>
        <!-- Tiny bushes -->
        <path d="M40 88 Q44 74 48 88 Z" fill="#4ecfa5"/>
        <path d="M132 88 Q136 72 140 88 Z" fill="#4ecfa5"/>
        <circle cx="52" cy="40" r="2.6" fill="#82e1c2"/>
      </svg>
    `;
  }

  function artCubesSVG(uid) {
    function isoCube(cx, cy, s, opacity) {
      const h = s * 0.56;
      const top = `${cx},${cy - h} ${cx + s},${cy} ${cx},${cy + h} ${cx - s},${cy}`;
      const left = `${cx - s},${cy} ${cx},${cy + h} ${cx},${cy + h + s * 0.92} ${cx - s},${cy + s * 0.92}`;
      const right = `${cx + s},${cy} ${cx},${cy + h} ${cx},${cy + h + s * 0.92} ${cx + s},${cy + s * 0.92}`;
      return `
        <g opacity="${opacity}">
          <polygon points="${top}" fill="#d2f8eb" stroke="#ffffff" stroke-width="0.6"/>
          <polygon points="${left}" fill="#64d7b2"/>
          <polygon points="${right}" fill="#32ba8f"/>
        </g>
      `;
    }
    return `
      <svg viewBox="0 0 180 112" aria-hidden="true">
        <defs>
          <radialGradient id="cb-glow-${uid}" cx="50%" cy="56%" r="48%">
            <stop offset="0%" stop-color="#c9f5e6" stop-opacity="0.72"/>
            <stop offset="100%" stop-color="#e9faf4" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <ellipse cx="90" cy="60" rx="68" ry="40" fill="url(#cb-glow-${uid})"/>
        <ellipse cx="90" cy="95" rx="46" ry="7" fill="#d4efe4" opacity="0.85"/>
        <!-- 4 crisp translucent isometric emerald cubes -->
        ${isoCube(90, 34, 15, 0.72)}
        ${isoCube(73, 45, 15, 0.88)}
        ${isoCube(107, 45, 15, 0.88)}
        ${isoCube(90, 56, 15, 0.98)}
        <!-- Floating sprouts & droplets -->
        <path d="M40 86 Q44 70 48 86 Z" fill="#46c99f" opacity="0.82"/>
        <path d="M132 86 Q136 72 140 86 Z" fill="#7ce0bf"/>
        <circle cx="58" cy="40" r="2.8" fill="#6adbb6"/>
        <circle cx="128" cy="36" r="2.4" fill="#3cc499" opacity="0.75"/>
      </svg>
    `;
  }

  /* ------------------------------------------------------------------------
     2. Shared Underlying 掌上丰收 Home Backdrop Builder
     ------------------------------------------------------------------------ */
  function buildHomeBackdrop(unitVar, includeQa) {
    const icons = [
      { n: "墒情监测", bg: "#fff2e4", s: `<path d="M14 4 C14 4 7 12 7 17 A7 7 0 0 0 21 17 C21 12 14 4 14 4 Z" fill="#ff9d2e"/>` },
      { n: "农事记录", bg: "#e5f8f6", s: `<rect x="6" y="5" width="16" height="18" rx="3" fill="#2bc4b6"/><path d="M10 11 H18 M10 15 H18" stroke="#fff" stroke-width="2" stroke-linecap="round"/>` },
      { n: "农资管理", bg: "#ecf9ea", s: `<path d="M13 22 C8 19 6 13.5 8 8 C11.5 9.8 13 14 13 22 Z" fill="#46c449"/><path d="M15 22 C20 19 22 13.5 20 8 C16.5 9.8 15 14 15 22 Z" fill="#70d84e"/>` },
      { n: "农田巡查", bg: "#e9f3ff", s: `<path d="M5 9 L11 6.5 L17 9 L23 6.5 V19.5 L17 22 L11 19.5 L5 22 Z" fill="#3296ff"/><circle cx="14" cy="13" r="2.8" fill="#fff"/>` },
      { n: "专家问答", bg: "#edf0fc", s: `<path d="M14 5.5 L23 10 L14 14.5 L5 10 Z" fill="#4868c7"/><path d="M8.5 13 V18.5 C10.5 20.5 17.5 20.5 19.5 18.5 V13" fill="#6382dc"/>` },
      { n: "生产指导", bg: "#ffefed", s: `<circle cx="14" cy="14" r="9" fill="#ff6654"/><polygon points="14,8.2 16.4,14 14,19.8 11.6,14" fill="#fff"/>` },
      { n: "气象监测", bg: "#e7f7fe", s: `<circle cx="14" cy="14" r="5" fill="#2eb8f5"/>` },
      { n: "更多应用", bg: "#e7f8f2", s: `<rect x="6" y="6" width="6.8" height="6.8" rx="1.6" fill="#26c48f"/><rect x="15.2" y="6" width="6.8" height="6.8" rx="1.6" fill="#5adbb0"/><rect x="6" y="15.2" width="6.8" height="6.8" rx="1.6" fill="#5adbb0"/><rect x="15.2" y="15.2" width="6.8" height="6.8" rx="1.6" fill="#26c48f"/>` },
    ];

    const qaStub = includeQa
      ? `
        <div class="app-qa-stub">
          <div style="display:flex;justify-content:space-between;font-size:calc(9.5 * var(--su));font-weight:700;">
            <span>专家问答</span><span style="font-size:calc(6.5 * var(--su));color:#9ba3a8;font-weight:400;">更多 &gt;</span>
          </div>
          <div class="app-qa-card">
            <div style="display:flex;flex-direction:column;gap:calc(3 * var(--su));font-size:calc(6.4 * var(--su));color:#6c757a;">
              <div style="display:flex;align-items:center;gap:calc(4 * var(--su));">
                <strong style="font-size:calc(8.6 * var(--su));color:#1f2524;">王朝阳</strong>
                <span style="background:#23282e;color:#f4e6c1;font-size:calc(5.2 * var(--su));padding:0 calc(4 * var(--su));border-radius:2px;">高级农艺师</span>
              </div>
              <div>擅长领域 <strong style="color:#2a3130;">作物种植</strong></div>
              <div>从业经验8年，毕业于河南科技学院…</div>
              <div style="color:#9ba3a8;font-size:calc(5.6 * var(--su));">咨询量 403 · 回复率 99%</div>
            </div>
            <span class="app-qa-av"><img src="${expSrc}" alt="" /></span>
          </div>
        </div>
        <div class="app-tabbar">
          <span>首页</span><span>消息</span><span>应用</span><span>我的</span>
        </div>
      `
      : "";

    return `
      <div class="app-bg" style="--su:${unitVar};">
        <div class="app-hero">
          <img src="${tractorSrc}" alt="" />
          <div class="app-status">
            <span>9:27</span>
            <span class="app-status-icons">
              <svg viewBox="0 0 18 12" fill="currentColor">
                <rect x="0.5" y="8" width="2.6" height="3.5" rx="0.6"/>
                <rect x="4.8" y="5.8" width="2.6" height="5.7" rx="0.6"/>
                <rect x="9.1" y="3.4" width="2.6" height="8.1" rx="0.6"/>
                <rect x="13.4" y="1" width="2.6" height="10.5" rx="0.6"/>
              </svg>
              <svg viewBox="0 0 24 12" fill="currentColor">
                <rect x="0.8" y="1.4" width="19.5" height="9.2" rx="2.4" fill="none" stroke="currentColor" stroke-width="1.2"/>
                <rect x="2.6" y="3.1" width="15.9" height="5.8" rx="1.2"/>
              </svg>
            </span>
          </div>
          <div class="app-nav">
            <span class="app-brand">掌上丰收</span>
            <span class="app-cap">
              <svg viewBox="0 0 20 12" fill="currentColor"><circle cx="4" cy="6" r="1.5"/><circle cx="10" cy="6" r="2.2"/><circle cx="16" cy="6" r="1.5"/></svg>
              <span class="app-cap-sep"></span>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="8" cy="8" r="5.5"/><circle cx="8" cy="8" r="2" fill="currentColor" stroke="none"/></svg>
            </span>
          </div>
          <div class="app-sub">
            <span>◎ 泗水县 &nbsp; ☀ 22~30℃</span>
            <span style="opacity:0.9;">去登录</span>
          </div>
          <div class="app-search">
            <span>⌕</span>
            <span>请输入，例如专家姓名、作物名称</span>
          </div>
        </div>
        <div class="app-sheet">
          <div class="app-g8">
            ${icons
              .map(
                (it) => `
              <div class="app-g8-it">
                <span class="app-g8-ic" style="background:${it.bg};">
                  <svg viewBox="0 0 28 28">${it.s}</svg>
                </span>
                <span>${it.n}</span>
              </div>
            `
              )
              .join("")}
          </div>
          ${qaStub}
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     3. Interactive Modal States inside AFTER Phone
     ------------------------------------------------------------------------ */
  const state = {
    modalKey: "login", // 'login' | 'stop' | 'irrig'
    showThumb: false,
    centered: false,
    litLayer: null, // 'title' | 'sub' | 'art' | null
    tipAnchor: null,
    toastTimer: null,
    settledTimer: null,
  };

  function renderAfterModal(key, animate) {
    state.modalKey = key;

    document.querySelectorAll("[data-modal-pick]").forEach((btn) => {
      const active = btn.dataset.modalPick === key;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    const paint = () => {
      let html = "";
      if (key === "login") {
        html = `
          <div class="after-m-title" data-layer="title">您还未登录</div>
          <div class="after-m-sub" data-layer="sub">请先登录之后再进行操作</div>
          <div class="after-m-art" data-layer="art">${artPlanetSVG("main")}</div>
          <button type="button" class="after-m-btn" data-toast="前往微信一键登录">立即登录</button>
        `;
      } else if (key === "stop") {
        html = `
          <div class="after-m-title" data-layer="title">停止灌溉</div>
          <div class="after-m-sub" data-layer="sub">停止后设备将不再进行灌溉</div>
          <div class="after-m-art" data-layer="art">${artDishSVG("main")}</div>
          <div class="after-m-btn-row">
            <button type="button" class="after-m-btn-ghost" data-toast="已取消操作">取消</button>
            <button type="button" class="after-m-btn" style="width:100%;" data-toast="已停止当前灌溉设备">确定</button>
          </div>
        `;
      } else {
        html = `
          <div class="after-m-title" data-layer="title">灌溉中… 56%</div>
          <div class="after-m-sub" data-layer="sub">灌溉完成后自动停止运行设备</div>
          <div class="after-m-art" data-layer="art">${artCubesSVG("main")}</div>
          <div class="after-m-prog-track" aria-hidden="true"><div class="after-m-prog-fill"></div></div>
        `;
      }
      afterModal.innerHTML = html;
      applyLayerHighlight();
    };

    if (animate) {
      afterModal.classList.add("is-swapping");
      window.setTimeout(() => {
        paint();
        window.requestAnimationFrame(() => afterModal.classList.remove("is-swapping"));
      }, 120);
    } else {
      paint();
    }
  }

  function applyLayerHighlight() {
    document.querySelectorAll("[data-layer]").forEach((el) => {
      el.classList.toggle("is-layer-lit", state.litLayer !== null && el.dataset.layer === state.litLayer);
    });
    document.querySelectorAll(".hier-band").forEach((btn) => {
      const active = btn.dataset.hl === state.litLayer;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  /* Populate static pure-code backgrounds & mini modal SVG art */
  document.getElementById("beforeBg1").innerHTML = buildHomeBackdrop("var(--mu)", true);
  document.getElementById("beforeBg2").innerHTML = buildHomeBackdrop("var(--mu)", true);
  document.getElementById("beforeArt1").innerHTML = artPlanetSVG("b1");
  document.getElementById("beforeArt2").innerHTML = artDishSVG("b2");
  document.getElementById("afterBgHost").innerHTML = buildHomeBackdrop("var(--u)", false);
  document.getElementById("irrigArtSide").innerHTML = artCubesSVG("side");

  /* Bind interactive controls */
  document.querySelectorAll("[data-modal-pick]").forEach((btn) => {
    btn.addEventListener("click", () => {
      settleNow();
      const k = btn.dataset.modalPick;
      if (k !== state.modalKey) renderAfterModal(k, true);
    });
  });

  bpThumbBtn.addEventListener("click", () => {
    settleNow();
    state.showThumb = !state.showThumb;
    afterScreen.classList.toggle("show-thumb", state.showThumb);
    bpThumbBtn.classList.toggle("is-active", state.showThumb);
    bpThumbBtn.setAttribute("aria-pressed", String(state.showThumb));
    showToast(state.showThumb ? "已叠加单手指控热区参考" : "已关闭热区参考");
  });

  bpDropBtn.addEventListener("click", () => {
    settleNow();
    state.centered = !state.centered;
    afterDim.classList.toggle("is-centered", state.centered);
    bpDropBtn.classList.toggle("is-active", !state.centered);
    bpDropBtn.setAttribute("aria-pressed", String(!state.centered));
    showToast(state.centered ? "对比预览 · 原居中弹窗" : "已恢复 · 底部下潜弹窗");
  });

  document.querySelectorAll(".hier-band").forEach((btn) => {
    btn.addEventListener("click", () => {
      settleNow();
      const k = btn.dataset.hl;
      state.litLayer = state.litLayer === k ? null : k;
      applyLayerHighlight();
    });
    btn.addEventListener("pointerenter", () => {
      state.litLayer = btn.dataset.hl;
      applyLayerHighlight();
    });
    btn.addEventListener("pointerleave", () => {
      state.litLayer = null;
      applyLayerHighlight();
    });
  });

  document.addEventListener("click", (e) => {
    const el = e.target.closest && e.target.closest("[data-toast]");
    if (!el) return;
    settleNow();
    showToast(el.getAttribute("data-toast"));
  });

  /* ------------------------------------------------------------------------
     4. Viewport-Anchored Top Tooltip (Always ABOVE element)
     ------------------------------------------------------------------------ */
  function showHoverTip(el) {
    const text = el.getAttribute("data-tip");
    if (!text) return;
    state.tipAnchor = el;
    hoverTip.textContent = text;

    const tipRect = hoverTip.getBoundingClientRect();
    const rect = el.getBoundingClientRect();
    const pad = 8;

    let x = rect.left + rect.width / 2 - tipRect.width / 2;
    let y = rect.top - tipRect.height - 8;

    if (y < pad) {
      x = rect.left - tipRect.width - 8;
      y = rect.top + rect.height / 2 - tipRect.height / 2;
    }

    x = Math.max(pad, Math.min(window.innerWidth - tipRect.width - pad, x));
    y = Math.max(pad, Math.min(window.innerHeight - tipRect.height - pad, y));

    hoverTip.style.setProperty("--tx", `${Math.round(x)}px`);
    hoverTip.style.setProperty("--ty", `${Math.round(y)}px`);
    hoverTip.classList.add("is-show");
  }

  function hideHoverTip() {
    state.tipAnchor = null;
    hoverTip.classList.remove("is-show");
  }

  document.addEventListener("pointerover", (e) => {
    const target = e.target.closest && e.target.closest("[data-tip]");
    if (target) showHoverTip(target);
  });

  document.addEventListener("pointerout", (e) => {
    if (!state.tipAnchor) return;
    const related = e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest("[data-tip]");
    if (related !== state.tipAnchor) hideHoverTip();
  });

  document.addEventListener("focusin", (e) => {
    const target = e.target.closest && e.target.closest("[data-tip]");
    if (target && target.matches(":focus-visible")) showHoverTip(target);
  });

  document.addEventListener("focusout", () => hideHoverTip());

  /* ------------------------------------------------------------------------
     5. Entrance Replay (strictly 0.3s zero residual delay) & Theme Toggle
     ------------------------------------------------------------------------ */
  function settleNow() {
    if (state.settledTimer) {
      window.clearTimeout(state.settledTimer);
      state.settledTimer = null;
    }
    root.classList.add("is-ready", "is-settled");
  }

  function playEntrance() {
    if (state.settledTimer) window.clearTimeout(state.settledTimer);
    root.classList.remove("is-ready", "is-settled");
    void document.body.offsetWidth;
    window.requestAnimationFrame(() => {
      root.classList.add("is-ready");
      state.settledTimer = window.setTimeout(settleNow, 310);
    });
  }

  function toggleTheme() {
    const isLight = root.getAttribute("data-surface") === "light";
    if (isLight) {
      root.removeAttribute("data-surface");
      themeBtn.setAttribute("aria-pressed", "false");
      showToast("深色画布");
    } else {
      root.setAttribute("data-surface", "light");
      themeBtn.setAttribute("aria-pressed", "true");
      showToast("浅色画布预览");
    }
  }

  function showToast(msg) {
    toastText.textContent = msg;
    toastEl.classList.add("is-show");
    if (state.toastTimer) window.clearTimeout(state.toastTimer);
    state.toastTimer = window.setTimeout(() => {
      toastEl.classList.remove("is-show");
    }, 1500);
  }

  replayBtn.addEventListener("click", () => playEntrance());
  themeBtn.addEventListener("click", () => {
    settleNow();
    toggleTheme();
  });

  document.addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key.toLowerCase();
    if (k === "r") playEntrance();
    else if (k === "t") {
      settleNow();
      toggleTheme();
    } else if (k === "escape") {
      if (state.showThumb) bpThumbBtn.click();
      if (state.centered) bpDropBtn.click();
    }
  });

  renderAfterModal("login", false);
  playEntrance();
})();
