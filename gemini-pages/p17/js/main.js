/* ==========================================================================
   掌上丰收小程序 · 设计优化 / 消息中心 (p17)
   Pure Vanilla JS · Live Category/Unread Filtering · Dynamic Leader Lines
   ========================================================================== */

(function () {
  "use strict";

  const root = document.documentElement;
  const stageInner = document.getElementById("stageInner");
  const leaderSvg = document.getElementById("leaderSvg");
  const afterScreen = document.getElementById("afterScreen");
  const beforeList = document.getElementById("beforeList");
  const msgList = document.getElementById("msgList");
  const hoverTip = document.getElementById("hoverTip");
  const toastEl = document.getElementById("toast");
  const toastText = document.getElementById("toastText");
  const replayBtn = document.getElementById("replayBtn");
  const themeBtn = document.getElementById("themeBtn");

  // Single deduplicated HD avatar pool
  const AV = {
    zhang: document.getElementById("avZhang").getAttribute("src"),
    wang: document.getElementById("avWang").getAttribute("src"),
    cai: document.getElementById("avCai").getAttribute("src"),
    fang: document.getElementById("avFang").getAttribute("src"),
  };

  /* Crisp vector icons */
  const ICON_SIREN = `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <g stroke="#ff6654" stroke-width="1.6" stroke-linecap="round">
        <line x1="12" y1="2.5" x2="12" y2="5.2"/>
        <line x1="5.2" y1="5.8" x2="7.2" y2="7.8"/>
        <line x1="18.8" y1="5.8" x2="16.8" y2="7.8"/>
      </g>
      <path d="M7.2 17.8 V12.5 A4.8 4.8 0 0 1 16.8 12.5 V17.8 Z" fill="#f76152"/>
      <path d="M9.6 12 A2.4 2.4 0 0 1 11.6 9.8" fill="none" stroke="#ffd8d4" stroke-width="1.4" stroke-linecap="round"/>
      <rect x="5.4" y="17.5" width="13.2" height="2.8" rx="1.4" fill="#ff9e94"/>
    </svg>
  `;

  const ICON_BELL_AMBER = `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 4.2 A5.2 5.2 0 0 0 6.8 9.4 V13.8 L5 16.4 H19 L17.2 13.8 V9.4 A5.2 5.2 0 0 0 12 4.2 Z" fill="#ff9c38"/>
      <circle cx="12" cy="18.4" r="2" fill="#f0821e"/>
      <circle cx="12" cy="3.6" r="1.2" fill="#ffb85c"/>
    </svg>
  `;

  const ICON_BELL_WHITE = `
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 4.2 A5.2 5.2 0 0 0 6.8 9.4 V13.8 L5 16.4 H19 L17.2 13.8 V9.4 A5.2 5.2 0 0 0 12 4.2 Z"/>
      <circle cx="12" cy="18.6" r="2"/>
    </svg>
  `;

  const ICON_CHAT_MINT = `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3.5" y="5" width="13.2" height="9.6" rx="2.6" fill="#2cc496"/>
      <path d="M6.8 14.5 L5.2 17.5 L9.5 14.5 Z" fill="#2cc496"/>
      <rect x="9.6" y="10.4" width="10.8" height="8" rx="2.2" fill="#6ae0ba"/>
      <path d="M17.5 18.2 L19 20.4 L15.4 18.2 Z" fill="#6ae0ba"/>
      <circle cx="8" cy="9.8" r="1" fill="#ffffff"/>
      <circle cx="11.2" cy="9.8" r="1" fill="#ffffff"/>
    </svg>
  `;

  const ICON_BROOM = `
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M8 2.2 V6.2"/>
      <path d="M3.2 6.8 H12.8 L11.8 13.2 H4.2 Z"/>
      <path d="M6.4 10 V13 M9.6 10 V13"/>
    </svg>
  `;

  /* Message dataset */
  const MESSAGES = [
    { id: 1, type: "notice", title: "设备离线", time: "刚刚", body: "气象设备3285016287211837离线，请及时维修", unread: 0 },
    { id: 2, type: "alarm", title: "高温告警", time: "昨天", body: "阎厨村指挥中心出现高温预警，请及时对作物进行…", unread: 0 },
    { id: 3, type: "qa", title: "张慧仪", role: "高级农艺师", avatar: AV.zhang, time: "12-05", body: "种土豆时使用滑石粉，主要是为了稀释杀菌剂原药…", unread: 2 },
    { id: 4, type: "notice", title: "设备离线", time: "12-05", body: "气象设备3285016287211837离线，请及时维修", unread: 0 },
    { id: 5, type: "qa", title: "王海洋", role: "高级农艺师", avatar: AV.wang, time: "12-05", body: "你的问题怎么解决的，找的其他专家吗？", unread: 0 },
    { id: 6, type: "qa", title: "蔡琳", role: "高级农艺师", avatar: AV.cai, time: "12-05", body: "我也是用同样方法治好的，不用着急", unread: 0 },
    { id: 7, type: "alarm", title: "高温告警", time: "12-05", body: "阎厨村指挥中心出现高温预警，请及时对作物进行…", unread: 0 },
    { id: 8, type: "qa", title: "方华雅", role: "高级农艺师", avatar: AV.fang, time: "12-05", body: "好的，有问题可以随时联系我", unread: 0 },
    { id: 9, type: "qa", title: "王海洋", role: "高级农艺师", avatar: AV.wang, time: "12-05", body: "建议返青期及时追施尿素并做好墒情监测。", unread: 0 },
  ];

  const state = {
    category: null, // 'alarm' | 'notice' | 'qa' | null
    filter: "all", // 'all' | 'unread'
    cleared: false,
    focusZone: null, // 'cat' | 'filter' | 'role' | null
    tipAnchor: null,
    toastTimer: null,
    settledTimer: null,
  };

  /* ------------------------------------------------------------------------
     1. Render BEFORE Flat Undifferentiated Screen
     ------------------------------------------------------------------------ */
  function renderBefore() {
    beforeList.innerHTML = MESSAGES.map((m) => {
      const av = m.avatar
        ? `<span class="b-av"><img src="${m.avatar}" alt="" /></span>`
        : `<span class="b-bell">${ICON_BELL_WHITE}</span>`;
      return `
        <div class="b-row">
          ${av}
          <div class="b-meta">
            <div class="b-head">
              <span class="b-name">${m.title}</span>
              <span class="b-time">${m.time}</span>
            </div>
            <div class="b-sub">${m.body}</div>
          </div>
        </div>
      `;
    }).join("");
  }

  /* ------------------------------------------------------------------------
     2. Build Reusable Category Bar, Filter Bar & Row Markup
     ------------------------------------------------------------------------ */
  function catBarHTML(showBadge) {
    const unreadCnt = state.cleared ? 0 : 2;
    const badge = showBadge
      ? `<span class="unread-badge${unreadCnt === 0 ? " is-zero" : ""}">${unreadCnt}</span>`
      : "";
    return `
      <div class="cat-bar">
        <button type="button" class="cat-btn${state.category === "alarm" ? " is-active" : ""}" data-cat="alarm" data-tip="筛选 · 设备告警" style="--cat-ring:#f76152;--cat-glow:rgba(247,97,82,0.45);">
          <span class="cat-halo" style="background:#ffefed;">${ICON_SIREN}</span>
          <span class="cat-lbl">告警</span>
        </button>
        <button type="button" class="cat-btn${state.category === "notice" ? " is-active" : ""}" data-cat="notice" data-tip="筛选 · 系统通知" style="--cat-ring:#ff9c38;--cat-glow:rgba(255,156,56,0.45);">
          <span class="cat-halo" style="background:#fff4e6;">${ICON_BELL_AMBER}</span>
          <span class="cat-lbl">通知</span>
        </button>
        <button type="button" class="cat-btn${state.category === "qa" ? " is-active" : ""}" data-cat="qa" data-tip="筛选 · 专家问答" style="--cat-ring:#2cc496;--cat-glow:rgba(44,196,150,0.45);">
          <span class="cat-halo" style="background:#e7f9f3;">${ICON_CHAT_MINT}${badge}</span>
          <span class="cat-lbl">问答</span>
        </button>
      </div>
    `;
  }

  function filterBarHTML() {
    return `
      <div class="filter-bar">
        <span class="seg-wrap" role="tablist">
          <button type="button" class="seg-btn${state.filter === "all" ? " is-active" : ""}" data-flt="all" data-tip="查看全部消息" role="tab" aria-selected="${state.filter === "all"}">全部</button>
          <button type="button" class="seg-btn${state.filter === "unread" ? " is-active" : ""}" data-flt="unread" data-tip="仅看未读消息" role="tab" aria-selected="${state.filter === "unread"}">未读</button>
        </span>
        <button type="button" class="clear-btn" data-clear="1" data-tip="${state.cleared ? "恢复未读演示" : "标记全部为已读"}">
          ${ICON_BROOM}
          <span>一键已读</span>
        </button>
      </div>
    `;
  }

  function msgRowHTML(m, highlightRole, isSideSample) {
    const unread = !state.cleared && !isSideSample ? m.unread : 0;
    let leftEl = "";
    if (m.type === "alarm") {
      leftEl = `<span class="msg-ic" style="background:#ffefed;">${ICON_SIREN}</span>`;
    } else if (m.type === "notice") {
      leftEl = `<span class="msg-ic" style="background:#fff4e6;">${ICON_BELL_AMBER}</span>`;
    } else {
      leftEl = `<span class="msg-ic"><img class="msg-av-img" src="${m.avatar}" alt="${m.title}" />${
        unread > 0 ? `<span class="unread-badge">${unread}</span>` : ""
      }</span>`;
    }
    const roleTag = m.role ? `<span class="msg-role">${m.role}</span>` : "";
    const lit = highlightRole && m.role ? " is-role-lit" : "";
    return `
      <button type="button" class="msg-row${lit}" data-msg-id="${m.id}" ${isSideSample ? 'data-focus-trigger="role" data-tip="点击高亮手机内专家职称"' : `data-tip="打开 · ${m.title}"`}>
        ${leftEl}
        <span class="msg-meta">
          <span class="msg-head">
            <span class="msg-who">
              <span class="msg-name">${m.title}</span>
              ${roleTag}
            </span>
            <span class="msg-time">${m.time}</span>
          </span>
          <span class="msg-sub">${m.body}</span>
        </span>
      </button>
    `;
  }

  function renderAllSynced() {
    document.getElementById("zoneCat").innerHTML = catBarHTML(true);
    document.getElementById("sideCatCard").innerHTML = catBarHTML(false);
    document.getElementById("zoneFilter").innerHTML = filterBarHTML();
    document.getElementById("sideFilterCard").innerHTML = filterBarHTML();
    document.getElementById("sideRoleCard").innerHTML = msgRowHTML(MESSAGES[2], state.focusZone === "role", true);

    const rows = MESSAGES.filter((m) => {
      if (state.category && m.type !== state.category) return false;
      if (state.filter === "unread" && (state.cleared || m.unread === 0)) return false;
      return true;
    });

    if (rows.length === 0) {
      msgList.innerHTML = `<div class="msg-empty">暂无未读消息</div>`;
    } else {
      msgList.innerHTML = rows.map((m) => msgRowHTML(m, state.focusZone === "role", false)).join("");
    }
    window.requestAnimationFrame(syncLeaders);
  }

  /* ------------------------------------------------------------------------
     3. Dynamic Orthogonal Dashed Mint Leader Lines (Phone -> Right Notes)
     ------------------------------------------------------------------------ */
  function syncLeaders() {
    if (!leaderSvg || window.innerWidth <= 1120) {
      if (leaderSvg) leaderSvg.innerHTML = "";
      return;
    }

    const base = stageInner.getBoundingClientRect();
    const pairs = [
      { id: "cat", from: "zoneCat", to: "cb-cat", fy: 0.56, ty: 0.24, r: 0.68 },
      { id: "filter", from: "zoneFilter", to: "cb-filter", fy: 0.5, ty: 0.28, r: 0.68 },
      { id: "role", from: "zoneList", to: "cb-role", fy: 0.65, ty: 0.28, r: 0.68 },
    ];

    const groups = pairs
      .map(({ id, from, to, fy, ty, r }) => {
        const fEl = document.getElementById(from);
        const tEl = document.getElementById(to);
        if (!fEl || !tEl) return "";

        const fr = fEl.getBoundingClientRect();
        const tr = tEl.getBoundingClientRect();

        const x1 = fr.right - base.left - 3;
        const y1 = fr.top - base.top + fr.height * fy;
        const x2 = tr.left - base.left - 12;
        const y2 = tr.top - base.top + tr.height * ty;
        const midX = x1 + (x2 - x1) * r;

        const cls =
          state.focusZone === null
            ? "leader-group"
            : state.focusZone === id
              ? "leader-group is-active"
              : "leader-group is-dim";

        return `
          <g class="${cls}">
            <path class="leader-path" d="M ${x1.toFixed(1)} ${y1.toFixed(1)} H ${midX.toFixed(1)} V ${y2.toFixed(1)} H ${x2.toFixed(1)}" />
            <circle class="leader-dot" cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="2.5" />
            <circle class="leader-dot" cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="2.5" />
          </g>
        `;
      })
      .join("");

    leaderSvg.setAttribute("viewBox", `0 0 ${base.width.toFixed(1)} ${base.height.toFixed(1)}`);
    leaderSvg.innerHTML = groups;
  }

  function toggleFocus(zone) {
    state.focusZone = state.focusZone === zone ? null : zone;
    afterScreen.classList.toggle("has-focus", state.focusZone !== null);
    document.querySelectorAll(".zone-box").forEach((el) => {
      el.classList.toggle("is-focused", el.dataset.zone === state.focusZone);
    });
    document.querySelectorAll(".callout-block").forEach((blk) => {
      blk.classList.toggle("is-active", blk.dataset.blk === state.focusZone);
    });
    renderAllSynced();
  }

  /* ------------------------------------------------------------------------
     4. Delegated Events
     ------------------------------------------------------------------------ */
  document.addEventListener("click", (e) => {
    const catBtn = e.target.closest("[data-cat]");
    if (catBtn) {
      settleNow();
      const c = catBtn.dataset.cat;
      state.category = state.category === c ? null : c;
      const names = { alarm: "告警", notice: "通知", qa: "问答" };
      renderAllSynced();
      showToast(state.category ? `筛选分类 · ${names[state.category]}` : "已显示全部分类消息");
      return;
    }

    const fltBtn = e.target.closest("[data-flt]");
    if (fltBtn) {
      settleNow();
      state.filter = fltBtn.dataset.flt;
      renderAllSynced();
      return;
    }

    const clrBtn = e.target.closest("[data-clear]");
    if (clrBtn) {
      settleNow();
      state.cleared = !state.cleared;
      renderAllSynced();
      showToast(state.cleared ? "已全部标记为已读" : "已恢复 2 条未读消息演示");
      return;
    }

    const fTrig = e.target.closest("[data-focus-trigger]");
    if (fTrig) {
      settleNow();
      toggleFocus(fTrig.dataset.focusTrigger);
      return;
    }

    const msgBtn = e.target.closest("#msgList .msg-row");
    if (msgBtn) {
      settleNow();
      const id = Number(msgBtn.dataset.msgId);
      const item = MESSAGES.find((x) => x.id === id);
      if (item) {
        if (item.unread > 0 && !state.cleared) {
          state.cleared = true;
          renderAllSynced();
        }
        showToast(`查看消息 · ${item.title}`);
      }
    }
  });

  document.querySelector(".stage").addEventListener("click", (e) => {
    if (e.target === e.currentTarget && state.focusZone) toggleFocus(state.focusZone);
  });

  /* ------------------------------------------------------------------------
     5. Viewport-Anchored Top Tooltip (Always ABOVE element)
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
     6. Entrance Replay (0.3s zero residual delay) & Theme Toggle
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
    const k = e.key.toLowerCase();
    if (k === "r") playEntrance();
    else if (k === "t") {
      settleNow();
      toggleTheme();
    } else if (k === "escape" && state.focusZone) {
      toggleFocus(state.focusZone);
    }
  });

  /* Boot */
  renderBefore();
  renderAllSynced();

  if (window.ResizeObserver) {
    const ro = new ResizeObserver(() => syncLeaders());
    ro.observe(stageInner);
  }
  window.addEventListener("resize", () => {
    syncLeaders();
    hideHoverTip();
  });
  window.addEventListener("load", syncLeaders);

  playEntrance();
})();
