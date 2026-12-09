/* ==========================================================================
   掌上丰收小程序 · 封面总览 (p14 · PART.1)
   Pure Vanilla JS · Reusable Login & Home Builders + Live Interactive Modal
   ========================================================================== */

(function () {
  "use strict";

  const root = document.documentElement;
  const stageLoginEl = document.getElementById("stageLoginScreen");
  const stageHomeEl = document.getElementById("stageHomeScreen");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalScreen = document.getElementById("modalScreen");
  const modalClose = document.getElementById("modalClose");
  const modalTabs = document.querySelectorAll(".modal-tab");
  const hoverTip = document.getElementById("hoverTip");
  const toastEl = document.getElementById("toast");
  const toastText = document.getElementById("toastText");
  const replayBtn = document.getElementById("replayBtn");
  const themeBtn = document.getElementById("themeBtn");

  // Single deduplicated asset lookup pool
  const A = {};
  document.querySelectorAll("#assetPool img").forEach((img) => {
    A[img.dataset.key] = img.getAttribute("src");
  });

  const EXPERTS = [
    {
      name: "王朝阳",
      role: "高级农艺师",
      field: "作物种植",
      bio: "从业经验8年，毕业于河南科技学院(本科)和河南农业大学(研究生)的园艺专…",
      ask: 403,
      reply: 397,
      rate: "99%",
      avatar: A.exp1,
    },
    {
      name: "李明远",
      role: "高级农艺师",
      field: "植保防控",
      bio: "从业经验12年，专注小麦玉米病虫害绿色防控与测土配方精准施肥指导…",
      ask: 528,
      reply: 519,
      rate: "98%",
      avatar: A.exp2,
    },
    {
      name: "王欣兰",
      role: "高级农艺师",
      field: "农资农技",
      bio: "从业经验15年，深耕设施果蔬水肥一体化与高标准农田数字化管护…",
      ask: 612,
      reply: 606,
      rate: "99%",
      avatar: A.exp3,
    },
  ];

  const NEWS = [
    {
      title: "栽培面积3万亩左右，年产值超10亿元！青岛草莓谋划产业升级",
      date: "2024-12-05",
      thumb: A.news1,
    },
    {
      title: "2024北京春季小麦病虫草害防控技术视频培训班开讲",
      date: "2024-11-25",
      thumb: A.news2,
    },
    {
      title: "小麦如何抵御倒春寒？全国政协委员柴守玺呼吁科技研发",
      date: "2024-11-08",
      thumb: A.news3,
    },
  ];

  const STATUS_ICONS_SVG = `
    <span class="ios-right">
      <svg viewBox="0 0 18 12" fill="currentColor">
        <rect x="0.5" y="8" width="2.6" height="3.5" rx="0.6" />
        <rect x="4.8" y="5.8" width="2.6" height="5.7" rx="0.6" />
        <rect x="9.1" y="3.4" width="2.6" height="8.1" rx="0.6" />
        <rect x="13.4" y="1" width="2.6" height="10.5" rx="0.6" />
      </svg>
      <svg viewBox="0 0 16 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">
        <path d="M1.8 4.6 A9 9 0 0 1 14.2 4.6" />
        <path d="M4.4 7.3 A5.4 5.4 0 0 1 11.6 7.3" />
        <circle cx="8" cy="10.2" r="1.2" fill="currentColor" stroke="none" />
      </svg>
      <svg viewBox="0 0 24 12" fill="currentColor">
        <rect x="0.8" y="1.4" width="19.5" height="9.2" rx="2.4" fill="none" stroke="currentColor" stroke-width="1.2" />
        <rect x="2.6" y="3.1" width="15.9" height="5.8" rx="1.2" />
        <rect x="21.2" y="4.2" width="1.8" height="3.6" rx="0.8" opacity="0.6" />
      </svg>
    </span>
  `;

  function buildCapsule(cls) {
    return `
      <span class="wx-cap ${cls}" aria-hidden="true">
        <svg viewBox="0 0 20 12" fill="currentColor">
          <circle cx="4" cy="6" r="1.5" />
          <circle cx="10" cy="6" r="2.2" />
          <circle cx="16" cy="6" r="1.5" />
        </svg>
        <span class="wx-cap-sep"></span>
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6">
          <circle cx="8" cy="8" r="5.5" />
          <circle cx="8" cy="8" r="2.1" fill="currentColor" stroke="none" />
        </svg>
      </span>
    `;
  }

  /* ------------------------------------------------------------------------
     1. Reusable Pure-Code Mini-Program Login Screen
     ------------------------------------------------------------------------ */
  function buildLoginMarkup(interactive) {
    const dis = interactive ? "" : 'tabindex="-1" readonly';
    return `
      <div class="dynamic-island" aria-hidden="true"><span class="di-lens"></span></div>
      <div class="login-view">
        <img class="login-bg" src="${A.wheat}" alt="" />
        <div class="login-scrim" aria-hidden="true"></div>

        <div>
          <div class="ios-bar ios-bar--dark" aria-hidden="true">
            <span>9:27</span>
            ${STATUS_ICONS_SVG}
          </div>
          <div class="login-top-cap">${buildCapsule("wx-cap--light")}</div>
        </div>

        <div class="login-main">
          <!-- Official-style pure SVG 高标准农田 emblem -->
          <svg class="login-crest" viewBox="0 0 100 100" aria-hidden="true">
            <circle cx="50" cy="50" r="46" fill="#ffffff" />
            <circle cx="50" cy="50" r="42" fill="none" stroke="#188c52" stroke-width="4.5" />
            <circle cx="50" cy="50" r="30" fill="#e8f7ee" />
            <!-- Rising warm orange sun -->
            <path d="M 27 52 A 23 23 0 0 1 73 52 Z" fill="#f58a27" />
            <circle cx="50" cy="48" r="11" fill="#ffd24c" />
            <!-- Green 田 character / terraced farmland -->
            <path d="M 22 54 Q 50 44 78 54 A 30 30 0 0 1 22 54 Z" fill="#1e9e5a" />
            <path d="M 32 62 Q 50 54 68 62 M 50 48 V 76" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" fill="none" />
            <text x="50" y="18.5" text-anchor="middle" font-size="8.2" font-weight="800" fill="#136e41" letter-spacing="1" font-family="PingFang SC, Microsoft YaHei, sans-serif">高标准农田</text>
            <text x="50" y="88" text-anchor="middle" font-size="4.6" font-weight="700" fill="#136e41" letter-spacing="0.4" font-family="ui-sans-serif, sans-serif">WELL-FACILITATED FARMLAND</text>
          </svg>

          <div class="login-brand">掌上丰收</div>

          <label class="login-field">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.35">
              <circle cx="8" cy="5.2" r="2.6" />
              <path d="M3 13.5 A5.2 4.4 0 0 1 13 13.5" stroke-linecap="round" />
            </svg>
            <span class="login-field-label">账号</span>
            <input type="text" value="admin" ${dis} aria-label="账号" />
          </label>

          <label class="login-field">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.35">
              <rect x="3" y="7" width="10" height="6.8" rx="1.4" />
              <path d="M5.4 7 V5 A2.6 2.6 0 0 1 10.6 5 V7" />
            </svg>
            <span class="login-field-label">密码</span>
            <input type="password" class="js-pwd-input" value="123456789012" ${dis} aria-label="密码" />
            ${
              interactive
                ? `<button type="button" class="login-eye js-eye-btn" aria-label="切换密码可见">
                     <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.35">
                       <path d="M1.8 8 C3.4 4.8 5.6 3.5 8 3.5 C10.4 3.5 12.6 4.8 14.2 8 C12.6 11.2 10.4 12.5 8 12.5 C5.6 12.5 3.4 11.2 1.8 8 Z"/>
                       <circle cx="8" cy="8" r="1.8"/>
                     </svg>
                   </button>`
                : `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M2 8.2 Q8 12.2 14 8.2" stroke-linecap="round"/></svg>`
            }
          </label>

          <div class="login-opts">
            <span class="login-check">□ 记住密码</span>
            <span>忘记密码</span>
          </div>

          <button type="button" class="login-submit js-do-login" ${interactive ? "" : 'tabindex="-1"'}>立即登录</button>
          <div class="login-reg">没有账号？<strong>立即注册</strong></div>
        </div>

        <div class="login-foot">
          <span>○ 我已阅读并同意<em>《用户协议》</em>和<em>《隐私政策》</em></span>
          <span class="home-ind" aria-hidden="true"></span>
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     2. Reusable Pure-Code Mini-Program Home Screen
     ------------------------------------------------------------------------ */
  function buildHomeMarkup(interactive) {
    const dis = interactive ? "" : 'tabindex="-1"';
    const g8 = [
      {
        name: "墒情监测",
        bg: "#fff3e6",
        svg: `<path d="M14 4 C14 4 7 12 7 17 A7 7 0 0 0 21 17 C21 12 14 4 14 4 Z" fill="#ff9d2e"/><path d="M9.5 18 Q14 15 18.5 18" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round"/>`,
      },
      {
        name: "农事记录",
        bg: "#e6f9f7",
        svg: `<rect x="6" y="5" width="16" height="18" rx="3" fill="#2bc4b6"/><path d="M10 11 H18 M10 15 H18 M10 19 H14.5" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`,
      },
      {
        name: "农资管理",
        bg: "#ecf9ea",
        svg: `<path d="M13 22 C8 19 6 13.5 8 8 C11.5 9.8 13 14 13 22 Z" fill="#46c449"/><path d="M15 22 C20 19 22 13.5 20 8 C16.5 9.8 15 14 15 22 Z" fill="#70d84e"/>`,
      },
      {
        name: "农田巡查",
        bg: "#eaf4ff",
        svg: `<path d="M5 9 L11 6.5 L17 9 L23 6.5 V19.5 L17 22 L11 19.5 L5 22 Z" fill="#3296ff"/><circle cx="14" cy="13" r="2.8" fill="#fff"/>`,
      },
      {
        name: "专家问答",
        bg: "#eef1fc",
        svg: `<path d="M14 5.5 L23 10 L14 14.5 L5 10 Z" fill="#4868c7"/><path d="M8.5 13 V18.5 C10.5 20.5 17.5 20.5 19.5 18.5 V13" fill="#6382dc"/>`,
      },
      {
        name: "生产指导",
        bg: "#fff0ee",
        svg: `<circle cx="14" cy="14" r="9" fill="#ff6654"/><polygon points="14,8.2 16.4,14 14,19.8 11.6,14" fill="#fff"/>`,
      },
      {
        name: "气象监测",
        bg: "#e8f7fe",
        svg: `<circle cx="14" cy="14" r="4.8" fill="#2eb8f5"/><path d="M14 5 V7.5 M14 20.5 V23 M5 14 H7.5 M20.5 14 H23 M7.6 7.6 L9.4 9.4 M18.6 18.6 L20.4 20.4 M20.4 7.6 L18.6 9.4 M9.4 18.6 L7.6 20.4" stroke="#2eb8f5" stroke-width="2" stroke-linecap="round"/>`,
      },
      {
        name: "更多应用",
        bg: "#e8f8f2",
        svg: `<rect x="6" y="6" width="6.8" height="6.8" rx="1.6" fill="#26c48f"/><rect x="15.2" y="6" width="6.8" height="6.8" rx="1.6" fill="#5adbb0"/><rect x="6" y="15.2" width="6.8" height="6.8" rx="1.6" fill="#5adbb0"/><rect x="15.2" y="15.2" width="6.8" height="6.8" rx="1.6" fill="#26c48f"/>`,
      },
    ];

    const expertsHTML = EXPERTS.map(
      (e) => `
        <div class="qa-card">
          <div class="qa-top">
            <div class="qa-info">
              <div class="qa-name-row">
                <span class="qa-name">${e.name}</span>
                <span class="qa-role">${e.role}</span>
              </div>
              <div class="qa-field">擅长领域<strong>${e.field}</strong></div>
              <div class="qa-bio">专家简介 ${e.bio}</div>
            </div>
            <span class="qa-avatar"><img src="${e.avatar}" alt="${e.name}" /></span>
          </div>
          <div class="qa-foot">
            <span class="qa-stats">咨询量 <strong>${e.ask}</strong>回复量 <strong>${e.reply}</strong>回复率 <strong>${e.rate}</strong></span>
            <button type="button" class="qa-ask js-ask" data-exp="${e.name}" ${dis}>问专家</button>
          </div>
        </div>
      `
    ).join("");

    const newsHTML = NEWS.map(
      (n) => `
        <div class="h-news-row">
          <span class="h-news-thumb"><img src="${n.thumb}" alt="" /></span>
          <div>
            <div class="h-news-title">${n.title}</div>
            <div class="h-news-date">${n.date}</div>
          </div>
        </div>
      `
    ).join("");

    return `
      <div class="dynamic-island" aria-hidden="true"><span class="di-lens"></span></div>
      <div class="home-view">
        <div class="home-scroll">
          <div class="home-hero">
            <img class="home-hero-img" src="${A.tractor}" alt="" />
            <div class="ios-bar ios-bar--light" aria-hidden="true">
              <span>9:27</span>
              ${STATUS_ICONS_SVG}
            </div>
            <div class="home-nav">
              <span class="home-brand">掌上丰收</span>
              ${buildCapsule("wx-cap--glass")}
            </div>
            <div class="home-sub-row">
              <span class="home-loc">
                <span>◎ 泗水县</span>
                <span>☀ 22~30℃</span>
              </span>
              <button type="button" class="home-login-chip js-go-login" ${dis}>去登录</button>
            </div>
            <div class="home-search">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
                <circle cx="7" cy="7" r="4.4" />
                <path d="M10.4 10.4 L13.6 13.6" />
              </svg>
              <input type="text" placeholder="请输入，例如专家姓名、作物名称" ${interactive ? "" : 'tabindex="-1" readonly'} aria-label="搜索" />
            </div>
          </div>

          <div class="home-sheet">
            <div class="grid-8">
              ${g8
                .map(
                  (it) => `
                <button type="button" class="g8-btn js-g8" data-name="${it.name}" ${dis}>
                  <span class="g8-halo" style="background:${it.bg};">
                    <svg viewBox="0 0 28 28" aria-hidden="true">${it.svg}</svg>
                  </span>
                  <span class="g8-name">${it.name}</span>
                </button>
              `
                )
                .join("")}
            </div>

            <div>
              <div class="h-sec-head">
                <span class="h-sec-title">专家问答</span>
                <span class="h-sec-more">更多 &gt;</span>
              </div>
              <div class="qa-list">${expertsHTML}</div>
            </div>

            <div>
              <div class="h-sec-head">
                <span class="h-sec-title">农业资讯</span>
                <span class="h-sec-more">更多 &gt;</span>
              </div>
              <div class="h-news-list">${newsHTML}</div>
            </div>
          </div>
        </div>

        <nav class="h-tabbar" aria-label="底部导航">
          <div class="h-tab-row">
            <button type="button" class="h-tab is-active" ${dis}>
              <svg viewBox="0 0 24 24"><path d="M4.5 10.6 L12 4.4 L19.5 10.6 V19 A1 1 0 0 1 18.5 20 H5.5 A1 1 0 0 1 4.5 19 Z" fill="currentColor"/></svg>
              <span>首页</span>
            </button>
            <button type="button" class="h-tab" ${dis}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4.5" y="5.5" width="15" height="13" rx="2"/><path d="M8 10 H16 M8 14 H13"/></svg>
              <span>消息</span>
            </button>
            <button type="button" class="h-tab" ${dis}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="5" y="5" width="5.5" height="5.5" rx="1"/><rect x="13.5" y="5" width="5.5" height="5.5" rx="1"/><rect x="5" y="13.5" width="5.5" height="5.5" rx="1"/><rect x="13.5" y="13.5" width="5.5" height="5.5" rx="1"/></svg>
              <span>应用</span>
            </button>
            <button type="button" class="h-tab" ${dis}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="8.5" r="3.2"/><path d="M5.5 19.5 A6.8 5.5 0 0 1 18.5 19.5"/></svg>
              <span>我的</span>
            </button>
          </div>
          <span class="home-ind home-ind--dark" style="margin:0 auto;" aria-hidden="true"></span>
        </nav>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     3. Render Stage 3D Phones & Live Modal Controller
     ------------------------------------------------------------------------ */
  stageLoginEl.innerHTML = buildLoginMarkup(false);
  stageHomeEl.innerHTML = buildHomeMarkup(false);

  const state = {
    modalMode: "home",
    modalOpen: false,
    tipAnchor: null,
    toastTimer: null,
    settledTimer: null,
  };

  function renderModalScreen(mode) {
    state.modalMode = mode;
    modalScreen.innerHTML = mode === "login" ? buildLoginMarkup(true) : buildHomeMarkup(true);
    modalTabs.forEach((b) => {
      const active = b.dataset.mode === mode;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });

    if (mode === "login") {
      const eye = modalScreen.querySelector(".js-eye-btn");
      const pwd = modalScreen.querySelector(".js-pwd-input");
      if (eye && pwd) {
        eye.addEventListener("click", () => {
          pwd.type = pwd.type === "password" ? "text" : "password";
        });
      }
      const btn = modalScreen.querySelector(".js-do-login");
      if (btn) {
        btn.addEventListener("click", () => {
          showToast("登录成功 · 欢迎使用掌上丰收");
          renderModalScreen("home");
        });
      }
    } else {
      const goLogin = modalScreen.querySelector(".js-go-login");
      if (goLogin) goLogin.addEventListener("click", () => renderModalScreen("login"));
      modalScreen.querySelectorAll(".js-ask").forEach((b) => {
        b.addEventListener("click", () => showToast(`发起咨询 · ${b.dataset.exp}`));
      });
      modalScreen.querySelectorAll(".js-g8").forEach((b) => {
        b.addEventListener("click", () => showToast(`打开功能 · ${b.dataset.name}`));
      });
      modalScreen.querySelectorAll(".h-tab").forEach((tab) => {
        tab.addEventListener("click", () => {
          modalScreen.querySelectorAll(".h-tab").forEach((t) => t.classList.remove("is-active"));
          tab.classList.add("is-active");
        });
      });
    }
  }

  function openModal(mode) {
    settleNow();
    hideHoverTip();
    state.modalOpen = true;
    renderModalScreen(mode);
    modalBackdrop.classList.add("is-open");
    modalBackdrop.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    state.modalOpen = false;
    modalBackdrop.classList.remove("is-open");
    modalBackdrop.setAttribute("aria-hidden", "true");
  }

  document.getElementById("openLoginPhone").addEventListener("click", () => openModal("login"));
  document.getElementById("openHomePhone").addEventListener("click", () => openModal("home"));
  modalClose.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  modalTabs.forEach((b) => b.addEventListener("click", () => renderModalScreen(b.dataset.mode)));

  /* Generic toast triggers on pills & 3D farm badges */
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
     5. Entrance Replay (0.3s zero residual delay) & Theme Toggle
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
    const isDark = root.getAttribute("data-surface") === "dark";
    if (isDark) {
      root.removeAttribute("data-surface");
      themeBtn.setAttribute("aria-pressed", "false");
      showToast("浅色画布");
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
    if (e.target && e.target.tagName === "INPUT") return;
    const k = e.key.toLowerCase();
    if (k === "r") playEntrance();
    else if (k === "t") {
      settleNow();
      toggleTheme();
    } else if (k === "escape" && state.modalOpen) {
      closeModal();
    }
  });

  playEntrance();
})();
