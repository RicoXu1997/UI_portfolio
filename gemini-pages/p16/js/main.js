/* ==========================================================================
   掌上丰收小程序 · 优化交互体验 / 病虫害图谱 (p16)
   Pure Vanilla JS · 12 Interactive Pests & Diseases · Live Cross-Phone Detail
   ========================================================================== */

(function () {
  "use strict";

  const root = document.documentElement;
  const cropStrip = document.getElementById("cropStrip");
  const pestGrid = document.getElementById("pestGrid");
  const disGrid = document.getElementById("disGrid");
  const p1Catalog = document.getElementById("p1Catalog");
  const p2Scroll = document.getElementById("p2Scroll");
  const p2Title = document.getElementById("p2Title");
  const p2HeroImg = document.getElementById("p2HeroImg");
  const p2Intro = document.getElementById("p2Intro");
  const p2Harm = document.getElementById("p2Harm");
  const p2Rule = document.getElementById("p2Rule");
  const p2Ctrl = document.getElementById("p2Ctrl");
  const hoverTip = document.getElementById("hoverTip");
  const toastEl = document.getElementById("toast");
  const toastText = document.getElementById("toastText");
  const replayBtn = document.getElementById("replayBtn");
  const themeBtn = document.getElementById("themeBtn");

  // Single deduplicated HD image pool
  const A = {};
  document.querySelectorAll("#assetPool img").forEach((img) => {
    A[img.dataset.key] = img.getAttribute("src");
  });

  const CROPS = [
    { key: "wheat", name: "小麦", img: A.crop_wheat },
    { key: "corn", name: "玉米", img: A.crop_corn },
    { key: "cotton", name: "棉花", img: A.crop_cotton },
    { key: "soy", name: "大豆", img: A.crop_soy },
    { key: "grape", name: "葡萄", img: A.crop_grape },
    { key: "celery", name: "芹菜", img: A.crop_celery },
  ];

  const ENTRIES = {
    aphid: {
      cat: "pest",
      name: "蚜虫",
      thumb: A.pest_aphid,
      hero: A.hero_aphid,
      intro: "小麦蚜虫俗称油虫、腻虫、蜜虫，是小麦的主要害虫之一，可对小麦进行刺吸危害，影响小麦光合作用及营养吸收、传导。小麦抽穗后集中在穗部危害，形成秕粒，使千粒重降低造成减产。",
      harm: "以成虫和若虫刺吸麦株茎、叶和嫩穗的汁液。麦苗被害后，叶片枯黄，生长停滞，分蘖减少；后期麦株受害后，叶片发黄，麦粒不饱满，严重时麦穗枯白，不能结实，甚至整株枯死。",
      rule: "多发于春季，小麦拔节期、孕穗期、扬花期、灌浆期。",
      ctrl: "1.农业防治<br>(1)合理布局作物，冬、春麦混种区尽量使其单一化，秋季作物尽可能为玉米和谷子等。<br>(2)选择一些抗虫耐病的小麦品种，造成不良的食物条件。<br>(3)冬麦适当晚播，实行冬灌，早春耙磨镇压。",
    },
    borer: {
      cat: "pest",
      name: "螟虫",
      thumb: A.pest_borer,
      hero: A.pest_borer,
      intro: "螟虫以幼虫蛀食禾本科作物茎秆为主，隐蔽性强，破坏输导组织，导致水分和养分输送受阻。",
      harm: "苗期危害易形成枯心苗，拔节至抽穗期蛀茎造成枯孕穗或白穗，风雨天气极易引发倒伏减产。",
      rule: "越冬幼虫春季化蛹羽化，5—6月为卵孵化及蛀茎盛期。",
      ctrl: "1.农业防治<br>(1)收获后及时深耕灭茬，压低越冬虫源基数。<br>(2)合理轮作倒茬，田间安装杀虫灯或性诱剂诱杀成虫。",
    },
    hopper: {
      cat: "pest",
      name: "叶蝉",
      thumb: A.pest_hopper,
      hero: A.pest_hopper,
      intro: "叶蝉体型细小善跳跃，是麦田重要的刺吸性害虫，同时也是传播小麦丛矮病等病毒病的主要介体。",
      harm: "群集于叶背吸食汁液，叶片出现黄白色失绿斑点，严重时整叶发黄焦枯，植株矮化。",
      rule: "春末夏初及秋苗期迁移迁入频繁，温暖干旱年份发生较重。",
      ctrl: "1.农业防治<br>(1)清除田边地头杂草，减少虫源栖息场所。<br>(2)秋播适期晚播，避开迁飞高峰期。",
    },
    midge: {
      cat: "pest",
      name: "吸浆虫",
      thumb: A.pest_midge,
      hero: A.pest_midge,
      intro: "小麦吸浆虫是一种毁灭性穗期害虫，幼虫潜伏于颖壳内吸食正在灌浆的麦粒汁液。",
      harm: "受害麦穗外表不易察觉，但剥开颖壳可见秕粒或空壳，重发田块可导致大幅减产。",
      rule: "4月下旬至5月上旬小麦抽穗扬花期为成虫羽化产卵关键期。",
      ctrl: "1.农业防治<br>(1)选用穗形紧密、颖壳闭合好的抗虫品种。<br>(2)结合蛹期土壤处理与成虫期统一飞防。",
    },
    mite: {
      cat: "pest",
      name: "麦蜘蛛",
      thumb: A.pest_mite,
      hero: A.pest_mite,
      intro: "麦蜘蛛又称红蜘蛛，个体微小呈红褐色，喜在晴暖干燥环境下于麦叶表面活动取食。",
      harm: "刺吸叶片叶绿素，初期出现白点，随后叶片变黄发红、卷曲干枯，植株生长迟缓。",
      rule: "早春返青至拔节期发生最重，连旱少雨天气易暴发。",
      ctrl: "1.农业防治<br>(1)早春及时中耕除草并结合浇返青水压低虫口。<br>(2)达到防治指标时选用专用杀螨剂均匀喷雾。",
    },
    wireworm: {
      cat: "pest",
      name: "金针虫",
      thumb: A.pest_wireworm,
      hero: A.pest_wireworm,
      intro: "金针虫是叩头虫的幼虫，体呈细长圆筒形、金黄色，属于主要地下害虫之一。",
      harm: "啃食播下的种子、幼芽及麦苗地下茎基部，被害处呈乱麻状，导致田间缺苗断垄。",
      rule: "春秋两季地温 10—20℃ 时在浅土层活动危害最盛。",
      ctrl: "1.农业防治<br>(1)播前精耕细作并配合药剂拌种包衣。<br>(2)适时浇灌水，促使幼虫下潜减轻苗期受害。",
    },
    rust: {
      cat: "dis",
      name: "条锈病",
      thumb: A.dis_rust,
      hero: A.dis_rust,
      intro: "小麦条锈病由条形柄锈菌引起，是一种典型的气传流行性真菌病害，传播速度快、危害范围广。",
      harm: "叶片表面产生鲜黄色夏孢子堆，沿叶脉排列成虚线状长条，后期表皮破裂散出铁锈色粉状物。",
      rule: "春季多雨、气温 9—16℃ 且晨露重时极易迅速蔓延。",
      ctrl: "1.综合防治<br>(1)种植抗锈良种，定期田间巡查，发现一点打一片。<br>(2)流行年份及时开展统防统治。",
    },
    scab: {
      cat: "dis",
      name: "赤霉病",
      thumb: A.dis_scab,
      hero: A.dis_scab,
      intro: "小麦赤霉病又称烂麦头，属于典型的气候型病害，不仅造成减产，还会产生真菌毒素影响粮食品质。",
      harm: "抽穗扬花期侵染颖壳，初呈水渍状淡褐色，潮湿时穗轴与颖片边缘长出粉红色霉层。",
      rule: "扬花期遇连续 3 天以上阴雨或高湿大雾极易暴发流行。",
      ctrl: "1.综合防治<br>(1)坚持“见花打药、主动预防”策略，抢晴喷施对路药剂。<br>(2)清沟理墒降低田间湿度。",
    },
    mildew: {
      cat: "dis",
      name: "白粉病",
      thumb: A.dis_mildew,
      hero: A.dis_mildew,
      intro: "小麦白粉病是常见叶部真菌病害，在氮肥偏多、群体密闭的麦田尤为高发。",
      harm: "叶片正反面出现白色絮状霉斑，后期变为灰白色并散生黑色小点，光合面积显著下降。",
      rule: "返青拔节至灌浆期温湿度适宜时自下而上扩展蔓延。",
      ctrl: "1.综合防治<br>(1)合理密植，控氮增磷钾，改善田间通风透光。<br>(2)发病初期及时喷雾控制向上部功能叶扩散。",
    },
    sheath: {
      cat: "dis",
      name: "纹枯病",
      thumb: A.dis_sheath,
      hero: A.dis_sheath,
      intro: "小麦纹枯病由土传丝核菌引起，主要侵害近地表叶鞘和茎秆基部。",
      harm: "叶鞘上出现中间灰白、边缘褐色的云纹状梭形病斑，严重时烂茎导致后期枯白穗与倒伏。",
      rule: "早春返青至拔节期田间高湿、偏施氮肥地块发病较重。",
      ctrl: "1.综合防治<br>(1)播前药剂拌种，返青期对准茎基部喷雾。<br>(2)避免过量播种与大水漫灌。",
    },
    root: {
      cat: "dis",
      name: "根腐病",
      thumb: A.dis_root,
      hero: A.dis_root,
      intro: "小麦根腐病可危害根系、茎基、叶片及穗部，连作地块与低洼积水田发生普遍。",
      harm: "次生根与茎基变褐腐烂，麦苗发黄矮弱，后期易出现早衰青枯与黑胚粒。",
      rule: "苗期及灌浆期遇高温高湿或干旱胁迫均易加重发生。",
      ctrl: "1.综合防治<br>(1)与豆科、油料作物轮作，增施腐熟有机肥。<br>(2)播种期选用复配杀菌剂种子包衣。",
    },
    blight: {
      cat: "dis",
      name: "叶枯病",
      thumb: A.dis_blight,
      hero: A.dis_blight,
      intro: "小麦叶枯病是由多种真菌复合侵染引起的叶部病害，常在抽穗后加速下部叶片枯死。",
      harm: "叶片出现不规则黄褐色斑块并带有细小黑点，连片后整叶干枯下垂，千粒重下降。",
      rule: "孕穗至灌浆期多雨高湿、田间脱肥早衰时迅速扩展。",
      ctrl: "1.综合防治<br>(1)深翻掩埋病残体，减少初侵染源。<br>(2)结合“一喷三防”兼治并叶面补肥防早衰。",
    },
  };

  const PEST_KEYS = ["aphid", "borer", "hopper", "midge", "mite", "wireworm"];
  const DIS_KEYS = ["rust", "scab", "mildew", "sheath", "root", "blight"];

  const state = {
    crop: "wheat",
    side: "pest",
    entry: "aphid",
    activeStep: null,
    tipAnchor: null,
    toastTimer: null,
    settledTimer: null,
  };

  /* ------------------------------------------------------------------------
     1. Render Phone 1 Directory & Phone 2 Detail Sheet
     ------------------------------------------------------------------------ */
  function renderCrops() {
    cropStrip.innerHTML = CROPS.map(
      (c) => `
        <button
          type="button"
          class="crop-tab${state.crop === c.key ? " is-active" : ""}"
          data-crop="${c.key}"
          data-tip="切换作物 · ${c.name}"
          aria-pressed="${state.crop === c.key}"
        >
          <span class="crop-thumb"><img src="${c.img}" alt="${c.name}" /></span>
          <span class="crop-name">${c.name}</span>
        </button>
      `
    ).join("");
  }

  function renderGrids() {
    const buildTile = (k) => {
      const it = ENTRIES[k];
      const active = state.entry === k;
      return `
        <button
          type="button"
          class="atlas-tile${active ? " is-active" : ""}"
          data-entry="${k}"
          data-tip="查看 · ${it.name}详情"
          aria-pressed="${active}"
        >
          <img src="${it.thumb}" alt="${it.name}" />
          <span class="atlas-tile-name">${it.name}</span>
        </button>
      `;
    };
    pestGrid.innerHTML = PEST_KEYS.map(buildTile).join("");
    disGrid.innerHTML = DIS_KEYS.map(buildTile).join("");
  }

  function renderDetail(key, animate) {
    state.entry = key;
    const it = ENTRIES[key] || ENTRIES.aphid;

    document.querySelectorAll(".atlas-tile").forEach((b) => {
      const active = b.dataset.entry === key;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });

    const paint = () => {
      p2Title.textContent = it.name;
      p2HeroImg.src = it.hero;
      p2HeroImg.alt = `${it.name}高清微距实景`;
      p2Intro.textContent = it.intro;
      p2Harm.textContent = it.harm;
      p2Rule.textContent = it.rule;
      p2Ctrl.innerHTML = it.ctrl;
      p2Scroll.scrollTop = 0;
    };

    if (animate) {
      p2Scroll.classList.add("is-swapping");
      window.setTimeout(() => {
        paint();
        window.requestAnimationFrame(() => p2Scroll.classList.remove("is-swapping"));
      }, 110);
    } else {
      paint();
    }
  }

  /* ------------------------------------------------------------------------
     2. Bind Events
     ------------------------------------------------------------------------ */
  cropStrip.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-crop]");
    if (!btn) return;
    settleNow();
    state.crop = btn.dataset.crop;
    const found = CROPS.find((c) => c.key === state.crop);
    renderCrops();
    showToast(`当前作物图谱 · ${found ? found.name : ""}`);
  });

  p1Catalog.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-entry]");
    if (!btn) return;
    settleNow();
    const k = btn.dataset.entry;
    if (k !== state.entry) {
      renderDetail(k, true);
      const cat = ENTRIES[k].cat;
      setSideTab(cat, false);
    }
  });

  function setSideTab(cat, scroll) {
    state.side = cat;
    document.querySelectorAll(".side-tab").forEach((b) => {
      const active = b.dataset.side === cat;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    if (scroll) {
      const target = document.getElementById(cat === "pest" ? "grpPest" : "grpDis");
      if (target) p1Catalog.scrollTo({ top: target.offsetTop - 6, behavior: "smooth" });
    }
  }

  document.querySelectorAll(".side-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      settleNow();
      setSideTab(btn.dataset.side, true);
    });
  });

  /* BEFORE wireframe <-> STEP 01/02/03 sync */
  function setActiveStep(idx) {
    state.activeStep = state.activeStep === idx ? null : idx;
    document.querySelectorAll("[data-step]").forEach((el) => {
      const active = Number(el.dataset.step) === state.activeStep;
      el.classList.toggle("is-active", active);
      if (el.hasAttribute("aria-pressed")) el.setAttribute("aria-pressed", String(active));
    });
  }

  document.querySelectorAll("[data-step]").forEach((el) => {
    el.addEventListener("click", () => {
      settleNow();
      setActiveStep(Number(el.dataset.step));
    });
  });

  /* ------------------------------------------------------------------------
     3. Viewport-Anchored Top Tooltip (Always ABOVE element)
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
    } else if (k === "escape" && state.activeStep !== null) {
      setActiveStep(state.activeStep);
    }
  });

  /* Boot */
  renderCrops();
  renderGrids();
  renderDetail("aphid", false);
  playEntrance();
})();
