import { animate, press } from "motion";
import EmblaCarousel from "embla-carousel";
import "number-flow";
import { computePosition, offset, flip, shift } from "@floating-ui/dom";
import { createToaster } from "vanilla-sonner";
import sonnerCss from "vanilla-sonner/style.css";
import tokensCss from "./tokens.css";
import {
  mdiWater, mdiWavesArrowUp, mdiWaterOutline, mdiStopCircleOutline, mdiShowerHead, mdiShower,
  mdiBabyFaceOutline, mdiPulse, mdiSwapHorizontal, mdiSpa, mdiFan, mdiWeatherWindy, mdiFanChevronUp,
  mdiSprayBottle, mdiBroom, mdiToilet, mdiCircleOutline, mdiThermometer, mdiPaletteOutline, mdiDotsHorizontal,
  mdiChevronRight, mdiCheck, mdiLightbulbOutline, mdiVolumeHigh, mdiBottleSodaOutline, mdiAirPurifier, mdiLeaf,
  mdiWaterSync, mdiThermometerAuto, mdiLightningBoltOutline, mdiShimmer, mdiOrnamentVariant,
  mdiFilterOutline, mdiBluetooth, mdiShieldCheckOutline, mdiHomeAutomation
} from "@mdi/js";

const E = {
  lid: "switch.ma_tong_kai_he_shang_gai",
  ring: "switch.ma_tong_kai_he_zuo_quan",
  foam: "switch.ma_tong_pao_mo_dun",
  night: "switch.ma_tong_guang_gan_ye_deng",
  sound: "switch.ma_tong_ti_shi_yin",
  uv: "switch.ma_tong_tao_ci_nei_sha_jun",
  autoClean: "switch.ma_tong_tao_ci_nei_zi_jie",
  eco: "switch.ma_tong_jie_dian",
  deo: "switch.ma_tong_zi_dong_chu_chou",
  autoFoam: "switch.ma_tong_zi_dong_fa_pao",
  dryFlush: "switch.ma_tong_hong_gan_qian_chong_shui",
  preFlush: "switch.ma_tong_zi_dong_run_quan",
  autoTemp: "switch.ma_tong_si_ji_wen_gan",
  knobLight: "switch.ma_tong_xuan_niu_deng_guang",
  smartFlush: "switch.ma_tong_zhi_hui_chong",
  bigFlush: "button.ma_tong_da_chong",
  smallFlush: "button.ma_tong_xiao_chong",
  stop: "button.ma_tong_ting_zhi",
  hipWash: "button.ma_tong_tun_xi",
  femWash: "button.ma_tong_fu_xi",
  childWash: "button.ma_tong_tong_xi",
  pulseWash: "button.ma_tong_mai_chong_xi",
  moveWash: "button.ma_tong_yi_dong_qing_xi",
  massage: "button.ma_tong_leng_re_an_mo",
  dry: "button.ma_tong_nuan_feng_hong_gan",
  washDry: "button.ma_tong_qing_xi_hou_hong_gan",
  moveDry: "button.ma_tong_yi_dong_hong_gan",
  nozzle: "button.ma_tong_pen_zui_qing_xi",
  selfClean: "button.ma_tong_zi_qing_ji",
  selSeatTemp: "select.ma_tong_zuo_quan_wen_du",
  selWashTemp: "select.ma_tong_qing_xi_shui_wen",
  selWashLevel: "select.ma_tong_qing_xi_qiang_du",
  selWashPos: "select.ma_tong_qing_xi_wei_zhi",
  selDryTemp: "select.ma_tong_hong_gan_feng_wen",
  selDryLevel: "select.ma_tong_hong_gan_qiang_du",
  selDryPos: "select.ma_tong_hong_gan_wei_zhi",
  selAmb: "select.ma_tong_fen_wei_deng_yan_se",
  selOffSeat: "select.ma_tong_chi_zuo_guan_gai_chong_shui",
  selRadar: "select.ma_tong_wei_bo_gan_ying_ju_li",
  selDeoLevel: "select.ma_tong_zi_dong_chu_chou_qiang_du",
  seatTempVal: "sensor.ma_tong_zuo_quan_dang_qian_wen_du",
  workStatus: "sensor.ma_tong_yun_xing_zhuang_tai",
  filterLife: "sensor.ma_tong_lv_xin_sheng_yu_shou_ming",
  gwStatus: "sensor.ma_tong_wang_guan_zhuang_tai",
  seated: "binary_sensor.ma_tong_luo_zuo_gan_ying",
  foamState: "binary_sensor.ma_tong_pao_mo_dun_zhuang_tai",
  gwOnline: "binary_sensor.ma_tong_wang_guan_zai_xian"
};

