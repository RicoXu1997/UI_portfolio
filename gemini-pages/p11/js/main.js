/* ==========================================================================
   汇智农小程序 · 决策体验 (p11)
   Pure Vanilla JS · Dynamic Orthogonal Leaders · Live V1/V2 Phone Preview
   ========================================================================== */

(function () {
  "use strict";

  const root = document.documentElement;
  const stageEl = document.getElementById("stage");
  const leaderSvg = document.getElementById("leaderSvg");
  const mpBody = document.getElementById("mpBody");
  const phoneExperts = document.getElementById("phoneExperts");
  const phoneQa = document.getElementById("phoneQa");
  const searchInput = document.getElementById("searchInput");
  const searchBtn = document.getElementById("searchBtn");
  const hoverTip = document.getElementById("hoverTip");
  const toastEl = document.getElementById("toast");
  const toastText = document.getElementById("toastText");
  const replayBtn = document.getElementById("replayBtn");
  const themeBtn = document.getElementById("themeBtn");

  // Reusable avatar sources (resolved once so standalone HTML deduplicates base64)
  const AVATARS = {
    wxl: document.getElementById("assetWxl").getAttribute("src"),
    xzt: document.getElementById("assetXzt").getAttribute("src"),
    why: document.getElementById("assetWhy").getAttribute("src"),
  };

  /* ------------------------------------------------------------------------
     1. Data & Reusable Star Renderer
     ------------------------------------------------------------------------ */
  const EXPERTS = [
    {
      name: "王欣兰",
      role: "高级农艺师",
      domain: "农资农技",
      domainTags: ["农资农机", "种子种苗", "智慧农业"],
      bio: "从业经历36年，在职期间主要从…",
      score: "9.5",
      fillStars: 4.8,
      count: "1826人评分",
      avatar: AVATARS.wxl,
    },
    {
      name: "向泽涛",
      role: "高级农艺师",
      domain: "作物种植",
      domainTags: ["作物种植", "种子种苗", "储藏加工"],
      bio: "现年65岁，高级农艺师，从业…",
      score: "9.2",
      fillStars: 4.2,
      count: "1586人评分",
      avatar: AVATARS.xzt,
    },
  ];

  function buildStarsSVG(rating) {
    const out = [];
    for (let i = 1; i <= 5; i++) {
      const diff = rating - (i - 1);
      let fill = "#e4e7eb";
      if (diff >= 0.75) fill = "#f59b38";
      else if (diff >= 0.25) fill = "url(#star-half)";
      out.push(
        `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.2 L10.1 5.4 L14.8 6.1 L11.4 9.4 L12.2 14.1 L8 11.9 L3.8 14.1 L4.6 9.4 L1.2 6.1 L5.9 5.4 Z" fill="${fill}"/></svg>`
      );
    }
    return out.join("");
  }

  function expertCardHTML(exp, version, muted) {
    const isV2 = version === "v2";
    const roleEl = isV2
      ? `<span class="exp-role-pill">${exp.role}</span>`
      : `<span class="exp-role-plain">${exp.role}</span>`;

    const leftFoot = isV2
      ? `<span class="exp-rating-v2">
           <span class="exp-score-v2">${exp.score}</span>
           <span class="exp-stars-col">
             <span class="exp-stars">${buildStarsSVG(exp.fillStars)}</span>
             <span class="exp-count">${exp.count}</span>
           </span>
         </span>`
      : `<span class="exp-score-v1">${exp.score}</span>`;

    const askBtn = isV2
      ? `<button type="button" class="ask-btn-v2" data-tip="向${exp.name}发起咨询" data-toast="发起提问 · ${exp.name}（${exp.role}）">
           <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" aria-hidden="true">
             <rect x="1.8" y="2.5" width="12.4" height="9.2" rx="1.6"/>
             <path d="M5.5 11.7 L4.2 14.2 L8.2 11.7"/>
             <line x1="4.8" y1="6.1" x2="11.2" y2="6.1" stroke-linecap="round"/>
             <line x1="4.8" y1="8.7" x2="9.2" y2="8.7" stroke-linecap="round"/>
           </svg>
           <span>我要提问</span>
         </button>`
      : `<button type="button" class="ask-btn-v1" data-tip="向${exp.name}发起咨询" data-toast="发起提问 · ${exp.name}">我要提问</button>`;

    return `
      <div class="exp-card mp-zone-card${muted ? " is-muted" : ""}">
        <div class="exp-top">
          <span class="exp-avatar"><img src="${exp.avatar}" alt="${exp.name}" /></span>
          <div class="exp-info">
            <div class="exp-head-row">
              <span class="exp-name">${exp.name}</span>
              ${roleEl}
            </div>
            <div class="exp-meta">擅长领域：<strong>${exp.domain}</strong></div>
            <div class="exp-bio">专家简介：${exp.bio}</div>
          </div>
        </div>
        <div class="exp-foot">
          ${leftFoot}
          ${askBtn}
        </div>
      </div>
    `;
  }

  function qaCardHTML(version) {
    if (version === "v1") {
      return `
        <div class="qa-card mp-zone-card">
          <div class="qa-v1-cat">农资农技</div>
          <div class="qa-v1-row">
            <div class="qa-v1-head">
              <span class="qa-v1-who"><span class="qa-tag-q">问</span>张丹</span>
              <span class="qa-v1-time">2024-10-12 12:00:35</span>
            </div>
            <div class="qa-v1-text">小麦叶子发黄怎么办？</div>
          </div>
          <div class="qa-v1-row">
            <div class="qa-v1-head">
              <span class="qa-v1-who"><span class="qa-tag-a">答</span>王海洋</span>
              <span class="qa-v1-time">2024-10-12 12:18:10</span>
            </div>
            <div class="qa-v1-text">一般黄叶与缺素有关，建议施含氮肥料。</div>
          </div>
        </div>
      `;
    }
    return `
      <div class="qa-card mp-zone-card">
        <div class="qa-v2-q">
          <span class="qa-q-badge">Q</span>
          <span>小麦叶子发黄怎么办？</span>
        </div>
        <div class="qa-v2-box">
          <div class="qa-v2-author">
            <span class="qa-v2-avatar"><img src="${AVATARS.why}" alt="王海洋" /></span>
            <span><strong>王海洋</strong> 作物种植 高级农艺师</span>
          </div>
          <p class="qa-v2-ans">
            在冬季气温偏高的情况下，小麦旺长，春季气温骤降导致冻害发黄。解决方法是在返青期前及…
          </p>
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     2. State & Renderers
     ------------------------------------------------------------------------ */
  const state = {
    expVersion: "v2",
    qaVersion: "v2",
    selectedDomain: null,
    searchQuery: "",
    focusZone: null, // 'domain' | 'expert' | 'qa' | null
    tipAnchor: null,
    toastTimer: null,
    settledTimer: null,
  };

  function renderPhoneExperts() {
    const q = state.searchQuery.trim().toLowerCase();
    phoneExperts.innerHTML = EXPERTS.map((exp) => {
      let match = true;
      if (state.selectedDomain && !exp.domainTags.includes(state.selectedDomain)) {
        match = false;
      }
      if (q && !(exp.name + exp.domain + exp.bio).toLowerCase().includes(q)) {
        match = false;
      }
      return expertCardHTML(exp, state.expVersion, !match);
    }).join("");
  }

  function renderPhoneQa() {
    phoneQa.innerHTML = qaCardHTML(state.qaVersion);
  }

  function renderRightComparisons() {
    document.getElementById("cmpExpV1").innerHTML = expertCardHTML(EXPERTS[0], "v1", false);
    document.getElementById("cmpExpV2").innerHTML = expertCardHTML(EXPERTS[0], "v2", false);
    document.getElementById("cmpQaV1").innerHTML = qaCardHTML("v1");
    document.getElementById("cmpQaV2").innerHTML = qaCardHTML("v2");
  }

  function syncComparisonActive() {
    document.querySelectorAll("[data-exp-ver]").forEach((btn) => {
      const active = btn.dataset.expVer === state.expVersion;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    document.querySelectorAll("[data-qa-ver]").forEach((btn) => {
      const active = btn.dataset.qaVer === state.qaVersion;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  /* ------------------------------------------------------------------------
     3. Dynamic Orthogonal Dashed Mint Leader Lines (Left Notes -> Phone)
     ------------------------------------------------------------------------ */
  function syncLeaders() {
    if (!leaderSvg || window.innerWidth <= 1180) {
      if (leaderSvg) leaderSvg.innerHTML = "";
      return;
    }

    const base = stageEl.getBoundingClientRect();
    const links = [
      { id: "domain", from: "note-domain", to: "zone-domain-card", yRatio: 0.34 },
      { id: "expert", from: "note-expert", to: "zone-expert", yRatio: 0.38 },
      { id: "qa", from: "note-qa", to: "zone-qa-card", yRatio: 0.62 },
    ];

    const groups = links
      .map(({ id, from, to, yRatio }) => {
        const fEl = document.getElementById(from);
        const tEl = document.getElementById(to);
        if (!fEl || !tEl) return "";

        const fr = fEl.getBoundingClientRect();
        const tr = tEl.getBoundingClientRect();

        const x1 = fr.right - base.left + 8;
        const y1 = fr.top - base.top + fr.height * 0.56;
        const x2 = tr.left - base.left + 4;
        const y2 = tr.top - base.top + tr.height * yRatio;
        const midX = x1 + (x2 - x1) * 0.42;

        const cls =
          state.focusZone === null
            ? "leader-group"
            : state.focusZone === id
              ? "leader-group is-active"
              : "leader-group is-dim";

        return `
          <g class="${cls}" data-leader="${id}">
            <path class="leader-path" d="M ${x1.toFixed(1)} ${y1.toFixed(1)} H ${midX.toFixed(1)} V ${y2.toFixed(1)} H ${x2.toFixed(1)}" />
            <circle class="leader-dot" cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="2.6" />
            <circle class="leader-dot" cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="2.6" />
          </g>
        `;
      })
      .join("");

    leaderSvg.setAttribute("viewBox", `0 0 ${base.width.toFixed(1)} ${base.height.toFixed(1)}`);
    leaderSvg.innerHTML = groups;
  }

  function toggleFocusZone(zoneId) {
    state.focusZone = state.focusZone === zoneId ? null : zoneId;
    mpBody.classList.toggle("has-focus", state.focusZone !== null);

    document.querySelectorAll(".mp-zone").forEach((z) => {
      z.classList.toggle("is-focused", z.dataset.zone === state.focusZone);
    });

    document.querySelectorAll(".note-btn").forEach((btn) => {
      const active = btn.dataset.focus === state.focusZone;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    syncLeaders();
  }

  /* ------------------------------------------------------------------------
     4. Bind Interactions
     ------------------------------------------------------------------------ */
  document.querySelectorAll(".note-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      settleNow();
      toggleFocusZone(btn.dataset.focus);
    });
  });

  document.querySelectorAll(".domain-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      settleNow();
      const name = btn.dataset.domain;
      state.selectedDomain = state.selectedDomain === name ? null : name;
      document.querySelectorAll(".domain-btn").forEach((b) => {
        const active = b.dataset.domain === state.selectedDomain;
        b.classList.toggle("is-selected", active);
        b.setAttribute("aria-pressed", String(active));
      });
      renderPhoneExperts();
      showToast(state.selectedDomain ? `筛选领域 · ${state.selectedDomain}` : "已显示全部领域专家");
    });
  });

  function runSearch() {
    settleNow();
    state.searchQuery = searchInput.value;
    renderPhoneExperts();
    const q = state.searchQuery.trim();
    showToast(q ? `搜索「${q}」` : "已重置专家列表");
  }

  searchBtn.addEventListener("click", runSearch);
  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") runSearch();
  });

  document.querySelectorAll("[data-exp-ver]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      if (e.target.closest(".ask-btn-v1, .ask-btn-v2")) return;
      settleNow();
      const v = btn.dataset.expVer;
      if (v === state.expVersion) return;
      state.expVersion = v;
      renderPhoneExperts();
      syncComparisonActive();
      window.requestAnimationFrame(syncLeaders);
      showToast(`手机内专家卡片已切换 · ${v.toUpperCase()}`);
    });
  });

  document.querySelectorAll("[data-qa-ver]").forEach((btn) => {
    btn.addEventListener("click", () => {
      settleNow();
      const v = btn.dataset.qaVer;
      if (v === state.qaVersion) return;
      state.qaVersion = v;
      renderPhoneQa();
      syncComparisonActive();
      window.requestAnimationFrame(syncLeaders);
      showToast(`手机内问答卡片已切换 · ${v.toUpperCase()}`);
    });
  });

  stageEl.addEventListener("click", (e) => {
    if (e.target === stageEl && state.focusZone) {
      toggleFocusZone(state.focusZone);
    }
  });

  document.addEventListener("click", (e) => {
    const el = e.target.closest && e.target.closest("[data-toast]");
    if (!el) return;
    settleNow();
    showToast(el.getAttribute("data-toast"));
  });

  /* ------------------------------------------------------------------------
     5. Viewport-Anchored Floating Top Tooltip (Always ABOVE element)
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
     6. Entrance Replay (strictly 0.3s, cleared at 310ms) & Theme Toggle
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
    if (document.activeElement === searchInput) return;
    const k = e.key.toLowerCase();
    if (k === "r") playEntrance();
    else if (k === "t") {
      settleNow();
      toggleTheme();
    } else if (k === "escape" && state.focusZone) {
      toggleFocusZone(state.focusZone);
    }
  });

  /* ------------------------------------------------------------------------
     7. Boot & Resize Sync
     ------------------------------------------------------------------------ */
  renderPhoneExperts();
  renderPhoneQa();
  renderRightComparisons();
  syncComparisonActive();

  if (window.ResizeObserver) {
    const ro = new ResizeObserver(() => syncLeaders());
    ro.observe(stageEl);
  }
  window.addEventListener("resize", () => {
    syncLeaders();
    hideHoverTip();
  });
  window.addEventListener("load", syncLeaders);

  playEntrance();
  window.requestAnimationFrame(syncLeaders);
})();
