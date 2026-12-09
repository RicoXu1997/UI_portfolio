/* ==========================================================================
   汇智农小程序 · 首页决策 (p09)
   Pure Vanilla JS · Precision Bracket Sync · Top Hover Tooltip · 0.3s Motion
   ========================================================================== */

(function () {
  "use strict";

  const root = document.documentElement;
  const phonesStage = document.getElementById("phonesStage");
  const cycleWrap = document.getElementById("cycleWrap");
  const attentionBar = document.getElementById("attentionBar");
  const hoverTip = document.getElementById("hoverTip");
  const toastEl = document.getElementById("toast");
  const toastText = document.getElementById("toastText");
  const replayBtn = document.getElementById("replayBtn");
  const themeBtn = document.getElementById("themeBtn");

  /* ------------------------------------------------------------------------
     1. Carousel Slides (Phone 1 · 引导区)
     ------------------------------------------------------------------------ */
  const imgPrevEl = document.getElementById("slidePrevImg");
  const imgMainEl = document.getElementById("slideMainImg");
  const imgNextEl = document.getElementById("slideNextImg");

  const SLIDES = [
    { src: imgMainEl.getAttribute("src"), alt: "博兴县高标准绿色农田航拍", label: "高标准智慧农田" },
    { src: imgNextEl.getAttribute("src"), alt: "现代玻璃温室草莓立体栽培", label: "智慧温室大棚" },
    { src: imgPrevEl.getAttribute("src"), alt: "生态果园蓝莓采摘基地", label: "生态林果基地" },
  ];

  /* ------------------------------------------------------------------------
     2. Course Tab Data (Phone 2 · 农技课堂)
     ------------------------------------------------------------------------ */
  const COURSE_DATA = {
    prod: [
      {
        tone: "mint",
        title: "2024年玉米穗期病虫害防控技术意见",
        desc: "8月19日，市委农办主任、市农业农村局党组书记、局…",
      },
      {
        tone: "blue",
        title: "秋粮关键期水肥一体化精准管理指南",
        desc: "结合近期高温多雨气象特点，分地块落实追肥排涝…",
      },
      {
        tone: "amber",
        title: "冬小麦播前整地与良种包衣技术要点",
        desc: "深耕旋耕相结合，提升土壤保墒能力与出苗整齐度…",
      },
    ],
    talent: [
      {
        tone: "mint",
        title: "高素质农民数字化经营专题培训班开班",
        desc: "围绕智慧农机调度、电商直播带货开展实操教学…",
      },
      {
        tone: "blue",
        title: "乡村产业振兴带头人培育“头雁”计划",
        desc: "组织合作社理事长赴省级示范基地观摩交流学习…",
      },
      {
        tone: "amber",
        title: "植保无人机安全飞防持证考核通知",
        desc: "面向全县农机服务组织开放秋季集中实训报名…",
      },
    ],
    tech: [
      {
        tone: "mint",
        title: "设施蔬菜绿色防控与熊蜂授粉应用",
        desc: "减少化学农药用量30%以上，显著提升坐果品质…",
      },
      {
        tone: "blue",
        title: "物联网土壤墒情传感器布设规范",
        desc: "按耕作层深度分级监测，实现自动预警与滴灌联动…",
      },
      {
        tone: "amber",
        title: "果园水肥药减量增效综合配套方案",
        desc: "推荐有机肥替代化肥比例及花果期精准管理节点…",
      },
    ],
  };

  /* ------------------------------------------------------------------------
     3. Interactive Highlight Mapping (Left diagram / copy / brackets <-> zones)
     ------------------------------------------------------------------------ */
  const state = {
    activeKey: null,
    slideIdx: 0,
    courseTab: "prod",
    activeTabIdx: 0,
    toastTimer: null,
    settledTimer: null,
    tipAnchor: null,
  };

  const GROUP_ZONES = {
    guide: ["guide"],
    apps: ["apps"],
    banner: ["banner"],
    quick: ["quick"],
    content: ["content"],
    "box-func": ["apps", "banner", "quick"],
    "box-user": ["guide", "content"],
    "pt-guide": ["guide", "banner", "content"],
    "pt-quick": ["apps", "quick"],
  };

  function applyHighlight(key, toggle) {
    const next = toggle && state.activeKey === key ? null : key;
    state.activeKey = next;

    const zones = next ? GROUP_ZONES[next] || [] : [];
    const hasAny = zones.length > 0;
    phonesStage.classList.toggle("has-highlight", hasAny);

    document.querySelectorAll("[data-zone]").forEach((el) => {
      el.classList.toggle("is-zone-active", zones.includes(el.dataset.zone));
    });

    document.querySelectorAll(".bracket-item").forEach((btn) => {
      const z = btn.dataset.bracket;
      const active = hasAny && zones.includes(z);
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(next === z));
    });

    document.querySelectorAll(".cycle-box").forEach((btn) => {
      const active = next === btn.dataset.group;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    document.querySelectorAll(".copy-point").forEach((btn) => {
      const active = next === btn.dataset.group;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    cycleWrap.classList.toggle("is-focus-func", next === "box-func" || next === "pt-quick");
    cycleWrap.classList.toggle("is-focus-user", next === "box-user" || next === "pt-guide");
    attentionBar.classList.toggle(
      "is-active",
      next === "box-user" || next === "pt-guide" || next === "content"
    );
  }

  /* ------------------------------------------------------------------------
     4. Precision Bracket Alignment (measures real rendered phone modules)
     ------------------------------------------------------------------------ */
  function syncBrackets() {
    const pairs = [
      { lane: "lane1", phone: "phone1", items: [
        { key: "guide", target: "zone-guide", topMode: "phone" },
        { key: "apps", target: "zone-apps" },
        { key: "banner", target: "zone-banner" },
        { key: "quick", target: "zone-quick" },
      ]},
      { lane: "lane2", phone: "phone2", items: [
        { key: "content", target: "zone-content", topMode: "phone" },
      ]},
    ];

    pairs.forEach(({ lane, phone, items }) => {
      const laneEl = document.getElementById(lane);
      const phoneEl = document.getElementById(phone);
      if (!laneEl || !phoneEl) return;

      const laneRect = laneEl.getBoundingClientRect();
      const phoneRect = phoneEl.getBoundingClientRect();

      items.forEach(({ key, target, topMode }) => {
        const bBtn = laneEl.querySelector(`[data-bracket="${key}"]`);
        const tEl = document.getElementById(target);
        if (!bBtn || !tEl) return;

        const r = tEl.getBoundingClientRect();
        const top = (topMode === "phone" ? phoneRect.top + 8 : r.top) - laneRect.top;
        const bottom = r.bottom - laneRect.top;
        const h = Math.max(24, bottom - top);

        bBtn.style.top = `${top.toFixed(1)}px`;
        bBtn.style.height = `${h.toFixed(1)}px`;
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Phone 1 Interactive Peek Carousel (0.3s fade)
     ------------------------------------------------------------------------ */
  const imgPrev = document.getElementById("slidePrevImg");
  const imgMain = document.getElementById("slideMainImg");
  const imgNext = document.getElementById("slideNextImg");
  const dotsWrap = document.getElementById("carouselDots");

  function renderCarousel(step, announce) {
    const n = SLIDES.length;
    state.slideIdx = (state.slideIdx + step + n) % n;
    const prev = SLIDES[(state.slideIdx - 1 + n) % n];
    const curr = SLIDES[state.slideIdx];
    const next = SLIDES[(state.slideIdx + 1) % n];

    imgMain.style.opacity = "0.55";
    window.requestAnimationFrame(() => {
      imgPrev.src = prev.src;
      imgMain.src = curr.src;
      imgMain.alt = curr.alt;
      imgNext.src = next.src;
      imgMain.style.opacity = "1";
    });

    dotsWrap.querySelectorAll(".carousel-dot").forEach((d, i) => {
      d.classList.toggle("is-active", i === state.slideIdx);
    });

    if (announce) showToast(`轮播图 · ${curr.label}`);
  }

  document.getElementById("slidePrevBtn").addEventListener("click", () => {
    settleNow();
    renderCarousel(-1, true);
  });
  document.getElementById("slideNextBtn").addEventListener("click", () => {
    settleNow();
    renderCarousel(1, true);
  });
  document.getElementById("slideMainBtn").addEventListener("click", () => {
    settleNow();
    renderCarousel(1, true);
  });

  /* ------------------------------------------------------------------------
     6. Phone 2 Interactive Course Tabs (0.3s swap)
     ------------------------------------------------------------------------ */
  const courseList = document.getElementById("courseList");
  const courseTabs = document.querySelectorAll(".course-tab");

  function renderCourses(tabKey, animate) {
    state.courseTab = tabKey;
    const rows = COURSE_DATA[tabKey] || COURSE_DATA.prod;

    courseTabs.forEach((btn) => {
      const active = btn.dataset.tab === tabKey;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    const paint = () => {
      courseList.innerHTML = rows
        .map(
          (item) => `
            <button
              type="button"
              class="course-item course-item--${item.tone}"
              data-tip="${item.title}"
              data-toast="查看文章 · ${item.title.slice(0, 12)}…"
            >
              <span class="course-item-title">${item.title}</span>
              <span class="course-item-desc">${item.desc}</span>
            </button>
          `
        )
        .join("");
      syncBrackets();
    };

    if (animate) {
      courseList.classList.add("is-swapping");
      window.setTimeout(() => {
        paint();
        window.requestAnimationFrame(() => courseList.classList.remove("is-swapping"));
      }, 120);
    } else {
      paint();
    }
  }

  courseTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      settleNow();
      if (btn.dataset.tab === state.courseTab) return;
      renderCourses(btn.dataset.tab, true);
    });
  });

  /* ------------------------------------------------------------------------
     7. Synced Bottom TabBar Demo Feedback
     ------------------------------------------------------------------------ */
  const TAB_NAMES = ["首页", "应用", "消息", "我的"];
  function setActiveTab(idx, announce) {
    state.activeTabIdx = idx;
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      const active = Number(btn.dataset.tabIdx) === idx;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-current", active ? "page" : "false");
    });
    if (announce) showToast(`当前栏目 · ${TAB_NAMES[idx]}`);
  }

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      settleNow();
      setActiveTab(Number(btn.dataset.tabIdx), true);
    });
  });

  /* ------------------------------------------------------------------------
     8. Single Viewport-Anchored Tooltip (ALWAYS ABOVE icon, edge-clamped)
     ------------------------------------------------------------------------ */
  function showHoverTip(el) {
    const text = el.getAttribute("data-tip");
    if (!text) return;
    state.tipAnchor = el;
    hoverTip.textContent = text;

    // Measure after text update
    const tipRect = hoverTip.getBoundingClientRect();
    const rect = el.getBoundingClientRect();
    const pad = 8;

    let x = rect.left + rect.width / 2 - tipRect.width / 2;
    let y = rect.top - tipRect.height - 8;

    // If element sits right at top of viewport (e.g. top-right utility buttons), place to its left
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

  /* Generic delegated toast for interactive mini-program widgets */
  document.addEventListener("click", (e) => {
    const el = e.target.closest && e.target.closest("[data-toast]");
    if (!el) return;
    settleNow();
    showToast(el.getAttribute("data-toast"));
  });

  /* ------------------------------------------------------------------------
     9. Bind Diagram, Copy Points & Brackets
     ------------------------------------------------------------------------ */
  document.querySelectorAll(".bracket-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      settleNow();
      applyHighlight(btn.dataset.bracket, true);
    });
  });

  document.querySelectorAll(".cycle-box, .copy-point").forEach((btn) => {
    btn.addEventListener("click", () => {
      settleNow();
      applyHighlight(btn.dataset.group, true);
    });
  });

  // Click neutral dark background to clear highlight
  document.querySelector(".panel-right").addEventListener("click", (e) => {
    if (e.target === e.currentTarget && state.activeKey) {
      applyHighlight(null, false);
    }
  });

  /* ------------------------------------------------------------------------
     10. Entrance Replay (strictly 0.3s, settles at 310ms) & Theme Toggle
     ------------------------------------------------------------------------ */
  function settleNow() {
    if (state.settledTimer) {
      window.clearTimeout(state.settledTimer);
      state.settledTimer = null;
    }
    root.classList.add("is-ready", "is-settled");
    syncBrackets();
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
      showToast("浅色说明区");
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
    toggleSurfaceTheme();
  });

  document.addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key.toLowerCase();
    if (k === "r") playEntrance();
    else if (k === "t") {
      settleNow();
      toggleSurfaceTheme();
    } else if (k === "escape" && state.activeKey) {
      applyHighlight(null, false);
    }
  });

  /* ------------------------------------------------------------------------
     11. Boot & Resize Sync
     ------------------------------------------------------------------------ */
  renderCourses("prod", false);
  setActiveTab(0, false);

  if (window.ResizeObserver) {
    const ro = new ResizeObserver(() => syncBrackets());
    ro.observe(phonesStage);
  }
  window.addEventListener("resize", () => {
    syncBrackets();
    hideHoverTip();
  });
  window.addEventListener("load", syncBrackets);

  playEntrance();
  window.requestAnimationFrame(syncBrackets);
})();