const SVG = (path, size = 19) => '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="display:block"><path d="' + path + '"></path></svg>';

const SPRING = {
  light: { type: "spring", stiffness: 560, damping: 34, mass: 0.55 },
  medium: { type: "spring", stiffness: 420, damping: 32, mass: 0.85 },
  heavy: { type: "spring", stiffness: 150, damping: 24, mass: 1.4 }
};

const AMB_SWATCH = {
  "青绿": "#5BBFB0",
  "秋橙": "#D99356",
  "银白": "#D4D4D8",
  "冰蓝": "#62A8D8",
  "关闭": "transparent"
};

const SELECT_OPTS = {
  selSeatTemp: ["关闭", "30℃", "32℃", "34℃", "36℃", "38℃"],
  selWashTemp: ["关", "1档", "2档", "3档", "4档", "5档"],
  selWashLevel: ["1档", "2档", "3档"],
  selWashPos: ["1档", "2档", "3档", "4档", "5档"],
  selDryTemp: ["关", "1档", "2档", "3档", "4档", "5档"],
  selDryLevel: ["1档", "2档", "3档"],
  selDryPos: ["1档", "2档", "3档"],
  selAmb: ["青绿", "秋橙", "银白", "冰蓝", "关闭"],
  selOffSeat: ["不关盖不冲水", "只冲水不关盖", "关盖冲水", "关盖冲水后开盖"],
  selRadar: ["关闭", "1档", "2档", "3档"],
  selDeoLevel: ["关闭", "1档", "2档"]
};

const TABS = [
  { label: "日常", groups: [
    { label: "日常控制", rows: [
      { type: "sw", key: "lid", label: "开合上盖", icon: mdiToilet },
      { type: "sw", key: "ring", label: "开合座圈", icon: mdiCircleOutline },
      { type: "sel", key: "selSeatTemp", label: "座圈温度", icon: mdiThermometer },
      { type: "sel", key: "selAmb", label: "氛围灯", icon: mdiPaletteOutline, swatch: true },
      { type: "sw", key: "night", label: "光感夜灯", icon: mdiLightbulbOutline },
      { type: "sw", key: "sound", label: "提示音", icon: mdiVolumeHigh }
    ] }
  ] },
  { label: "清洗", groups: [
    { label: "清洗模式", rows: [
      { type: "btn", key: "hipWash", label: "臀洗", icon: mdiShowerHead, mode: "臀洗中" },
      { type: "btn", key: "femWash", label: "妇洗", icon: mdiShower, mode: "妇洗中" },
      { type: "btn", key: "childWash", label: "童洗", icon: mdiBabyFaceOutline, mode: "童洗中" },
      { type: "btn", key: "pulseWash", label: "脉冲洗", icon: mdiPulse, mode: "脉冲洗中" },
      { type: "btn", key: "moveWash", label: "移动清洗", icon: mdiSwapHorizontal, mode: "移动清洗中" },
      { type: "btn", key: "massage", label: "冷热按摩", icon: mdiSpa, mode: "冷热按摩中" }
    ] },
    { label: "清洗参数", rows: [
      { type: "sel", key: "selWashTemp", label: "清洗水温", icon: mdiThermometer },
      { type: "sel", key: "selWashLevel", label: "清洗强度", icon: mdiSwapHorizontal },
      { type: "sel", key: "selWashPos", label: "清洗位置", icon: mdiOrnamentVariant },
      { type: "btn", key: "nozzle", label: "喷嘴清洗", icon: mdiSprayBottle }
    ] }
  ] },
  { label: "烘干", groups: [
    { label: "烘干模式", rows: [
      { type: "btn", key: "dry", label: "暖风烘干", icon: mdiFan, mode: "暖风烘干中" },
      { type: "btn", key: "washDry", label: "清洗后烘干", icon: mdiWeatherWindy, mode: "清洗后烘干中" },
      { type: "btn", key: "moveDry", label: "移动烘干", icon: mdiFanChevronUp, mode: "移动烘干中" }
    ] },
    { label: "烘干参数", rows: [
      { type: "sel", key: "selDryTemp", label: "烘干风温", icon: mdiThermometer },
      { type: "sel", key: "selDryLevel", label: "烘干强度", icon: mdiFan },
      { type: "sel", key: "selDryPos", label: "烘干位置", icon: mdiOrnamentVariant },
      { type: "sw", key: "dryFlush", label: "烘干前冲水", icon: mdiWaterSync }
    ] }
  ] },
  { label: "设置", groups: [
    { label: "自动化", rows: [
      { type: "sw", key: "autoFoam", label: "自动发泡", icon: mdiBottleSodaOutline },
      { type: "sw", key: "preFlush", label: "自动润圈", icon: mdiCircleOutline },
      { type: "sw", key: "autoTemp", label: "四季温感", icon: mdiThermometerAuto },
      { type: "sw", key: "smartFlush", label: "智慧冲", icon: mdiLightningBoltOutline },
      { type: "sw", key: "eco", label: "节电模式", icon: mdiLeaf },
      { type: "sw", key: "deo", label: "自动除臭", icon: mdiAirPurifier }
    ] },
    { label: "感应与联动", rows: [
      { type: "sel", key: "selOffSeat", label: "离座关盖冲水", icon: mdiHomeAutomation },
      { type: "sel", key: "selRadar", label: "微波感应距离", icon: mdiOrnamentVariant },
      { type: "sel", key: "selDeoLevel", label: "自动除臭强度", icon: mdiAirPurifier }
    ] },
    { label: "清洁与状态", rows: [
      { type: "sw", key: "uv", label: "陶瓷内杀菌", icon: mdiShimmer },
      { type: "sw", key: "autoClean", label: "陶瓷内自洁", icon: mdiShieldCheckOutline },
      { type: "sw", key: "knobLight", label: "旋钮灯光", icon: mdiLightbulbOutline },
      { type: "btn", key: "selfClean", label: "自清洁", icon: mdiBroom },
      { type: "meta", key: "foamState", label: "泡沫盾状态", icon: mdiShieldCheckOutline },
      { type: "meta", key: "filterLife", label: "滤芯剩余寿命", icon: mdiFilterOutline },
      { type: "meta", key: "gwStatus", label: "网关连接状态", icon: mdiBluetooth }
    ] }
  ] }
];

