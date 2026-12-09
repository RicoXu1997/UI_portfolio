/* ==========================================================================
   汇智农小程序 · 图标规范 (p08)
   Pure Vanilla JS · 6 Featured Icons + 50 Line Icons + Live Blueprint Controls
   ========================================================================== */

(function () {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";

  /* ------------------------------------------------------------------------
     1. 6 金刚区图标 (Infinite-resolution SVG matching kk6.png)
     ------------------------------------------------------------------------ */
  const KK_ICONS = [
    {
      id: "kk-search",
      label: "溯源查询",
      halo: "radial-gradient(circle at 50% 45%, #fff8f5 0%, #fff1eb 100%)",
      haloDark: "rgba(255, 118, 54, 0.14)",
      glow: "rgba(255, 106, 48, 0.28)",
      ring: "rgba(255, 122, 56, 0.24)",
      ringFocus: "#ff7a38",
      svg: `
        <svg viewBox="0 0 48 48" xmlns="${SVG_NS}" aria-hidden="true">
          <defs>
            <linearGradient id="g-kk-search" x1="8%" y1="92%" x2="92%" y2="8%">
              <stop offset="0%" stop-color="#ff4c3b"/>
              <stop offset="55%" stop-color="#ff7426"/>
              <stop offset="100%" stop-color="#ff9e22"/>
            </linearGradient>
          </defs>
          <rect x="4" y="4" width="40" height="40" rx="8.5" fill="url(#g-kk-search)"/>
          <circle cx="21.5" cy="21.5" r="8.8" fill="none" stroke="#ffffff" stroke-width="4.2"/>
          <path d="M28.2 28.2 L36.8 36.8" stroke="#ffffff" stroke-width="4.4" stroke-linecap="round"/>
        </svg>
      `,
    },
    {
      id: "kk-archive",
      label: "农事档案",
      halo: "radial-gradient(circle at 50% 45%, #f2fdf8 0%, #e7faf1 100%)",
      haloDark: "rgba(61, 202, 167, 0.14)",
      glow: "rgba(56, 198, 154, 0.26)",
      ring: "rgba(61, 202, 167, 0.26)",
      ringFocus: "#3dcaa7",
      svg: `
        <svg viewBox="0 0 48 48" xmlns="${SVG_NS}" aria-hidden="true">
          <defs>
            <linearGradient id="g-kk-archive" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#2fb89a"/>
              <stop offset="100%" stop-color="#6edd9b"/>
            </linearGradient>
          </defs>
          <rect x="4" y="4" width="11.2" height="40" rx="2.6" fill="url(#g-kk-archive)"/>
          <rect x="8.1" y="10.5" width="3" height="17" rx="1.5" fill="#ffffff"/>
          <circle cx="9.6" cy="36.2" r="2.2" fill="#ffffff"/>

          <rect x="18.4" y="4" width="11.2" height="40" rx="2.6" fill="url(#g-kk-archive)"/>
          <rect x="22.5" y="10.5" width="3" height="17" rx="1.5" fill="#ffffff"/>
          <circle cx="24" cy="36.2" r="2.2" fill="#ffffff"/>

          <rect x="32.8" y="4" width="11.2" height="40" rx="2.6" fill="url(#g-kk-archive)"/>
          <rect x="36.9" y="10.5" width="3" height="17" rx="1.5" fill="#ffffff"/>
          <circle cx="38.4" cy="36.2" r="2.2" fill="#ffffff"/>
        </svg>
      `,
    },
    {
      id: "kk-megaphone",
      label: "公告通知",
      halo: "radial-gradient(circle at 50% 45%, #fff8f5 0%, #fff1eb 100%)",
      haloDark: "rgba(255, 114, 46, 0.14)",
      glow: "rgba(255, 104, 42, 0.28)",
      ring: "rgba(255, 120, 52, 0.24)",
      ringFocus: "#ff7834",
      svg: `
        <svg viewBox="0 0 48 48" xmlns="${SVG_NS}" aria-hidden="true">
          <defs>
            <linearGradient id="g-kk-mega" x1="5%" y1="88%" x2="95%" y2="12%">
              <stop offset="0%" stop-color="#ff4c3b"/>
              <stop offset="58%" stop-color="#ff7424"/>
              <stop offset="100%" stop-color="#ff9922"/>
            </linearGradient>
          </defs>
          <rect x="4" y="16.5" width="5.8" height="12.6" rx="2.8" fill="url(#g-kk-mega)"/>
          <path d="M12.5 16.2 C22.5 15.2 31.2 11.4 36.8 6.4 C38.8 4.6 41.8 5.6 42.6 8.2 C44.6 15.2 44.6 29.8 42.6 36.8 C41.8 39.4 38.8 40.4 36.8 38.6 C31.2 33.6 22.5 29.8 12.5 28.8 Z" fill="url(#g-kk-mega)"/>
          <path d="M12.2 31.8 L19.6 32.8 L22.8 40.6 C23.4 42.1 22.3 43.6 20.7 43.6 L16.8 43.6 C15.7 43.6 14.8 42.9 14.4 41.9 Z" fill="url(#g-kk-mega)"/>
        </svg>
      `,
    },
    {
      id: "kk-qrcode",
      label: "扫码核验",
      halo: "radial-gradient(circle at 50% 45%, #f2f8ff 0%, #e9f3ff 100%)",
      haloDark: "rgba(26, 140, 254, 0.14)",
      glow: "rgba(26, 140, 254, 0.26)",
      ring: "rgba(26, 140, 254, 0.24)",
      ringFocus: "#1a8cfe",
      svg: `
        <svg viewBox="0 0 48 48" xmlns="${SVG_NS}" aria-hidden="true">
          <defs>
            <linearGradient id="g-kk-qr" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#197aff"/>
              <stop offset="100%" stop-color="#22c0d6"/>
            </linearGradient>
          </defs>
          <!-- Top-left hollow block -->
          <path fill-rule="evenodd" d="M7.5 6 H19.5 A1.5 1.5 0 0 1 21 7.5 V19.5 A1.5 1.5 0 0 1 19.5 21 H7.5 A1.5 1.5 0 0 1 6 19.5 V7.5 A1.5 1.5 0 0 1 7.5 6 Z M11.5 11.5 V15.5 H15.5 V11.5 Z" fill="url(#g-kk-qr)"/>
          <!-- Top-right hollow block -->
          <path fill-rule="evenodd" d="M28.5 6 H40.5 A1.5 1.5 0 0 1 42 7.5 V19.5 A1.5 1.5 0 0 1 40.5 21 H28.5 A1.5 1.5 0 0 1 27 19.5 V7.5 A1.5 1.5 0 0 1 28.5 6 Z M32.5 11.5 V15.5 H36.5 V11.5 Z" fill="url(#g-kk-qr)"/>
          <!-- Bottom-left hollow block -->
          <path fill-rule="evenodd" d="M7.5 27 H19.5 A1.5 1.5 0 0 1 21 28.5 V40.5 A1.5 1.5 0 0 1 19.5 42 H7.5 A1.5 1.5 0 0 1 6 40.5 V28.5 A1.5 1.5 0 0 1 7.5 27 Z M11.5 32.5 V36.5 H15.5 V32.5 Z" fill="url(#g-kk-qr)"/>
          <!-- Bottom-right X pixel matrix -->
          <rect x="27" y="27" width="5.4" height="5.4" rx="1.2" fill="url(#g-kk-qr)"/>
          <rect x="36.6" y="27" width="5.4" height="5.4" rx="1.2" fill="url(#g-kk-qr)"/>
          <rect x="31.8" y="31.8" width="5.4" height="5.4" rx="1" fill="url(#g-kk-qr)"/>
          <rect x="27" y="36.6" width="5.4" height="5.4" rx="1.2" fill="url(#g-kk-qr)"/>
          <rect x="36.6" y="36.6" width="5.4" height="5.4" rx="1.2" fill="url(#g-kk-qr)"/>
        </svg>
      `,
    },
    {
      id: "kk-pinwheel",
      label: "智慧农服",
      halo: "radial-gradient(circle at 50% 45%, #f0feff 0%, #e4fbfe 100%)",
      haloDark: "rgba(50, 178, 241, 0.14)",
      glow: "rgba(42, 184, 238, 0.28)",
      ring: "rgba(50, 178, 241, 0.25)",
      ringFocus: "#32b2f1",
      svg: buildPinwheelSVG(),
    },
    {
      id: "kk-lightning",
      label: "快速预警",
      halo: "radial-gradient(circle at 50% 45%, #f2fdf8 0%, #e6f9f0 100%)",
      haloDark: "rgba(62, 201, 146, 0.14)",
      glow: "rgba(58, 198, 148, 0.26)",
      ring: "rgba(62, 201, 146, 0.26)",
      ringFocus: "#3ec992",
      svg: `
        <svg viewBox="0 0 48 48" xmlns="${SVG_NS}" aria-hidden="true">
          <defs>
            <linearGradient id="g-kk-bolt" x1="12%" y1="95%" x2="88%" y2="5%">
              <stop offset="0%" stop-color="#2db894"/>
              <stop offset="100%" stop-color="#76df9b"/>
            </linearGradient>
          </defs>
          <path d="M29.8 5.2 L10.8 25.4 C10.1 26.2 10.6 27.5 11.7 27.5 H22.8 L18.2 42.8 C17.9 43.8 19.2 44.5 19.9 43.7 L37.6 22.8 C38.3 22 37.7 20.7 36.6 20.7 H26.2 L31.5 6.1 C31.8 5.1 30.5 4.4 29.8 5.2 Z" fill="url(#g-kk-bolt)"/>
        </svg>
      `,
    },
  ];

  function buildPinwheelSVG() {
    const petals = [];
    const count = 9;
    for (let i = 0; i < count; i++) {
      const deg = (i * 360) / count;
      petals.push(
        `<path d="M23.5 21.2 C25.6 15.6 29.8 7.8 25.4 4.4 C21.2 1.8 16.4 7.6 19.6 16.6 C20.4 18.9 21.4 20.6 22.2 21.6 Z" transform="rotate(${deg.toFixed(1)} 24 24)" fill="url(#g-kk-flower)"/>`
      );
    }
    return `
      <svg viewBox="0 0 48 48" xmlns="${SVG_NS}" aria-hidden="true">
        <defs>
          <linearGradient id="g-kk-flower" x1="15%" y1="90%" x2="85%" y2="10%">
            <stop offset="0%" stop-color="#32d1e0"/>
            <stop offset="55%" stop-color="#29aee8"/>
            <stop offset="100%" stop-color="#248cf4"/>
          </linearGradient>
        </defs>
        <g transform="scale(0.95) translate(1.2 1.2)">
          ${petals.join("")}
        </g>
      </svg>
    `;
  }

  /* ------------------------------------------------------------------------
     2. 50 线性图标 (5 rows × 10 columns, 24×24 viewBox matching line50.png)
     ------------------------------------------------------------------------ */
  const LINE_ICONS = [
    // Row 1 · 气象环境与基础操作
    {
      name: "湿度水滴",
      body: `<path d="M12 3.2 C12 3.2 6.2 10.2 6.2 14.6 A5.8 5.8 0 0 0 17.8 14.6 C17.8 10.2 12 3.2 12 3.2 Z"/><path d="M6.4 15.1 C8.8 13.7 11.4 16.4 14.1 15.8 C15.6 15.5 16.8 14.9 17.7 14.3"/>`,
    },
    {
      name: "温度监测",
      body: `<path d="M10 13.4 V5.6 A2 2 0 0 1 14 5.6 V13.4 A3.8 3.8 0 1 1 10 13.4 Z"/><circle cx="12" cy="16.4" r="1.4"/><path d="M12 15 V9.5"/>`,
    },
    {
      name: "气压沉降",
      body: `<path d="M7.2 5 V14.2 M5 12 L7.2 14.2 L9.4 12"/><path d="M12 4.5 V16 M9.8 13.8 L12 16 L14.2 13.8"/><path d="M16.8 5 V14.2 M14.6 12 L16.8 14.2 L19 12"/><path d="M5 19 H19"/>`,
    },
    {
      name: "辐射光照",
      body: `<circle cx="12" cy="12" r="1.6"/><path d="M10.2 10.7 L6.9 5.5 A7.6 7.6 0 0 0 4.4 12 H10.1"/><path d="M13.8 10.7 L17.1 5.5 A7.6 7.6 0 0 1 19.6 12 H13.9"/><path d="M10.8 13.9 L8.2 18.6 A7.6 7.6 0 0 0 15.8 18.6 L13.2 13.9"/>`,
    },
    {
      name: "降雨预警",
      body: `<path d="M7.8 15.2 A4.3 4.3 0 1 1 15.5 9.6 A3.4 3.4 0 0 1 16.4 16"/><path d="M9.4 14.5 V17.2"/><path d="M12 15.4 V19.4"/><path d="M14.6 14.5 V17.6"/>`,
    },
    {
      name: "风速气流",
      body: `<path d="M7.8 11.4 A4.1 4.1 0 1 1 15.3 9.2 H16.3 A2.8 2.8 0 1 1 16.3 14.8 H8.2 A1.8 1.8 0 1 0 9.6 17.8"/><path d="M10.2 11.6 H14.5"/>`,
    },
    {
      name: "台风旋风",
      body: `<circle cx="12" cy="12" r="1.6"/><path d="M12 10.4 C12.4 7.2 15.2 5.4 18.2 6.6"/><path d="M13.6 12 C16.8 12.4 18.6 15.2 17.4 18.2"/><path d="M12 13.6 C11.6 16.8 8.8 18.6 5.8 17.4"/><path d="M10.4 12 C7.2 11.6 5.4 8.8 6.6 5.8"/>`,
    },
    {
      name: "消息气泡",
      body: `<path d="M5 6.2 H19 A1 1 0 0 1 20 7.2 V15.4 A1 1 0 0 1 19 16.4 H14.2 L12 18.8 L9.8 16.4 H5 A1 1 0 0 1 4 15.4 V7.2 A1 1 0 0 1 5 6.2 Z"/><circle class="is-dot" cx="8.8" cy="11.3" r="0.9"/><circle class="is-dot" cx="12" cy="11.3" r="0.9"/><circle class="is-dot" cx="15.2" cy="11.3" r="0.9"/>`,
    },
    {
      name: "删除清理",
      body: `<path d="M5.5 7.2 H18.5"/><path d="M9.4 7.2 V5.1 H14.6 V7.2"/><path d="M7.2 7.2 L7.8 18.8 H16.2 L16.8 7.2"/><path d="M10.2 11.4 L13.8 15 M13.8 11.4 L10.2 15"/>`,
    },
    {
      name: "编辑记录",
      body: `<path d="M10.8 19 H6.6 A1 1 0 0 1 5.6 18 V5.6 A1 1 0 0 1 6.6 4.6 H16.8 A1 1 0 0 1 17.8 5.6 V11.2"/><path d="M9 8.8 H14.6 M9 12.2 H12.4"/><path d="M13.6 18.6 L18.6 13.6"/><path d="M17.2 18.6 H18.6"/>`,
    },

    // Row 2 · 业务数据与文档
    {
      name: "视频播放",
      body: `<circle cx="12" cy="12" r="7.6"/><path d="M10.5 9.1 L15.1 12 L10.5 14.9 Z"/>`,
    },
    {
      name: "任务清单",
      body: `<rect x="6.4" y="5.8" width="11.2" height="13.8" rx="1.2"/><rect x="9.4" y="4.2" width="5.2" height="2.8" rx="0.8"/><path d="M9.4 11 H14.6 M9.4 14 H14.6 M9.4 16.8 H12.6"/>`,
    },
    {
      name: "新增人员",
      body: `<circle cx="12" cy="8.2" r="3"/><path d="M5.8 19.2 A6.2 6.2 0 0 1 18.2 19.2"/><path d="M12 15.2 V19.2 M10 17.2 H14"/>`,
    },
    {
      name: "安全流转",
      body: `<path d="M12 4.2 L18.4 6.6 V11.8 C18.4 15.7 15.7 18.4 12 19.8 C8.3 18.4 5.6 15.7 5.6 11.8 V6.6 Z"/><path d="M9.4 10.6 H14.6 L13.1 9.1"/><path d="M14.6 13.6 H9.4 L10.9 15.1"/>`,
    },
    {
      name: "数据趋势",
      body: `<path d="M5 19 H19"/><rect x="6.2" y="13.8" width="2.4" height="3.2"/><rect x="10.8" y="11.6" width="2.4" height="5.4"/><rect x="15.4" y="8.8" width="2.4" height="8.2"/><path d="M6.2 10.2 L10.8 10.2 L17.6 5.4"/><path d="M14.8 5.2 H17.8 V8"/>`,
    },
    {
      name: "二维码",
      body: `<rect x="5.4" y="5.4" width="4.8" height="4.8" rx="0.6"/><rect x="13.8" y="5.4" width="4.8" height="4.8" rx="0.6"/><rect x="5.4" y="13.8" width="4.8" height="4.8" rx="0.6"/><rect x="13.8" y="13.8" width="4.8" height="4.8" rx="0.6"/><circle class="is-dot" cx="7.8" cy="7.8" r="0.8"/><circle class="is-dot" cx="16.2" cy="7.8" r="0.8"/><circle class="is-dot" cx="7.8" cy="16.2" r="0.8"/><circle class="is-dot" cx="16.2" cy="16.2" r="0.8"/>`,
    },
    {
      name: "监控大屏",
      body: `<rect x="4.6" y="5.6" width="14.8" height="10" rx="1"/><path d="M12 15.6 V18.8 M8.6 18.8 H15.4"/><path d="M8.8 12.6 V10.8 M12 12.6 V8.6 M15.2 12.6 V9.8"/>`,
    },
    {
      name: "数据接收",
      body: `<path d="M4.8 8.6 V17.6 A1 1 0 0 0 5.8 18.6 H18.2 A1 1 0 0 0 19.2 17.6 V8.6"/><path d="M4.8 8.6 L12 14 L19.2 8.6"/><path d="M12 4.6 V11.4 M9.5 9 L12 11.4 L14.5 9"/>`,
    },
    {
      name: "文档流转",
      body: `<path d="M6.4 4.8 H13.8 L17.6 8.6 V18.8 A0.8 0.8 0 0 1 16.8 19.6 H6.4 A0.8 0.8 0 0 1 5.6 18.8 V5.6 A0.8 0.8 0 0 1 6.4 4.8 Z"/><path d="M13.8 4.8 V8.6 H17.6"/><path d="M9 12.4 H14.4 L12.9 10.9"/><path d="M14.4 15.4 H9 L10.5 16.9"/>`,
    },
    {
      name: "数据上报",
      body: `<path d="M6.6 5.6 H17.4 L19.2 13.2 V18 A0.8 0.8 0 0 1 18.4 18.8 H5.6 A0.8 0.8 0 0 1 4.8 18 V13.2 Z"/><path d="M4.8 13.6 H8.8 L10 15.6 H14 L15.2 13.6 H19.2"/><path d="M12 12.6 V8.2 M9.8 10.4 L12 8.2 L14.2 10.4"/>`,
    },

    // Row 3 · 管理设备与资源
    {
      name: "模块分类",
      body: `<rect x="5.4" y="5.4" width="5.2" height="5.2" rx="0.9"/><rect x="13.4" y="5.4" width="5.2" height="5.2" rx="0.9"/><rect x="5.4" y="13.4" width="5.2" height="5.2" rx="0.9"/><rect x="13.4" y="13.4" width="5.2" height="5.2" rx="0.9"/>`,
    },
    {
      name: "参数调节",
      body: `<path d="M4.8 7.2 H13.6 M16.4 7.2 H19.2 M13.6 5.6 V8.8"/><path d="M4.8 12 H7.8 M10.6 12 H19.2 M7.8 10.4 V13.6"/><path d="M4.8 16.8 H13.6 M16.4 16.8 H19.2 M13.6 15.2 V18.4"/>`,
    },
    {
      name: "分享转发",
      body: `<path d="M18.4 15.4 V17.6 A1 1 0 0 1 17.4 18.6 H6.6 A1 1 0 0 1 5.6 17.6 V15.4"/><path d="M6.2 14 C6.8 10.2 10.4 9.2 17.6 9.2"/><path d="M14.4 6 L17.8 9.2 L14.4 12.4"/>`,
    },
    {
      name: "设备运维",
      body: `<path d="M14.7 6.3 A4.1 4.1 0 0 0 10.3 12.1 L5.4 17 A1.6 1.6 0 0 0 7.7 19.3 L12.6 14.4 A4.1 4.1 0 0 0 18.4 10 L15.6 11.4 L13.4 9.2 Z"/>`,
    },
    {
      name: "溯源标签",
      body: `<path d="M5.4 6.4 A1 1 0 0 1 6.4 5.4 H11.8 L18.6 12.2 A1 1 0 0 1 18.6 13.6 L13.6 18.6 A1 1 0 0 1 12.2 18.6 L5.4 11.8 Z"/><circle class="is-dot" cx="9.2" cy="9.2" r="1"/>`,
    },
    {
      name: "异常告警",
      body: `<path d="M6.2 18.6 H17.8"/><path d="M7.6 16.2 V11.4 A4.4 4.4 0 0 1 16.4 11.4 V16.2 Z"/><path d="M10.2 11.2 A2 2 0 0 1 12 9.4"/><path d="M6.2 6.8 L7.4 7.8 M9.2 4.8 L9.8 6.2 M4.8 10 H6.2"/>`,
    },
    {
      name: "图像采集",
      body: `<rect x="5" y="5.6" width="14" height="12.8" rx="1.2"/><circle cx="9.2" cy="9.6" r="1.4"/><path d="M5.4 16.2 L9.4 12.4 L12.6 15.2 L15.2 12.8 L18.6 16.2"/>`,
    },
    {
      name: "台账档案",
      body: `<rect x="6" y="5.6" width="3.2" height="12.8" rx="0.4" transform="rotate(8 7.6 12)"/><rect x="11.4" y="5.6" width="3.2" height="12.8" rx="0.4"/><rect x="15.4" y="5.6" width="3.2" height="12.8" rx="0.4"/><path d="M13 8.2 V10.6 M17 8.2 V10.6"/><circle class="is-dot" cx="13" cy="15.8" r="0.65"/><circle class="is-dot" cx="17" cy="15.8" r="0.65"/>`,
    },
    {
      name: "作废文档",
      body: `<path d="M6.4 4.8 H13.8 L17.6 8.6 V18.8 A0.8 0.8 0 0 1 16.8 19.6 H6.4 A0.8 0.8 0 0 1 5.6 18.8 V5.6 A0.8 0.8 0 0 1 6.4 4.8 Z"/><path d="M13.8 4.8 V8.6 H17.6"/><path d="M9.6 12 L13.6 16 M13.6 12 L9.6 16"/>`,
    },
    {
      name: "目录文件",
      body: `<path d="M4.8 7 A1 1 0 0 1 5.8 6 H10 L11.8 8 H18.2 A1 1 0 0 1 19.2 9 V17.4 A1 1 0 0 1 18.2 18.4 H5.8 A1 1 0 0 1 4.8 17.4 Z"/><path d="M4.8 10.6 H19.2"/>`,
    },

    // Row 4 · 操作标注与视图
    {
      name: "精准定位",
      body: `<path d="M5.2 9.2 V6.2 A1 1 0 0 1 6.2 5.2 H9.2"/><path d="M14.8 5.2 H17.8 A1 1 0 0 1 18.8 6.2 V9.2"/><path d="M18.8 14.8 V17.8 A1 1 0 0 1 17.8 18.8 H14.8"/><path d="M9.2 18.8 H6.2 A1 1 0 0 1 5.2 17.8 V14.8"/><path d="M12 8.8 V15.2 M8.8 12 H15.2"/>`,
    },
    {
      name: "导入进入",
      body: `<path d="M17.8 8.8 V6.4 A1 1 0 0 0 16.8 5.4 H6.4 A1 1 0 0 0 5.4 6.4 V17.6 A1 1 0 0 0 6.4 18.6 H16.8 A1 1 0 0 0 17.8 17.6 V15.2"/><path d="M18.8 12 H10.8"/><path d="M13.4 9.4 L10.8 12 L13.4 14.6"/>`,
    },
    {
      name: "高度调节",
      body: `<path d="M5.6 5.4 V18.6 M18.4 5.4 V18.6"/><path d="M12 6 V18"/><path d="M9.6 8.4 L12 6 L14.4 8.4"/><path d="M9.6 15.6 L12 18 L14.4 15.6"/>`,
    },
    {
      name: "撤销返回",
      body: `<path d="M10.4 7.4 L5.4 11.4 L10.4 15.4 V13 C14.4 13 17 14.4 18.6 17.6 C18.2 12.8 15.2 9.8 10.4 9.8 Z"/>`,
    },
    {
      name: "占比分析",
      body: `<path d="M11.6 19 A6.8 6.8 0 1 1 18.4 11.6 H11.6 Z"/><rect x="13.8" y="13.8" width="4.8" height="4.8" rx="0.5"/>`,
    },
    {
      name: "农事日历",
      body: `<rect x="5" y="6.4" width="14" height="12.2" rx="1.1"/><path d="M8.8 4.6 V7.8 M15.2 4.6 V7.8 M5 10.4 H19"/><path d="M8.4 13.4 H10.2 M13.8 13.4 H15.6 M8.4 16 H10.2 M13.8 16 H15.6"/>`,
    },
    {
      name: "橡皮擦除",
      body: `<path d="M10.2 18.6 L5.6 14 A1 1 0 0 1 5.6 12.6 L12.8 5.4 A1 1 0 0 1 14.2 5.4 L18.4 9.6 A1 1 0 0 1 18.4 11 L10.8 18.6 Z"/><path d="M9.4 8.8 L15 14.4"/><path d="M8.6 18.6 H19"/>`,
    },
    {
      name: "表单编辑",
      body: `<path d="M14.2 5.6 H6.4 A1 1 0 0 0 5.4 6.6 V17.6 A1 1 0 0 0 6.4 18.6 H17.4 A1 1 0 0 0 18.4 17.6 V10.2"/><path d="M10 14.4 L10.6 11.4 L16.6 5.4 L19 7.8 L13 13.8 Z"/>`,
    },
    {
      name: "扫码识别",
      body: `<path d="M5.2 9.2 V6.2 A1 1 0 0 1 6.2 5.2 H9.2"/><path d="M14.8 5.2 H17.8 A1 1 0 0 1 18.8 6.2 V9.2"/><path d="M18.8 14.8 V17.8 A1 1 0 0 1 17.8 18.8 H14.8"/><path d="M9.2 18.8 H6.2 A1 1 0 0 1 5.2 17.8 V14.8"/><circle cx="12" cy="12" r="3.4"/><circle class="is-dot" cx="12" cy="12" r="0.9"/>`,
    },
    {
      name: "地块图层",
      body: `<path d="M12 4.6 L19.2 8.2 L12 11.8 L4.8 8.2 Z"/><path d="M4.8 11.4 L12 15 L19.2 11.4"/><path d="M4.8 14.4 L12 18 L19.2 14.4"/><path d="M4.8 17.2 L12 20.4 L19.2 17.2"/>`,
    },

    // Row 5 · 链接状态与认证
    {
      name: "附件链接",
      body: `<path d="M8.8 14.2 H7.2 A2.8 2.8 0 0 1 7.2 8.6 H13.8 A2.8 2.8 0 0 1 16.4 10.6"/><path d="M15.2 9.8 H16.8 A2.8 2.8 0 0 1 16.8 15.4 H10.2 A2.8 2.8 0 0 1 7.6 13.4"/>`,
    },
    {
      name: "条目列表",
      body: `<rect x="5" y="6" width="2.6" height="2.6" rx="0.4"/><path d="M10.4 7.3 H19"/><rect x="5" y="10.7" width="2.6" height="2.6" rx="0.4"/><path d="M10.4 12 H19"/><rect x="5" y="15.4" width="2.6" height="2.6" rx="0.4"/><path d="M10.4 16.7 H19"/>`,
    },
    {
      name: "权限锁定",
      body: `<rect x="5.4" y="10.6" width="13.2" height="8.2" rx="1.1"/><path d="M8.4 10.6 V8.2 A3.6 3.6 0 0 1 15.6 8.2 V10.6"/><path d="M12 13.8 V15.8"/>`,
    },
    {
      name: "诊断修复",
      body: `<rect x="4.5" y="9.8" width="15" height="4.4" rx="1.6" transform="rotate(-45 12 12)"/><path d="M9.6 9.6 L7.2 7.2 A1.5 1.5 0 0 1 9.3 5.1 L11.7 7.5" stroke-dasharray="1.8 1.6"/><path d="M14.4 14.4 L16.8 16.8 A1.5 1.5 0 0 1 14.7 18.9 L12.3 16.5" stroke-dasharray="1.8 1.6"/><circle class="is-dot" cx="12" cy="12" r="0.65"/><circle class="is-dot" cx="10.4" cy="13.6" r="0.65"/><circle class="is-dot" cx="13.6" cy="10.4" r="0.65"/>`,
    },
    {
      name: "循环刷新",
      body: `<path d="M6.4 10.2 A6.2 6.2 0 0 1 17.4 8.6"/><path d="M6.2 7 V10.4 H9.6"/><path d="M17.6 13.8 A6.2 6.2 0 0 1 6.6 15.4"/><path d="M17.8 17 V13.6 H14.4"/><path d="M12 9.8 L14.2 12 L12 14.2 L9.8 12 Z"/>`,
    },
    {
      name: "物联节点",
      body: `<path d="M10.2 13.8 H7.2 A2.2 2.2 0 1 1 7.2 9.4 H16.8 A2.2 2.2 0 1 1 16.8 13.8 H13.8"/><path d="M13.8 10.2 V7.2 A2.2 2.2 0 1 0 9.4 7.2 V16.8 A2.2 2.2 0 1 0 13.8 16.8 V13.8"/>`,
    },
    {
      name: "实时录像",
      body: `<rect x="4.6" y="7.2" width="11.2" height="9.6" rx="1.1"/><path d="M15.8 10.2 L19.4 8.2 V15.8 L15.8 13.8 Z"/><path d="M9.4 10.2 L11.8 12 L9.4 13.8"/>`,
    },
    {
      name: "静音关闭",
      body: `<path d="M5 10 H8.2 L12.6 6.4 V17.6 L8.2 14 H5 Z"/><path d="M15.8 10.2 L19 13.4 M19 10.2 L15.8 13.4"/>`,
    },
    {
      name: "取消异常",
      body: `<circle cx="12" cy="12" r="7.4"/><path d="M9.5 9.5 L14.5 14.5 M14.5 9.5 L9.5 14.5"/>`,
    },
    {
      name: "品质认证",
      body: `<path d="M12 4.6 L14.1 6 L16.6 6.1 L17.5 8.4 L19.4 10.1 L18.8 12.5 L19.4 14.9 L17.5 16.6 L16.6 18.9 L14.1 19 L12 20.4 L9.9 19 L7.4 18.9 L6.5 16.6 L4.6 14.9 L5.2 12.5 L4.6 10.1 L6.5 8.4 L7.4 6.1 L9.9 6 Z"/><path d="M9.2 12.5 L11.2 14.5 L15 10.5"/>`,
    },
  ];

  /* ------------------------------------------------------------------------
     3. Keyline Blueprint Reticle Shapes (for right panel & left hover guide)
     ------------------------------------------------------------------------ */
  const KEYLINE_SHAPES = {
    circle: {
      label: "圆形 · Ø20px",
      dim: "Ø20",
      activeEl: `<circle cx="50" cy="50" r="37" fill="rgba(36,217,155,0.17)" stroke="#24e3a0" stroke-width="1.35"/>`,
      reticle: `<circle cx="12" cy="12" r="10" fill="rgba(36,217,155,0.08)" stroke="#24c897" stroke-width="0.65" stroke-dasharray="1.6 1.2"/>`,
    },
    square: {
      label: "正方形 · 18×18px",
      dim: "18×18",
      activeEl: `<rect x="19" y="19" width="62" height="62" fill="rgba(36,217,155,0.17)" stroke="#24e3a0" stroke-width="1.35"/>`,
      reticle: `<rect x="3" y="3" width="18" height="18" fill="rgba(36,217,155,0.08)" stroke="#24c897" stroke-width="0.65" stroke-dasharray="1.6 1.2"/>`,
    },
    vrect: {
      label: "竖矩形 · 16×20px",
      dim: "16×20",
      activeEl: `<rect x="24" y="13" width="52" height="74" fill="rgba(36,217,155,0.17)" stroke="#24e3a0" stroke-width="1.35"/>`,
      reticle: `<rect x="4" y="2" width="16" height="20" fill="rgba(36,217,155,0.08)" stroke="#24c897" stroke-width="0.65" stroke-dasharray="1.6 1.2"/>`,
    },
    hrect: {
      label: "横矩形 · 20×16px",
      dim: "20×16",
      activeEl: `<rect x="13" y="24" width="74" height="52" fill="rgba(36,217,155,0.17)" stroke="#24e3a0" stroke-width="1.35"/>`,
      reticle: `<rect x="2" y="4" width="20" height="16" fill="rgba(36,217,155,0.08)" stroke="#24c897" stroke-width="0.65" stroke-dasharray="1.6 1.2"/>`,
    },
  };

  /* ------------------------------------------------------------------------
     4. Reusable 100×100 Faint Blueprint Orthogonal + Diagonal Grid SVG
     ------------------------------------------------------------------------ */
  function buildBlueprintGrid(includeAllGhosts) {
    const lines = [];
    // Inner 8×8 grid from 10 to 90 (step 10)
    for (let p = 10; p <= 90; p += 10) {
      lines.push(`<line x1="${p}" y1="10" x2="${p}" y2="90"/>`);
      lines.push(`<line x1="10" y1="${p}" x2="90" y2="${p}"/>`);
    }
    // Corner-to-corner diagonals
    lines.push(`<line x1="10" y1="10" x2="90" y2="90"/>`);
    lines.push(`<line x1="90" y1="10" x2="10" y2="90"/>`);

    let ghosts = "";
    if (includeAllGhosts) {
      ghosts = `
        <g fill="none" stroke="rgba(36,217,155,0.28)" stroke-width="0.7">
          <circle cx="50" cy="50" r="37"/>
          <rect x="19" y="19" width="62" height="62"/>
          <rect x="24" y="13" width="52" height="74"/>
          <rect x="13" y="24" width="74" height="52"/>
        </g>
        <circle cx="50" cy="50" r="18.5" fill="none" stroke="rgba(36,217,155,0.52)" stroke-width="0.85"/>
      `;
    }

    return `
      <g stroke="rgba(36,217,155,0.14)" stroke-width="0.6">
        ${lines.join("")}
      </g>
      ${ghosts}
    `;
  }

  /* ------------------------------------------------------------------------
     5. State & DOM References
     ------------------------------------------------------------------------ */
  const state = {
    strokeKey: "medium",
    strokeMap: {
      thin: { width: 0.8, label: "线条过细 · 0.8px" },
      medium: { width: 1.35, label: "线条适中 · 1.4px" },
      thick: { width: 2.25, label: "线条过粗 · 2.3px" },
    },
    corner: "round", // 'round' | 'sharp'
    activeKeyline: null, // 'circle' | 'square' | 'vrect' | 'hrect' | null
    toastTimer: null,
    settledTimer: null,
  };

  const root = document.documentElement;
  const kkRow = document.getElementById("kkRow");
  const lineGrid = document.getElementById("lineGrid");
  const lineGridSvg = document.getElementById("lineGridSvg");
  const mobileMq = window.matchMedia("(max-width: 640px)");
  const keylineRow = document.getElementById("keylineRow");
  const strokeCards = document.querySelectorAll("[data-stroke]");
  const cornerBtn = document.getElementById("cornerToggle");
  const cornerFoot = document.getElementById("cornerFoot");
  const cornerPath = document.getElementById("cornerPath");
  const replayBtn = document.getElementById("replayBtn");
  const themeBtn = document.getElementById("themeBtn");
  const toastEl = document.getElementById("toast");
  const toastText = document.getElementById("toastText");

  /* ------------------------------------------------------------------------
     6. Render Helpers
     ------------------------------------------------------------------------ */
  function renderKingKong() {
    kkRow.innerHTML = KK_ICONS.map(
      (item) => `
        <button
          type="button"
          class="kk-item"
          data-kk="${item.id}"
          data-label="${item.label}"
          aria-label="复制金刚区图标：${item.label}"
          style="--halo:${item.halo};--halo-dark:${item.haloDark};--glow:${item.glow};--ring:${item.ring};--ring-focus:${item.ringFocus};"
        >
          ${item.svg}
        </button>
      `
    ).join("");

    kkRow.querySelectorAll(".kk-item").forEach((btn, idx) => {
      btn.addEventListener("click", () => {
        settleNow();
        const item = KK_ICONS[idx];
        copyText(item.svg.trim().replace(/\s{2,}/g, " "), `已复制 SVG · ${item.label}`);
      });
    });
  }

  function syncLineGridGeometry() {
    const isMobile = mobileMq.matches;
    const iconCols = isMobile ? 5 : 10;
    const iconRows = isMobile ? 10 : 5;
    const cols = iconCols * 2 - 1; // 19 on desktop, 9 on mobile
    const rows = iconRows * 2 - 1; // 9 on desktop, 19 on mobile
    const bleedX = isMobile ? 1 : 2;
    const bleedTop = 1;
    const bleedBottom = isMobile ? 1 : 2;

    // Draw exact 1px architectural grid aligned 1:1 with CSS Grid track edges
    const lines = [];
    const minX = -bleedX;
    const maxX = cols + bleedX;
    const minY = -bleedTop;
    const maxY = rows + bleedBottom;
    for (let x = minX; x <= maxX; x++) {
      lines.push(
        `<line x1="${x}" y1="${minY}" x2="${x}" y2="${maxY}" vector-effect="non-scaling-stroke"/>`
      );
    }
    for (let y = minY; y <= maxY; y++) {
      lines.push(
        `<line x1="${minX}" y1="${y}" x2="${maxX}" y2="${y}" vector-effect="non-scaling-stroke"/>`
      );
    }
    lineGridSvg.setAttribute(
      "viewBox",
      `${minX} ${minY} ${cols + bleedX * 2} ${rows + bleedTop + bleedBottom}`
    );
    lineGridSvg.setAttribute("preserveAspectRatio", "none");
    lineGridSvg.innerHTML = lines.join("");

    // Position every icon dead-center inside its dedicated odd-indexed square cell
    lineGrid.querySelectorAll(".line-cell").forEach((cell) => {
      const idx = Number(cell.dataset.idx);
      const r = Math.floor(idx / iconCols);
      const c = idx % iconCols;
      cell.style.gridColumn = String(c * 2 + 1);
      cell.style.gridRow = String(r * 2 + 1);
      if (c === 0) cell.dataset.edge = "left";
      else if (c === iconCols - 1) cell.dataset.edge = "right";
      else delete cell.dataset.edge;
    });
  }

  function renderLineIcons() {
    lineGrid.innerHTML = LINE_ICONS.map(
      (item, idx) => `
        <button
          type="button"
          class="line-cell"
          data-idx="${idx}"
          data-label="${item.name}"
          aria-label="复制线性图标：${item.name}"
        >
          <svg class="keyline-reticle" viewBox="0 0 24 24" aria-hidden="true"></svg>
          <svg class="icon-svg" viewBox="0 0 24 24" xmlns="${SVG_NS}" aria-hidden="true">
            ${item.body}
          </svg>
        </button>
      `
    ).join("");
    syncLineGridGeometry();

    lineGrid.querySelectorAll(".line-cell").forEach((btn) => {
      btn.addEventListener("click", () => {
        settleNow();
        const idx = Number(btn.dataset.idx);
        const item = LINE_ICONS[idx];
        const sw = state.strokeMap[state.strokeKey].width;
        const cap = state.corner === "round" ? "round" : "butt";
        const join = state.corner === "round" ? "round" : "miter";
        const bodyClean = item.body.replace(/class="is-dot"/g, 'fill="currentColor" stroke="none"');
        const markup = `<svg xmlns="${SVG_NS}" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="${cap}" stroke-linejoin="${join}">${bodyClean}</svg>`;

        btn.classList.add("is-copied");
        window.setTimeout(() => btn.classList.remove("is-copied"), 360);
        copyText(markup, `已复制 SVG · ${item.name}`);
      });
    });
  }

  function renderKeylines() {
    const keys = ["circle", "square", "vrect", "hrect"];
    keylineRow.innerHTML = keys
      .map((k) => {
        const cfg = KEYLINE_SHAPES[k];
        return `
          <button
            type="button"
            class="keyline-card"
            data-keyline="${k}"
            aria-pressed="false"
            aria-label="关键形状：${cfg.label}"
          >
            <svg viewBox="0 0 100 100" aria-hidden="true">
              ${buildBlueprintGrid(true)}
              ${cfg.activeEl}
            </svg>
            <span class="kl-dim">${cfg.dim}</span>
          </button>
        `;
      })
      .join("");

    keylineRow.querySelectorAll(".keyline-card").forEach((card) => {
      card.addEventListener("click", () => {
        settleNow();
        const k = card.dataset.keyline;
        toggleKeyline(k);
      });
    });
  }

  function injectStrokeBlueprintGrids() {
    document.querySelectorAll(".js-bp-grid").forEach((g) => {
      g.innerHTML = buildBlueprintGrid(false);
    });
  }

  /* ------------------------------------------------------------------------
     7. Interactive Blueprint Controls (Zero-delay 0.3s)
     ------------------------------------------------------------------------ */
  function setStroke(key, announce) {
    if (!state.strokeMap[key]) return;
    state.strokeKey = key;
    root.style.setProperty("--icon-stroke", String(state.strokeMap[key].width));

    strokeCards.forEach((btn) => {
      const active = btn.dataset.stroke === key;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    if (announce) {
      showToast(`已切换 ${state.strokeMap[key].label}`);
    }
  }

  function setCorner(mode, announce) {
    state.corner = mode;
    const isRound = mode === "round";
    root.style.setProperty("--icon-cap", isRound ? "round" : "butt");
    root.style.setProperty("--icon-join", isRound ? "round" : "miter");

    cornerBtn.dataset.corner = mode;
    cornerBtn.setAttribute("aria-pressed", String(isRound));
    cornerFoot.textContent = isRound ? "统一圆角" : "直角对比";

    if (cornerPath) {
      cornerPath.setAttribute("stroke-linecap", isRound ? "round" : "square");
      cornerPath.setAttribute("stroke-linejoin", isRound ? "round" : "miter");
    }

    if (announce) {
      showToast(isRound ? "已切换 · 统一圆角" : "已切换 · 直角对比");
    }
  }

  function toggleKeyline(key) {
    const next = state.activeKeyline === key ? null : key;
    state.activeKeyline = next;

    keylineRow.querySelectorAll(".keyline-card").forEach((card) => {
      const active = card.dataset.keyline === next;
      card.classList.toggle("is-active", active);
      card.setAttribute("aria-pressed", String(active));
    });

    const reticles = lineGrid.querySelectorAll(".keyline-reticle");
    if (next) {
      lineGrid.setAttribute("data-keyline", next);
      const markup = KEYLINE_SHAPES[next].reticle;
      reticles.forEach((svg) => {
        svg.innerHTML = markup;
      });
      showToast(`网格参考 · ${KEYLINE_SHAPES[next].label}`);
    } else {
      lineGrid.removeAttribute("data-keyline");
      reticles.forEach((svg) => {
        svg.innerHTML = "";
      });
      showToast("已关闭网格参考线");
    }
  }

  function toggleSurfaceTheme() {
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

  /* ------------------------------------------------------------------------
     8. Entrance Replay (strictly 0.3s, settles at 310ms)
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

  /* ------------------------------------------------------------------------
     9. Clipboard & Toast
     ------------------------------------------------------------------------ */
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
    ta.style.pointerEvents = "none";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } catch {
      showToast("复制失败，请手动查看源码");
    }
    document.body.removeChild(ta);
  }

  /* ------------------------------------------------------------------------
     10. Bind Events & Boot
     ------------------------------------------------------------------------ */
  renderKingKong();
  renderLineIcons();
  renderKeylines();
  injectStrokeBlueprintGrids();
  setStroke("medium", false);
  setCorner("round", false);

  strokeCards.forEach((btn) => {
    btn.addEventListener("click", () => {
      settleNow();
      setStroke(btn.dataset.stroke, true);
    });
  });

  cornerBtn.addEventListener("click", () => {
    settleNow();
    setCorner(state.corner === "round" ? "sharp" : "round", true);
  });

  replayBtn.addEventListener("click", () => playEntrance());
  themeBtn.addEventListener("click", () => {
    settleNow();
    toggleSurfaceTheme();
  });

  document.addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA") return;

    const k = e.key.toLowerCase();
    if (k === "r") playEntrance();
    else if (k === "t") {
      settleNow();
      toggleSurfaceTheme();
    } else if (k === "1") {
      settleNow();
      setStroke("thin", true);
    } else if (k === "2") {
      settleNow();
      setStroke("medium", true);
    } else if (k === "3") {
      settleNow();
      setStroke("thick", true);
    } else if (k === "c") {
      settleNow();
      setCorner(state.corner === "round" ? "sharp" : "round", true);
    } else if (k === "escape" && state.activeKeyline) {
      toggleKeyline(state.activeKeyline);
    }
  });

  if (mobileMq.addEventListener) {
    mobileMq.addEventListener("change", syncLineGridGeometry);
  } else if (mobileMq.addListener) {
    mobileMq.addListener(syncLineGridGeometry);
  }

  playEntrance();
})();
