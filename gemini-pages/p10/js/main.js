/* ==========================================================================
   汇智农小程序 · 布局优化 (p10)
   Pure Vanilla JS · Precision F-Overlay · Live V2.0 Tabs · Top Hover Tooltip
   ========================================================================== */

(function () {
  "use strict";

  const root = document.documentElement;
  const v1Body = document.getElementById("v1Body");
  const fPoly = document.getElementById("fOverlayPoly");
  const fSvg = document.getElementById("fOverlaySvg");
  const fToggleCard = document.getElementById("fToggleCard");
  const v2Screen = document.getElementById("v2Screen");
  const v2ImmersiveCard = document.getElementById("v2ImmersiveCard");
  const v2FlowCard = document.getElementById("v2FlowCard");
  const v2DescBtn = document.getElementById("v2DescBtn");
  const v2DescText = document.getElementById("v2DescText");
  const v2CodeBtn = document.getElementById("v2CodeBtn");
  const v2Timeline = document.getElementById("v2Timeline");
  const v2Tabs = document.querySelectorAll(".v2-tab");
  const hoverTip = document.getElementById("hoverTip");
  const toastEl = document.getElementById("toast");
  const toastText = document.getElementById("toastText");
  const replayBtn = document.getElementById("replayBtn");
  const themeBtn = document.getElementById("themeBtn");

  const heroSrcEl = document.getElementById("v2HeroImg");

  const state = {
    showF: true,
    v2Focus: null, // 'immersive' | 'flow' | null
    descExpanded: false,
    traceTab: "grow",
    tipAnchor: null,
    toastTimer: null,
    settledTimer: null,
  };

  /* ------------------------------------------------------------------------
     1. V2.0 Traceability Tab Entries
     ------------------------------------------------------------------------ */
  const TRACE_DATA = {
    grow: {
      time: "2024-06-13 12:00",
      type: "photo",
      text: "植株生长势强，叶片较大，主侧蔓结瓜为主，成瓜性好，瓜条性好，瓜条生长速度快，瓜把特短，瓜长35厘米，瓜色深绿。",
    },
    qc: {
      time: "2024-06-12 09:40",
      type: "badge",
      badgeLabel: "农残合格",
      text: "经县级农产品质量安全检测中心抽检，有机磷与氨基甲酸酯类抑制率 1.8%，符合绿色食品 A 级标准，准予上市。",
    },
    cert: {
      time: "2024-05-18 15:20",
      type: "badge",
      badgeLabel: "绿色认证",
      text: "已获绿色食品认证证书与基地物联网溯源编码，全程记录棚室温度、光照、滴灌及有机肥投入台账，一物一码可查。",
    },
    seed: {
      time: "2024-03-26 08:15",
      type: "badge",
      badgeLabel: "良种定植",
      text: "选用抗霜霉病优质嫁接砧木，行距 70 厘米、株距 32 厘米起垄定植，配套滴灌带与防虫网绿色防控设施。",
    },
  };

  /* ------------------------------------------------------------------------
     2. Compute Exact Stepped Coral F-Pattern Polygon Inside V1.0
     ------------------------------------------------------------------------ */
  function syncFOverlay() {
    if (!v1Body || !fPoly || !fSvg) return;
    const base = v1Body.getBoundingClientRect();
    if (base.width < 10 || base.height < 10) return;

    const photo = document.getElementById("v1Photo").getBoundingClientRect();
    const info = document.getElementById("v1InfoCard").getBoundingClientRect();
    const introBody = document.getElementById("v1IntroBody").getBoundingClientRect();
    const traceHead = document.getElementById("v1TraceHead").getBoundingClientRect();

    const padX = 2;
    const left = Math.max(2, info.left - base.left - padX);
    const right = Math.min(base.width - 2, info.right - base.left + padX);
    const stemRight = left + (right - left) * 0.285;

    // Top bar begins over lower 22% of cucumber photo (matching original p10 slide)
    const y0 = photo.bottom - base.top - photo.height * 0.22;
    const y1 = info.bottom - base.top + 1;
    const y2 = introBody.top - base.top - 4;
    const y3 = introBody.bottom - base.top + 6;
    const y4 = Math.min(base.height - 2, traceHead.bottom - base.top + 5);

    const pts = [
      [left, y0],
      [right, y0],
      [right, y1],
      [stemRight, y1],
      [stemRight, y2],
      [right, y2],
      [right, y3],
      [stemRight, y3],
      [stemRight, y4],
      [left, y4],
    ]
      .map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`)
      .join(" ");

    fSvg.setAttribute("viewBox", `0 0 ${base.width.toFixed(1)} ${base.height.toFixed(1)}`);
    fPoly.setAttribute("points", pts);
  }

  function toggleFOverlay(announce) {
    state.showF = !state.showF;
    v1Body.classList.toggle("is-f-hidden", !state.showF);
    fToggleCard.classList.toggle("is-active", state.showF);
    fToggleCard.setAttribute("aria-pressed", String(state.showF));
    if (announce) {
      showToast(state.showF ? "已显示 V1.0 F型浏览路径" : "已隐藏 F型覆层 · 查看原界面");
    }
  }

  fToggleCard.addEventListener("click", () => {
    settleNow();
    toggleFOverlay(true);
  });

  v1Body.addEventListener("click", () => {
    settleNow();
    toggleFOverlay(true);
  });

  /* ------------------------------------------------------------------------
     3. V2.0 Callout Focus Highlight (沉浸式布局 / 用户心流)
     ------------------------------------------------------------------------ */
  function toggleV2Focus(mode) {
    state.v2Focus = state.v2Focus === mode ? null : mode;
    v2Screen.classList.toggle("focus-immersive", state.v2Focus === "immersive");
    v2Screen.classList.toggle("focus-flow", state.v2Focus === "flow");
    v2ImmersiveCard.classList.toggle("is-active", state.v2Focus === "immersive");
    v2FlowCard.classList.toggle("is-active", state.v2Focus === "flow");
    v2ImmersiveCard.setAttribute("aria-pressed", String(state.v2Focus === "immersive"));
    v2FlowCard.setAttribute("aria-pressed", String(state.v2Focus === "flow"));
  }

  v2ImmersiveCard.addEventListener("click", () => {
    settleNow();
    toggleV2Focus("immersive");
  });

  v2FlowCard.addEventListener("click", () => {
    settleNow();
    toggleV2Focus("flow");
  });

  document.querySelector(".panel-right").addEventListener("click", (e) => {
    if (e.target === e.currentTarget && state.v2Focus) {
      toggleV2Focus(state.v2Focus);
    }
  });

  /* ------------------------------------------------------------------------
     4. V2.0 Expandable Intro & Live Traceability Tabs
     ------------------------------------------------------------------------ */
  v2DescBtn.addEventListener("click", () => {
    settleNow();
    state.descExpanded = !state.descExpanded;
    v2DescText.classList.toggle("is-expanded", state.descExpanded);
    v2DescBtn.setAttribute("aria-expanded", String(state.descExpanded));
    v2DescBtn.querySelector("span").textContent = state.descExpanded ? "收起" : "详情";
  });

  v2CodeBtn.addEventListener("click", () => {
    settleNow();
    copyText("NO.1720160560321667119", "已复制溯源码 · NO.1720160560321667119");
  });

  function renderTraceTab(key, animate) {
    state.traceTab = key;
    const item = TRACE_DATA[key] || TRACE_DATA.grow;

    v2Tabs.forEach((btn) => {
      const active = btn.dataset.trace === key;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    const paint = () => {
      const thumbMarkup =
        item.type === "photo"
          ? `<img src="${heroSrcEl.getAttribute("src")}" alt="黄瓜生长过程实拍" />`
          : `<span class="v2-entry-badge">
               <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                 <circle cx="12" cy="12" r="8.5" />
                 <path d="M8.5 12.2 L10.8 14.5 L15.8 9.5" />
               </svg>
               <span>${item.badgeLabel}</span>
             </span>`;

      v2Timeline.innerHTML = `
        <div class="v2-time-row">
          <span class="v2-time-icon" aria-hidden="true">
            <svg viewBox="0 0 16 16" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round">
              <path d="M8 4.2 V8.2 L10.8 9.8" />
            </svg>
          </span>
          <span>${item.time}</span>
        </div>
        <div class="v2-entry">
          <span class="v2-entry-thumb">${thumbMarkup}</span>
          <p class="v2-entry-text">${item.text}</p>
        </div>
      `;
    };

    if (animate) {
      v2Timeline.classList.add("is-swapping");
      window.setTimeout(() => {
        paint();
        window.requestAnimationFrame(() => v2Timeline.classList.remove("is-swapping"));
      }, 120);
    } else {
      paint();
    }
  }

  v2Tabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      settleNow();
      if (btn.dataset.trace === state.traceTab) return;
      renderTraceTab(btn.dataset.trace, true);
    });
  });

  /* ------------------------------------------------------------------------
     5. Single Viewport-Anchored Tooltip (ALWAYS ABOVE element, zero clipping)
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
     6. Entrance Replay (0.3s zero residual delay), Theme & Clipboard
     ------------------------------------------------------------------------ */
  function settleNow() {
    if (state.settledTimer) {
      window.clearTimeout(state.settledTimer);
      state.settledTimer = null;
    }
    root.classList.add("is-ready", "is-settled");
    syncFOverlay();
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

  function toggleSurfaceTheme() {
    const isDark = root.getAttribute("data-surface") === "dark";
    if (isDark) {
      root.removeAttribute("data-surface");
      themeBtn.setAttribute("aria-pressed", "false");
      showToast("浅色对比区");
    } else {
      root.setAttribute("data-surface", "dark");
      themeBtn.setAttribute("aria-pressed", "true");
      showToast("深色画布预览");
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

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast(successMsg))
        .catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } catch {
      showToast("复制失败");
    }
    document.body.removeChild(ta);
  }

  replayBtn.addEventListener("click", () => playEntrance());
  themeBtn.addEventListener("click", () => {
    settleNow();
    toggleSurfaceTheme();
  });

  document.addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key.toLowerCase();
    if (k === "r") playEntrance();
    else if (k === "t") {
      settleNow();
      toggleSurfaceTheme();
    } else if (k === "f") {
      settleNow();
      toggleFOverlay(true);
    } else if (k === "escape" && state.v2Focus) {
      toggleV2Focus(state.v2Focus);
    }
  });

  /* ------------------------------------------------------------------------
     7. Boot & Resize Sync
     ------------------------------------------------------------------------ */
  renderTraceTab("grow", false);

  if (window.ResizeObserver) {
    const ro = new ResizeObserver(() => syncFOverlay());
    ro.observe(v1Body);
  }
  window.addEventListener("resize", () => {
    syncFOverlay();
    hideHoverTip();
  });
  window.addEventListener("load", syncFOverlay);

  playEntrance();
  window.requestAnimationFrame(syncFOverlay);
})();
