/* ==========================================================================
   汇智农小程序 · 用户动机 (p12)
   Pure Vanilla JS · Dynamic Leader Lines · Live Snapshot & Device Switch
   ========================================================================== */

(function () {
  "use strict";

  const root = document.documentElement;
  const rightStage = document.getElementById("rightStage");
  const leaderSvg = document.getElementById("leaderSvg");
  const mpContent = document.getElementById("mpContent");
  const wireframeEl = document.getElementById("beforeWireframe");
  const camFrame = document.getElementById("camFrame");
  const camImg = document.getElementById("camImg");
  const camTime = document.getElementById("camTime");
  const devNameEl = document.getElementById("devName");
  const devSwitchBtn = document.getElementById("devSwitchBtn");
  const snapStrip = document.getElementById("snapStrip");
  const captureBtn = document.getElementById("captureBtn");
  const hoverTip = document.getElementById("hoverTip");
  const toastEl = document.getElementById("toast");
  const toastText = document.getElementById("toastText");
  const replayBtn = document.getElementById("replayBtn");
  const themeBtn = document.getElementById("themeBtn");

  // Single deduplicated HD image source
  const fieldSrc = camImg.getAttribute("src");

  const DEVICES = [
    { id: "苗情设备205419", time: "2024-05-25 10:39:18", filter: "saturate(1.06) contrast(1.03)", pos: "center 52%" },
    { id: "苗情设备205420", time: "2024-05-25 10:40:06", filter: "brightness(1.03) saturate(1.12) hue-rotate(-5deg)", pos: "28% 58%" },
  ];

  const SNAPSHOTS = [
    { label: "09:42", full: "2024-05-25 09:42:11", filter: "brightness(1.04) saturate(1.08)", pos: "center 50%" },
    { label: "07:35", full: "2024-05-25 07:35:48", filter: "brightness(0.95) saturate(0.94) hue-rotate(6deg)", pos: "35% 54%" },
    { label: "05-16", full: "2024-05-16 16:18:05", filter: "brightness(1.01) saturate(1.14) sepia(0.08)", pos: "72% 48%" },
    { label: "05-15", full: "2024-05-15 17:40:22", filter: "brightness(0.92) saturate(1.05) sepia(0.14)", pos: "22% 52%" },
  ];

  const state = {
    focusZone: null, // 'focus' | 'snap' | 'alert' | 'before' | null
    devIdx: 0,
    activeSnap: -1, // -1 means live feed
    tipAnchor: null,
    toastTimer: null,
    settledTimer: null,
  };

  /* ------------------------------------------------------------------------
     1. Render Horizontal Snapshot Strip (shares single HD base64 asset)
     ------------------------------------------------------------------------ */
  function renderSnapshots() {
    snapStrip.innerHTML = SNAPSHOTS.map(
      (s, i) => `
        <button
          type="button"
          class="snap-item${state.activeSnap === i ? " is-active" : ""}"
          data-snap-idx="${i}"
          data-tip="回看抓拍 · ${s.full}"
        >
          <span class="snap-thumb">
            <img src="${fieldSrc}" alt="抓拍画面 ${s.label}" style="filter:${s.filter};object-position:${s.pos};" />
          </span>
          <span class="snap-time">${s.label}</span>
        </button>
      `
    ).join("");

    snapStrip.querySelectorAll(".snap-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        settleNow();
        const idx = Number(btn.dataset.snapIdx);
        if (state.activeSnap === idx) {
          state.activeSnap = -1;
          applyLiveDevice(false);
          showToast("已恢复实时监控画面");
        } else {
          state.activeSnap = idx;
          const s = SNAPSHOTS[idx];
          camImg.style.filter = s.filter;
          camImg.style.objectPosition = s.pos;
          camTime.textContent = s.full;
          showToast(`查看抓拍 · ${s.label}`);
        }
        snapStrip.querySelectorAll(".snap-item").forEach((b, j) => {
          b.classList.toggle("is-active", j === state.activeSnap);
        });
      });
    });
  }

  function applyLiveDevice(announce) {
    const dev = DEVICES[state.devIdx];
    devNameEl.textContent = dev.id;
    camImg.style.filter = dev.filter;
    camImg.style.objectPosition = dev.pos;
    camTime.textContent = dev.time;
    if (announce) showToast(`已切换设备 · ${dev.id}`);
  }

  devSwitchBtn.addEventListener("click", () => {
    settleNow();
    state.devIdx = (state.devIdx + 1) % DEVICES.length;
    state.activeSnap = -1;
    applyLiveDevice(true);
    snapStrip.querySelectorAll(".snap-item").forEach((b) => b.classList.remove("is-active"));
  });

  captureBtn.addEventListener("click", () => {
    settleNow();
    camFrame.classList.add("is-flash");
    window.setTimeout(() => camFrame.classList.remove("is-flash"), 160);
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    const ss = String(now.getSeconds()).padStart(2, "0");
    const stamp = `2024-05-25 ${hh}:${mm}:${ss}`;
    SNAPSHOTS.unshift({
      label: `${hh}:${mm}`,
      full: stamp,
      filter: camImg.style.filter || DEVICES[state.devIdx].filter,
      pos: camImg.style.objectPosition || DEVICES[state.devIdx].pos,
    });
    if (SNAPSHOTS.length > 6) SNAPSHOTS.pop();
    state.activeSnap = 0;
    camTime.textContent = stamp;
    renderSnapshots();
    snapStrip.scrollTo({ left: 0, behavior: "smooth" });
    showToast(`手动抓拍成功 · ${hh}:${mm}:${ss}`);
  });

  /* ------------------------------------------------------------------------
     2. Dynamic Angled Dashed Mint Leader Lines (Blueprints -> AFTER Phone)
     ------------------------------------------------------------------------ */
  function syncLeaders() {
    if (!leaderSvg || window.innerWidth <= 720) {
      if (leaderSvg) leaderSvg.innerHTML = "";
      return;
    }

    const base = rightStage.getBoundingClientRect();
    const links = [
      { id: "focus", from: "bp-focus-box", to: "zone-focus", fy: 0.62, ty: 0.42 },
      { id: "snap", from: "bp-snap-box", to: "zone-snap", fy: 0.56, ty: 0.56 },
      { id: "alert", from: "bp-alert-box", to: "zone-alert", fy: 0.52, ty: 0.32 },
    ];

    const groups = links
      .map(({ id, from, to, fy, ty }) => {
        const fEl = document.getElementById(from);
        const tEl = document.getElementById(to);
        if (!fEl || !tEl) return "";

        const fr = fEl.getBoundingClientRect();
        const tr = tEl.getBoundingClientRect();

        const x1 = fr.right - base.left + 10;
        const y1 = fr.top - base.top + fr.height * fy;
        const x2 = tr.left - base.left - 2;
        const y2 = tr.top - base.top + tr.height * ty;
        const bendX = x1 + (x2 - x1) * 0.44;

        const cls =
          !state.focusZone || state.focusZone === "before"
            ? "leader-group"
            : state.focusZone === id
              ? "leader-group is-active"
              : "leader-group is-dim";

        return `
          <g class="${cls}">
            <path class="leader-path" d="M ${x1.toFixed(1)} ${y1.toFixed(1)} H ${bendX.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)}" />
            <circle class="leader-dot" cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="2.5" />
            <circle class="leader-dot" cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="2.5" />
          </g>
        `;
      })
      .join("");

    leaderSvg.setAttribute("viewBox", `0 0 ${base.width.toFixed(1)} ${base.height.toFixed(1)}`);
    leaderSvg.innerHTML = groups;
  }

  function setFocus(zone) {
    state.focusZone = state.focusZone === zone ? null : zone;
    const isPhoneZone = ["focus", "snap", "alert"].includes(state.focusZone);

    mpContent.classList.toggle("has-focus", isPhoneZone);
    document.querySelectorAll(".mp-zone").forEach((z) => {
      z.classList.toggle("is-focused", z.dataset.zone === state.focusZone);
    });

    wireframeEl.classList.toggle("is-highlight", state.focusZone === "before");

    document.querySelectorAll(".bp-card").forEach((btn) => {
      const active = btn.dataset.focus === state.focusZone;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    document.querySelectorAll(".flow-step").forEach((btn) => {
      const active = btn.dataset.focus === state.focusZone;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    syncLeaders();
  }

  document.querySelectorAll(".bp-card, .flow-step").forEach((btn) => {
    btn.addEventListener("click", () => {
      settleNow();
      setFocus(btn.dataset.focus);
    });
  });

  document.querySelector(".panel-right").addEventListener("click", (e) => {
    if (e.target === e.currentTarget && state.focusZone) {
      setFocus(state.focusZone);
    }
  });

  document.addEventListener("click", (e) => {
    const el = e.target.closest && e.target.closest("[data-toast]");
    if (!el) return;
    settleNow();
    showToast(el.getAttribute("data-toast"));
  });

  /* ------------------------------------------------------------------------
     3. Viewport-Anchored Floating Top Tooltip (Always ABOVE element)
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
     4. Entrance Replay (0.3s zero residual delay) & Theme Toggle
     ------------------------------------------------------------------------ */
  function settleNow() {
    if (state.settledTimer) {
      window.clearTimeout(state.settledTimer);
      state.settledTimer = null;
    }
    root.classList.add("is-ready", "is-settled");
    syncLeaders();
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
    } else if (k === "escape" && state.focusZone) {
      setFocus(state.focusZone);
    }
  });

  /* ------------------------------------------------------------------------
     5. Boot & Resize Sync
     ------------------------------------------------------------------------ */
  renderSnapshots();
  applyLiveDevice(false);

  if (window.ResizeObserver) {
    const ro = new ResizeObserver(() => syncLeaders());
    ro.observe(rightStage);
  }
  window.addEventListener("resize", () => {
    syncLeaders();
    hideHoverTip();
  });
  window.addEventListener("load", syncLeaders);

  playEntrance();
  window.requestAnimationFrame(syncLeaders);
})();