function swHtml(keyAttr) {
  return '<span class="sw" data-sw-el="' + keyAttr + '"><span class="knob"></span></span>';
}
function rowsHtml(rows, groupIdx) {
  return '<div class="rows">' + rows.map((r, i) => {
    const domKey = r.key + "_" + groupIdx + "_" + i;
    if (r.type === "sw") {
      return '<div class="row" role="switch" tabindex="0" data-kind="sw" data-key="' + r.key + '" aria-label="' + r.label + '">' +
        '<div class="row-left"><span class="row-icon">' + SVG(r.icon) + '</span><span class="row-title">' + r.label + '</span></div>' +
        '<div class="row-right">' + swHtml(domKey) + '</div></div>';
    }
    if (r.type === "sel") {
      const swDot = r.swatch ? '<span class="mini-dot" data-swatch="' + r.key + '"></span>' : "";
      return '<button class="row" type="button" data-kind="sel" data-key="' + r.key + '" aria-haspopup="menu" aria-label="' + r.label + '">' +
        '<div class="row-left"><span class="row-icon">' + SVG(r.icon) + '</span><span class="row-title">' + r.label + '</span></div>' +
        '<div class="row-right">' + swDot + '<span class="val-text" data-val="' + r.key + '"></span><span class="chev">' + SVG(mdiChevronRight, 16) + '</span></div></button>';
    }
    if (r.type === "btn") {
      return '<button class="row" type="button" data-kind="btn" data-key="' + r.key + '"' + (r.mode ? ' data-mode="' + r.mode + '"' : "") + '>' +
        '<div class="row-left"><span class="row-icon">' + SVG(r.icon) + '</span><span class="row-title">' + r.label + '</span></div>' +
        '<div class="row-right"><span class="act-hint">' + (r.mode ? "启动" : "") + '</span>' + (!r.mode ? '<span class="chev">' + SVG(mdiChevronRight, 16) + '</span>' : "") + '</div></button>';
    }
    return '<div class="row" data-kind="meta" data-key="' + r.key + '">' +
      '<div class="row-left"><span class="row-icon">' + SVG(r.icon) + '</span><span class="row-title">' + r.label + '</span></div>' +
      '<div class="row-right"><span class="val-text" data-meta="' + r.key + '"></span></div></div>';
  }).join("") + "</div>";
}
class ToiletCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._built = false;
    this._tabIdx = 0;
    this._figKey = "";
    this._openPop = null;
    this._cleanups = [];
    this._knobCache = new Map();
    this._outsideHandler = (ev) => {
      if (!this._openPop) return;
      const path = ev.composedPath ? ev.composedPath() : [];
      const pop = this.shadowRoot.getElementById("popover");
      if (pop && !path.includes(pop)) this._closePopover();
    };
  }
  setConfig(config) { this._config = config || {}; }
  getCardSize() { return 11; }
  static getStubConfig() { return {}; }
  get hass() { return this._hass; }
  set hass(h) {
    this._hass = h;
    if (!this._built) this._build();
    this._update();
  }
  connectedCallback() { if (this._built) this._bindMotionAndPlugins(); }
  disconnectedCallback() {
    this._teardownPlugins();
    document.removeEventListener("pointerdown", this._outsideHandler, true);
    if (this._ro) this._ro.disconnect();
  }
  _baseUrl() {
    const b = (this._config && this._config.image_base) || "/local/jzz_toilet";
    return b.replace(/\/$/, "");
  }
  _detectDark() {
    if (this._config && typeof this._config.dark_mode === "boolean") return this._config.dark_mode;
    try {
      const st = getComputedStyle(document.documentElement);
      const bg = st.getPropertyValue("--card-background-color") || st.getPropertyValue("--primary-background-color") || "";
      const m = bg.match(/(\d+)[,\s]+(\d+)[,\s]+(\d+)/);
      if (m) return (0.299 * +m[1] + 0.587 * +m[2] + 0.114 * +m[3]) / 255 < 0.5;
      if (this._hass && this._hass.themes && typeof this._hass.themes.darkMode === "boolean") return this._hass.themes.darkMode;
    } catch (e) {}
    return true;
  }

  _build() {
    this._built = true;
    const style = document.createElement("style");
    style.textContent = tokensCss + "\n" + sonnerCss;
    this.shadowRoot.appendChild(style);
    const base = this._baseUrl();
    const figs = ["closed", "lid", "open", "washing", "foam"].map(k =>
      '<img class="fig' + (k === "closed" ? " active" : "") + '" data-fig="' + k + '" src="' + base + "/img/" + k + '.webp?v=3.0.3" alt="" />'
    ).join("");

    const tabBtns = TABS.map((t, i) => '<button class="tab-btn' + (i === 0 ? " active" : "") + '" role="tab" data-tab-idx="' + i + '" aria-selected="' + (i === 0) + '">' + t.label + "</button>").join("");
    const slides = TABS.map((t, ti) => '<section class="embla-slide">' + t.groups.map(g => '<div class="group"><div class="group-label">' + g.label + "</div>" + rowsHtml(g.rows, ti) + "</div>").join("") + "</section>").join("");

    const H = [];
    H.push('<div class="panel">');
    H.push('  <div class="topbar">');
    H.push('    <div class="brand-line"><span class="brand-name">黑鲸 Ultra</span><span class="status-dot" id="gw-dot"></span></div>');
    H.push('    <div class="top-actions">');
    H.push('      <button class="icon-btn" id="btn-amb" aria-label="氛围灯" title="氛围灯">' + SVG(mdiPaletteOutline, 18) + '</button>');
    H.push('      <button class="icon-btn" id="btn-more" aria-label="更多控制" title="更多控制">' + SVG(mdiDotsHorizontal, 18) + '</button>');
    H.push('    </div>');
    H.push('  </div>');
    H.push('  <section class="hero">');
    H.push('    <div class="stage"><div class="floor-glow" id="floor-glow"></div><div class="figs" id="figs">' + figs + '</div></div>');
    H.push('    <div class="state-wrap">');
    H.push('      <h1 class="state-title" id="state-title">空闲</h1>');
    H.push('      <div class="state-meta"><span>座温</span><number-flow id="temp-flow"></number-flow><span class="sep">·</span><span id="seat-txt">未落座</span></div>');
    H.push('    </div>');
    H.push('  </section>');
    H.push('  <div class="primary-row" data-press-group>');
    H.push('    <button class="pa" data-pa="foam">' + SVG(mdiBottleSodaOutline, 21) + '<span>泡沫盾</span></button>');
    H.push('    <button class="pa primary" data-pa="bigFlush">' + SVG(mdiWavesArrowUp, 21) + '<span>大冲</span></button>');
    H.push('    <button class="pa" data-pa="smallFlush">' + SVG(mdiWaterOutline, 21) + '<span>小冲</span></button>');
    H.push('    <button class="pa" data-pa="hipWash">' + SVG(mdiShowerHead, 21) + '<span>臀洗</span></button>');
    H.push('    <button class="pa danger" data-pa="stop">' + SVG(mdiStopCircleOutline, 21) + '<span>停止</span></button>');
    H.push('  </div>');
    H.push('  <div class="tabs-bar" id="tabs-bar" role="tablist">' + tabBtns + '<div class="tab-underline" id="tab-underline"></div></div>');
    H.push('  <div class="embla" id="embla"><div class="embla-container">' + slides + '</div></div>');
    H.push('  <div class="foot-meta"><span id="foot-left">滤芯 5 个月</span><span class="right" id="foot-right"></span></div>');
    H.push('</div>');
    H.push('<ol id="sonner-root" position="bottom-center" theme="dark" max-toasts="2" duration="2200"></ol>');
    H.push('<div class="popover" id="popover" role="menu" style="display:none"></div>');

    const holder = document.createElement("div");
    holder.innerHTML = H.join("\n");
    while (holder.firstChild) this.shadowRoot.appendChild(holder.firstChild);

    this._root = this.shadowRoot;
    this._tempFlow = this.shadowRoot.getElementById("temp-flow");
    if (this._tempFlow) {
      try { this._tempFlow.numberSuffix = "℃"; } catch (e) {}
    }
    this.shadowRoot.addEventListener("click", (ev) => this._onClick(ev));
    this.shadowRoot.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter" || ev.key === " ") {
        const kind = ev.target && ev.target.getAttribute && ev.target.getAttribute("data-kind");
        if (kind === "sw") { ev.preventDefault(); this._toggle(E[ev.target.getAttribute("data-key")], ev.target.getAttribute("data-key")); }
      } else if (ev.key === "Escape") this._closePopover();
    });
    document.addEventListener("pointerdown", this._outsideHandler, true);
    if (window.ResizeObserver) {
      this._ro = new ResizeObserver(() => this._syncMetrics(false));
      this._ro.observe(this);
    }
    this.classList.toggle("dark", this._detectDark());
    const dk0 = this._detectDark();
    this._accentColor = dk0 ? "#F2F2F0" : "#18181B";
    this._offColor = dk0 ? "rgba(242,242,240,0.16)" : "rgba(24,24,27,0.16)";
    this._bindMotionAndPlugins();
  }

  _bindMotionAndPlugins() {
    if (this._pluginsBound) return;
    this._pluginsBound = true;
    const root = this.shadowRoot;
    try {
      const ol = root.getElementById("sonner-root");
      ol.setAttribute("theme", this._detectDark() ? "dark" : "light");
      this._toastApi = createToaster(ol, { position: "bottom-center", duration: 2200, maxToasts: 2 });
    } catch (e) { this._toastApi = null; }
    try {
      this._embla = EmblaCarousel(root.getElementById("embla"), { loop: false, align: "start", containScroll: false, duration: 30 });
      this._embla.on("select", () => this._setTab(this._embla.selectedScrollSnap(), false));
      this._embla.on("reInit", () => this._syncMetrics(false));
    } catch (e) { this._embla = null; }
    this._cleanups.push(
      press(root.querySelector("[data-press-group]"), (event) => {
        const el = event.target && event.target.closest ? event.target.closest(".pa") : null;
        if (!el) return;
        animate(el, { scale: 0.96 }, SPRING.light);
        return () => animate(el, { scale: 1 }, SPRING.light);
      })
    );
    this._syncMetrics(false);
    requestAnimationFrame(() => this._syncMetrics(false));
  }

  _teardownPlugins() {
    if (this._embla) { try { this._embla.destroy(); } catch (e) {} this._embla = null; }
    if (this._toastApi) { try { this._toastApi.destroy(); } catch (e) {} this._toastApi = null; }
    for (const fn of this._cleanups) { try { fn(); } catch (e) {} }
    this._cleanups = [];
    this._pluginsBound = false;
  }

  _syncMetrics(animateIt = true) {
    if (!this._root) return;
    const tabs = Array.from(this._root.querySelectorAll(".tab-btn"));
    const activeBtn = tabs[this._tabIdx];
    const bar = this._root.getElementById("tabs-bar");
    const ul = this._root.getElementById("tab-underline");
    if (activeBtn && bar && ul) {
      const r = activeBtn.getBoundingClientRect();
      const br = bar.getBoundingClientRect();
      const x = r.left - br.left;
      const w = r.width;
      if (animateIt) animate(ul, { x, width: w }, SPRING.medium);
      else { ul.style.width = w + "px"; ul.style.transform = "translateX(" + x + "px)"; }
    }
    const slides = this._root.querySelectorAll(".embla-slide");
    const cur = slides[this._tabIdx];
    const emblaEl = this._root.getElementById("embla");
    if (cur && emblaEl) {
      const h = Math.ceil(cur.getBoundingClientRect().height);
      if (h > 10 && emblaEl._curH !== h) {
        emblaEl._curH = h;
        if (animateIt && this._pluginsBound) animate(emblaEl, { height: h }, SPRING.medium);
        else emblaEl.style.height = h + "px";
      }
    }
  }

  _setTab(idx, scrollEmbla = true) {
    this._tabIdx = idx;
    this._closePopover();
    this._root.querySelectorAll(".tab-btn").forEach((t, i) => {
      t.classList.toggle("active", i === idx);
      t.setAttribute("aria-selected", i === idx ? "true" : "false");
    });
    this._syncMetrics(true);
    if (scrollEmbla && this._embla) this._embla.scrollTo(idx);
  }
  _onClick(ev) {
    const path = ev.composedPath ? ev.composedPath() : [];
    const optEl = path.find(n => n && n.hasAttribute && n.hasAttribute("data-pop-opt"));
    if (optEl) {
      const key = optEl.getAttribute("data-pop-key");
      const val = optEl.getAttribute("data-pop-opt");
      this._select(E[key], val, this._labelOf(key));
      this._closePopover();
      return;
    }
    const moreSw = path.find(n => n && n.hasAttribute && n.hasAttribute("data-pop-sw"));
    if (moreSw) {
      const key = moreSw.getAttribute("data-pop-sw");
      this._toggle(E[key], key);
      this._renderMoreMenu();
      return;
    }
    const popBox = this.shadowRoot.getElementById("popover");
    if (popBox && path.includes(popBox)) return;
    if (path.some(n => n && n.id === "btn-amb")) { this._openSelectPopover(this.shadowRoot.getElementById("btn-amb"), "selAmb"); return; }
    if (path.some(n => n && n.id === "btn-more")) { this._toggleMoreMenu(this.shadowRoot.getElementById("btn-more")); return; }
    const tabEl = path.find(n => n && n.hasAttribute && n.hasAttribute("data-tab-idx"));
    if (tabEl) { this._setTab(parseInt(tabEl.getAttribute("data-tab-idx"), 10), true); return; }
    const paEl = path.find(n => n && n.hasAttribute && n.hasAttribute("data-pa"));
    if (paEl) { const k = paEl.getAttribute("data-pa"); this._pressButton(k, this._labelOf(k)); return; }
    const row = path.find(n => n && n.hasAttribute && n.hasAttribute("data-kind"));
    if (row) {
      const kind = row.getAttribute("data-kind");
      const key = row.getAttribute("data-key");
      if (kind === "sw") this._toggle(E[key], key);
      else if (kind === "sel") this._openSelectPopover(row, key);
      else if (kind === "btn") this._pressButton(key, this._labelOf(key));
    }
  }

  _labelOf(key) {
    for (const t of TABS) for (const g of t.groups) for (const r of g.rows) if (r.key === key) return r.label;
    const fb = { bigFlush: "大冲", smallFlush: "小冲", stop: "停止", hipWash: "臀洗", foam: "泡沫盾" };
    return fb[key] || key;
  }
  _st(e) { const s = this._hass && this._hass.states && this._hass.states[e]; return s ? s.state : undefined; }
  _on(e) { return this._st(e) === "on"; }

  _call(domain, service, data, msg) {
    if (!this._hass) return;
    try {
      this._hass.callService(domain, service, data).catch((e) => {
        if (this._toastApi) this._toastApi.error("操作未完成", { description: e && e.message ? e.message : String(e) });
      });
    } catch (e) {}
    if (msg && this._toastApi) this._toastApi(msg);
  }
  _toggle(entity, key) {
    const on = this._on(entity);
    this._call("switch", "toggle", { entity_id: entity }, (on ? "已关闭 " : "已开启 ") + this._labelOf(key));
    this._setKnobByKey(key, !on, true);
  }
  _pressButton(key, label) {
    if (key === "foam") { this._call("switch", "turn_on", { entity_id: E.foam }, label + "已触发"); return; }
    this._call("button", "press", { entity_id: E[key] }, label + "已下发");
  }
  _select(entity, option, label) { this._call("select", "select_option", { entity_id: entity, option }, label + " · " + option); }

  _setKnobByKey(key, on, animateIt) {
    const cOn = this._accentColor;
    const cOff = this._offColor;
    this.shadowRoot.querySelectorAll('[data-kind="sw"][data-key="' + key + '"]').forEach(row => {
      const sw = row.querySelector(".sw");
      const knob = row.querySelector(".knob");
      if (!sw || !knob) return;
      sw.classList.toggle("on", on);
      row.setAttribute("aria-checked", on ? "true" : "false");
      sw.style.transition = "none";
      knob.style.transition = "none";
      if (animateIt) {
        animate(knob, { x: on ? 16 : 0 }, SPRING.light);
        animate(sw, { backgroundColor: on ? cOn : cOff }, SPRING.light);
      } else {
        knob.style.transform = "translateX(" + (on ? 16 : 0) + "px)";
        sw.style.backgroundColor = on ? cOn : cOff;
      }
    });
  }

  _positionPopover(anchor) {
    const pop = this.shadowRoot.getElementById("popover");
    pop.style.display = "block";
    this._popAnchor = anchor;
    return computePosition(anchor, pop, {
      strategy: "fixed",
      placement: "bottom-end",
      middleware: [offset(6), flip({ padding: 12 }), shift({ padding: 12 })]
    }).then(({ x, y }) => { pop.style.left = x + "px"; pop.style.top = y + "px"; });
  }
  _animatePopIn() {
    animate(this.shadowRoot.getElementById("popover"), { opacity: [0, 1], scale: [0.96, 1], y: [-4, 0] }, SPRING.medium);
  }
  _openSelectPopover(anchor, key) {
    if (this._openPop === key) { this._closePopover(); return; }
    const cur = this._st(E[key]);
    const opts = SELECT_OPTS[key] || [];
    const isAmb = key === "selAmb";
    const pop = this.shadowRoot.getElementById("popover");
    pop.innerHTML = '<div class="pop-header">' + this._labelOf(key) + '</div>' + opts.map(o => {
      const selected = o === cur;
      const dot = isAmb ? '<span class="mini-dot" style="width:10px;height:10px;border-radius:50%;background:' + (AMB_SWATCH[o] || "#999") + ';margin-right:8px"></span>' : "";
      return '<button class="pop-item' + (selected ? " selected" : "") + '" data-pop-key="' + key + '" data-pop-opt="' + o + '" role="menuitemradio" aria-checked="' + selected + '">' +
        '<span style="display:inline-flex;align-items:center">' + dot + "<span>" + o + '</span></span>' +
        '<span class="check">' + (selected ? SVG(mdiCheck, 15) : "") + "</span></button>";
    }).join("");
    this._openPop = key;
    this._positionPopover(anchor).then(() => this._animatePopIn());
  }
  _renderMoreMenu() {
    const pop = this.shadowRoot.getElementById("popover");
    const items = [
      { key: "knobLight", label: "旋钮灯光", icon: mdiLightbulbOutline },
      { key: "smartFlush", label: "智慧冲", icon: mdiLightningBoltOutline },
      { key: "uv", label: "陶瓷内杀菌", icon: mdiShimmer },
      { key: "autoClean", label: "陶瓷内自洁", icon: mdiShieldCheckOutline }
    ];
    pop.innerHTML = '<div class="pop-header">常用快捷开关</div>' + items.map(it => {
      const on = this._on(E[it.key]);
      return '<button class="pop-item" data-pop-sw="' + it.key + '">' +
        '<span style="display:inline-flex;align-items:center;gap:10px">' + SVG(it.icon, 16) + "<span>" + it.label + "</span></span>" +
        '<span class="mini-dot" style="width:6px;height:6px;background:' + (on ? "var(--status-on)" : "var(--switch-off)") + '"></span></button>';
    }).join("");
  }
  _toggleMoreMenu(anchor) {
    if (this._openPop === "__more") { this._closePopover(); return; }
    this._renderMoreMenu();
    this._openPop = "__more";
    this._positionPopover(anchor).then(() => this._animatePopIn());
  }
  _closePopover() {
    if (!this._openPop || !this._root) return;
    this._openPop = null;
    this._popAnchor = null;
    this.shadowRoot.getElementById("popover").style.display = "none";
  }

  _update() {
    if (!this._root) return;
    const dark = this._detectDark();
    this.classList.toggle("dark", dark);
    this._accentColor = dark ? "#F2F2F0" : "#18181B";
    this._offColor = dark ? "rgba(242,242,240,0.16)" : "rgba(24,24,27,0.16)";
    const st = (e) => this._st(e);
    const on = (e) => this._on(e);
    const gwOn = on(E.gwOnline);
    this.shadowRoot.getElementById("gw-dot").classList.toggle("on", gwOn);
    const ol = this.shadowRoot.getElementById("sonner-root");
    if (ol && ol.getAttribute("theme") !== (dark ? "dark" : "light")) ol.setAttribute("theme", dark ? "dark" : "light");
    const work = st(E.workStatus) || "空闲";
    this.shadowRoot.getElementById("state-title").textContent = work;
    const tv = parseFloat(st(E.seatTempVal));
    const tInt = isNaN(tv) ? 30 : Math.round(tv);
    if (this._tempFlow && tInt !== this._lastTemp) { this._lastTemp = tInt; this._tempFlow.update(tInt); }
    this.shadowRoot.getElementById("seat-txt").textContent = on(E.seated) ? "已落座" : "未落座";
    const amb = st(E.selAmb) || "关闭";
    const glow = this.shadowRoot.getElementById("floor-glow");
    glow.style.backgroundColor = AMB_SWATCH[amb] || "#999";
    glow.style.opacity = amb === "关闭" ? "0" : (dark ? "0.26" : "0.32");
    const washModes = ["臀洗中", "妇洗中", "童洗中", "脉冲洗中", "移动清洗中", "冷热按摩中"];
    let figKey = "closed";
    if (washModes.includes(work) || work === "喷嘴清洗中") figKey = "washing";
    else if (on(E.lid) && on(E.ring)) figKey = "open";
    else if (on(E.lid) || on(E.ring)) figKey = "lid";
    else if (on(E.foam)) figKey = "foam";
    if (figKey !== this._figKey) {
      const prev = this._figKey;
      this._figKey = figKey;
      this.shadowRoot.querySelectorAll(".fig").forEach(im => {
        const k = im.getAttribute("data-fig");
        if (k === figKey) {
          im.classList.add("active");
          if (this._pluginsBound && prev) { animate(im, { opacity: 1 }, { ...SPRING.heavy, duration: undefined }); animate(im, { scale: [1.018, 1] }, SPRING.heavy); }
          else { im.style.opacity = '1'; im.style.transform = 'none'; }
        } else if (k === prev || im.classList.contains("active")) {
          im.classList.remove("active");
          if (this._pluginsBound && prev) animate(im, { opacity: 0 }, SPRING.heavy);
          else im.style.opacity = '0';
        }
      });
    }
    this.shadowRoot.querySelectorAll('[data-kind="sw"]').forEach(row => {
      const key = row.getAttribute("data-key");
      this._setKnobByKey(key, on(E[key]), this._knobCache.has(key));
      this._knobCache.set(key, on(E[key]));
    });
    this.shadowRoot.querySelectorAll("[data-val]").forEach(el => { el.textContent = st(E[el.getAttribute("data-val")]) || "—"; });
    this.shadowRoot.querySelectorAll("[data-swatch]").forEach(el => { el.style.background = AMB_SWATCH[amb] || "#999"; });
    this.shadowRoot.querySelectorAll('[data-kind="btn"][data-mode]').forEach(row => {
      const active = work === row.getAttribute("data-mode");
      const hint = row.querySelector(".act-hint");
      const title = row.querySelector(".row-title");
      if (hint) { hint.textContent = active ? "运行中" : "启动"; hint.style.color = active ? "var(--status-on)" : ""; }
      if (title) title.style.fontWeight = active ? "500" : "400";
    });
    this.shadowRoot.querySelectorAll("[data-meta]").forEach(el => {
      const k = el.getAttribute("data-meta");
      if (k === "filterLife") el.textContent = (st(E.filterLife) || "5") + " 个月";
      else if (k === "gwStatus") el.textContent = gwOn ? "已连接" : (st(E.gwStatus) || "未连接");
      else if (k === "foamState") el.textContent = on(E.foamState) ? "充足" : "正常";
    });
    const fl = st(E.filterLife) || "5";
    this.shadowRoot.getElementById("foot-left").textContent = "滤芯 " + fl + " 个月";
    this.shadowRoot.getElementById("foot-right").textContent = gwOn ? "网关在线" : "网关离线";
    this._syncMetrics(false);
  }
}

if (!customElements.get("toilet-card")) customElements.define("toilet-card", ToiletCard);
window.customCards = window.customCards || [];
if (!window.customCards.some(c => c.type === "toilet-card")) {
  window.customCards.push({ type: "toilet-card", name: "京东京造 黑鲸 Ultra", description: "极简交互面板 · 弹簧物理动效", preview: true });
}