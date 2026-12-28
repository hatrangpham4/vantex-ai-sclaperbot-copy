const screen = document.querySelector(".access-screen");
const themeToggle = document.querySelector(".access-theme-toggle");
const accessCode = document.querySelector("#access-code");
const revealButton = document.querySelector(".reveal-code");
const submitButton = document.querySelector("#access-submit");
const accessForm = document.querySelector("#vantex-access-code-form");
const feedback = document.querySelector("#access-feedback");
const guide = document.querySelector("#platform-guide");
const guidePlatform = document.querySelector("#guide-platform");
const brokerSelect = document.querySelector("#broker");
const serverSelect = document.querySelector("#server-name");
const manualServerWrap = document.querySelector("#manual-server-wrap");
const manualServerInput = document.querySelector("#server-name-manual");
const brokerTrigger = document.querySelector("#broker-trigger");
const brokerPopover = document.querySelector("#broker-popover");
const brokerSearch = document.querySelector("#broker-search");
const brokerOptionsList = document.querySelector("#broker-options");
const selectedBrokerMark = document.querySelector("#broker-selected-mark");
const selectedBrokerLabel = document.querySelector("#broker-selected-label");
let verificationInProgress = false;

const BROKER_OPTIONS = [
  ["aac", "AAC"],
  ["activities", "Activities"],
  ["acf-securities", "ACF securities"],
  ["acg", "ACG"],
  ["acy", "ACY"],
  ["acg-securities", "ACG securities"],
  ["alchemy-markets", "Alchemy Markets"],
  ["alpari", "Alpari"],
  ["altmarkets", "AltMarkets"],
  ["anzo-capital", "Anzo Capital"],
  ["askmarkets", "AskMarkets"],
  ["axi", "Axi"],
  ["admirals", "Admirals"],
  ["avatrade", "AvaTrade"],
  ["bdswiss", "BDSwiss"],
  ["blackbull-markets", "BlackBull Markets"],
  ["blueberry-markets", "Blueberry Markets"],
  ["capital-com", "Capital.com"],
  ["cfd-index", "CFD index"],
  ["cmc-markets", "CMC Markets"],
  ["delco", "Delco"],
  ["dukascopy", "Dukascopy"],
  ["easy-markets", "Easy Markets"],
  ["eightcap", "Eightcap"],
  ["enante", "Erante"],
  ["ero", "eroio"],
  ["exness", "Exness"],
  ["express", "Express"],
  ["fxcm", "FXCM"],
  ["fbs", "FBS"],
  ["fbs-markets-inc", "FBS Markets Inc."],
  ["forex-com", "FOREX.com"],
  ["forexcom", "Forex.com"],
  ["fp-markets", "FP Markets"],
  ["ftmo", "FTMO"],
  ["fxpro", "FxPro"],
  ["fxtm", "FXTM"],
  ["global-prime", "Global Prime"],
  ["go-markets", "GO Markets"],
  ["hfm", "HFM"],
  ["heritage-markets", "Heritage Markets"],
  ["headway", "Headway"],
  ["hifm", "HIFM"],
  ["ic-markets", "IC Markets"],
  ["ic-markets-sc-mt5", "IC Markets (SC) MT5"],
  ["ic-trading", "IC Trading"],
  ["ig", "IG"],
  ["instaforex", "InstaForex"],
  ["irafx", "iRafx"],
  ["ironfx", "IronFX"],
  ["iux", "IUX"],
  ["just-markets", "JustMarkets"],
  ["litefinance", "LiteFinance"],
  ["lmax", "LMAX"],
  ["m4-markets", "M4Markets"],
  ["mmarkets", "MMarkets"],
  ["moneta-markets", "Moneta Markets"],
  ["monex", "Monex"],
  ["multibank-group", "MultiBank Group"],
  ["nexo", "Nexo"],
  ["oanda", "OANDA"],
  ["octa", "Octa"],
  ["opofinance", "Opofinance"],
  ["pepperstone", "Pepperstone"],
  ["plus500", "Plus500"],
  ["primexbt", "PrimeXBT"],
  ["pu-prime", "PU Prime"],
  ["purple-trading", "Purple Trading"],
  ["roboforex", "RoboForex"],
  ["saxo", "Saxo"],
  ["scope-markets", "Scope Markets"],
  ["skilling", "Skilling"],
  ["spreadex", "Spreadex"],
  ["startrader", "STARTRADER"],
  ["swissquote", "Swissquote"],
  ["tastyfx", "tastyfx"],
  ["taurex", "Taurex"],
  ["thinkmarkets", "ThinkMarkets"],
  ["tickmill", "Tickmill"],
  ["tmgm", "TMGM"],
  ["trade-nation", "Trade Nation"],
  ["trading212", "Trading 212"],
  ["trading-com", "Trading.com"],
  ["ultima-markets", "Ultima Markets"],
  ["valetax", "Valetax"],
  ["valutrades", "Valutrades"],
  ["vantage", "Vantage"],
  ["vt-markets", "VT Markets"],
  ["weltrade", "Weltrade"],
  ["windsor-brokers", "Windsor Brokers"],
  ["xm", "XM"],
  ["xtb", "XTB"],
  ["zerodha", "Zerodha"],
  ["other", "Other broker"],
];

const BROKER_ICON_PATHS = {
  activities: "/broker-logos/activities.svg",
  "acf-securities": "/broker-logos/acf-securities.svg",
  aac: "/broker-logos/aac.png",
  acg: "/broker-logos/acg.png",
  "acg-securities": "/broker-logos/acg-securities.png",
  acy: "/broker-logos/acy.png",
  admirals: "/broker-logos/admirals.png",
  "alchemy-markets": "/broker-logos/alchemy-markets.png",
  alpari: "/broker-logos/alpari.png",
  altmarkets: "/broker-logos/altmarkets.svg",
  "anzo-capital": "/broker-logos/anzo-capital.png",
  askmarkets: "/broker-logos/askmarkets.png",
  avatrade: "/broker-logos/avatrade.png",
  axi: "/broker-logos/axi.png",
  bdswiss: "/broker-logos/bdswiss.png",
  "blackbull-markets": "/broker-logos/blackbull-markets.png",
  "blueberry-markets": "/broker-logos/blueberry-markets.png",
  "capital-com": "/broker-logos/capital-com.png",
  "cfd-index": "/broker-logos/cfd-index.png",
  "cmc-markets": "/broker-logos/cmc-markets.png",
  delco: "/broker-logos/delco.svg",
  dukascopy: "/broker-logos/dukascopy.png",
  "easy-markets": "/broker-logos/easy-markets.png",
  eightcap: "/broker-logos/eightcap.png",
  enante: "/broker-logos/enante.png",
  ero: "/broker-logos/ero.svg",
  exness: "/broker-logos/exness.png",
  express: "/broker-logos/express.png",
  fxcm: "/broker-logos/fxcm.png",
  fbs: "/fbs-menu-logo.png",
  "fbs-markets-inc": "/broker-logos/fbs-markets-inc.png",
  "forex-com": "/broker-logos/forex-com.png",
  forexcom: "/broker-logos/forexcom.png",
  "fp-markets": "/broker-logos/fp-markets.png",
  fxpro: "/broker-logos/fxpro.png",
  fxtm: "/broker-logos/fxtm.png",
  "global-prime": "/broker-logos/global-prime.png",
  "go-markets": "/broker-logos/go-markets.png",
  headway: "/broker-logos/headway.png",
  "heritage-markets": "/broker-logos/heritage-markets.png",
  hfm: "/broker-logos/hfm.png",
  hifm: "/broker-logos/hifm.png",
  "ic-markets": "/broker-logos/ic-markets.png",
  "ic-markets-sc-mt5": "/broker-logos/ic-markets-sc-mt5.png",
  "ic-trading": "/broker-logos/ic-trading.png",
  ig: "/broker-logos/ig.png",
  instaforex: "/broker-logos/instaforex.png",
  irafx: "/broker-logos/irafx.svg",
  ironfx: "/broker-logos/ironfx.svg",
  iux: "/broker-logos/iux.svg",
  "just-markets": "/broker-logos/just-markets.png",
  litefinance: "/broker-logos/litefinance.png",
  lmax: "/broker-logos/lmax.png",
  "m4-markets": "/broker-logos/m4-markets.png",
  mmarkets: "/broker-logos/mmarkets.png",
  "moneta-markets": "/broker-logos/moneta-markets.png",
  monex: "/broker-logos/monex.png",
  "multibank-group": "/broker-logos/multibank-group.png",
  nexo: "/broker-logos/nexo.png",
  oanda: "/broker-logos/oanda.png",
  octa: "/broker-logos/octa.png",
  opofinance: "/broker-logos/opofinance.png",
  pepperstone: "/broker-logos/pepperstone.png",
  plus500: "/broker-logos/plus500.png",
  primexbt: "/broker-logos/primexbt.png",
  "pu-prime": "/broker-logos/pu-prime.png",
  "purple-trading": "/broker-logos/purple-trading.png",
  roboforex: "/broker-logos/roboforex.png",
  saxo: "/broker-logos/saxo.png",
  "scope-markets": "/broker-logos/scope-markets.png",
  skilling: "/broker-logos/skilling.png",
  spreadex: "/broker-logos/spreadex.png",
  startrader: "/broker-logos/startrader.png",
  swissquote: "/broker-logos/swissquote.png",
  tastyfx: "/broker-logos/tastyfx.png",
  taurex: "/broker-logos/taurex.png",
  thinkmarkets: "/broker-logos/thinkmarkets.png",
  tickmill: "/broker-logos/tickmill.png",
  tmgm: "/broker-logos/tmgm.png",
  "trade-nation": "/broker-logos/trade-nation.png",
  trading212: "/broker-logos/trading212.png",
  "trading-com": "/broker-logos/trading-com.png",
  "ultima-markets": "/broker-logos/ultima-markets.png",
  valetax: "/broker-logos/valetax.png",
  valutrades: "/broker-logos/valutrades.png",
  vantage: "/broker-logos/vantage.png",
  ftmo: "/broker-logos/ftmo.png",
  "vt-markets": "/broker-logos/vt-markets.png",
  weltrade: "/broker-logos/weltrade.png",
  "windsor-brokers": "/broker-logos/windsor-brokers.png",
  xm: "/broker-logos/xm.png",
  xtb: "/broker-logos/xtb.png",
  zerodha: "/broker-logos/zerodha.png",
};

function createBuildingMark() {
  const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  icon.setAttribute("viewBox", "0 0 24 24");
  icon.setAttribute("aria-hidden", "true");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", "M4 21V5l8-3 8 3v16M2 21h20M8 8h1m6 0h1M8 12h1m6 0h1M10 21v-5h4v5");
  path.setAttribute("fill", "none");
  path.setAttribute("stroke", "currentColor");
  path.setAttribute("stroke-width", "1.7");
  path.setAttribute("stroke-linecap", "round");
  path.setAttribute("stroke-linejoin", "round");
  icon.append(path);
  return icon;
}

function createBrokerMark(broker) {
  const mark = document.createElement("span");
  mark.className = "broker-mark";
  const logoPath = BROKER_ICON_PATHS[broker.value];
  const fallback = createBuildingMark();
  fallback.classList.add("broker-mark-fallback");
  mark.append(fallback);

  if (logoPath) {
    const image = document.createElement("img");
    image.alt = "";
    image.dataset.src = logoPath;
    image.addEventListener("load", () => {
      fallback.hidden = true;
    });
    image.addEventListener("error", () => {
      image.remove();
    });
    mark.append(image);
  }

  return mark;
}

function loadBrokerLogo(image) {
  if (!image.src && image.dataset.src) image.src = image.dataset.src;
}

function updateSelectedBroker(value, notifyChange = true) {
  const broker = BROKER_OPTIONS.find(([brokerValue]) => brokerValue === value);
  if (!broker) return;

  brokerSelect.value = value;
  selectedBrokerLabel.textContent = broker[1];
  const selectedMark = createBrokerMark({ value });
  selectedBrokerMark.replaceChildren(selectedMark);
  const selectedImage = selectedMark.querySelector("img");
  if (selectedImage) loadBrokerLogo(selectedImage);

  for (const option of brokerOptionsList.querySelectorAll('[role="option"]')) {
    const selected = option.dataset.value === value;
    option.setAttribute("aria-selected", String(selected));
  }

  if (notifyChange) {
    brokerSelect.dispatchEvent(new Event("change", { bubbles: true }));
  }
}

function filterBrokerOptions() {
  const query = brokerSearch.value.trim().toLocaleLowerCase();
  for (const option of brokerOptionsList.querySelectorAll('[role="option"]')) {
    option.hidden = !option.dataset.label.toLocaleLowerCase().includes(query);
  }
}

function closeBrokerPicker(returnFocus = false) {
  brokerPopover.hidden = true;
  brokerTrigger.setAttribute("aria-expanded", "false");
  if (returnFocus) brokerTrigger.focus();
}

function openBrokerPicker() {
  brokerPopover.hidden = false;
  brokerTrigger.setAttribute("aria-expanded", "true");
  brokerSearch.value = "";
  filterBrokerOptions();
  brokerSearch.focus();
}

const brokerLogoObserver = new IntersectionObserver((entries, observer) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    loadBrokerLogo(entry.target);
    observer.unobserve(entry.target);
  }
}, { root: brokerOptionsList, rootMargin: "32px" });

for (const [value, label] of BROKER_OPTIONS) {
  const option = document.createElement("div");
  option.className = "broker-option";
  option.setAttribute("role", "option");
  option.setAttribute("aria-selected", "false");
  option.setAttribute("tabindex", "-1");
  option.dataset.value = value;
  option.dataset.label = label;
  const mark = createBrokerMark({ value });
  option.append(mark);
  const image = mark.querySelector("img");
  if (image) brokerLogoObserver.observe(image);

  const optionLabel = document.createElement("span");
  optionLabel.textContent = label;
  option.append(optionLabel);
  option.addEventListener("click", () => {
    updateSelectedBroker(value);
    closeBrokerPicker(true);
  });
  brokerOptionsList.append(option);
  brokerSelect.add(new Option(label, value));
}

brokerSelect.value = "ftmo";
updateSelectedBroker("ftmo", false);
brokerTrigger.addEventListener("click", () => {
  if (brokerPopover.hidden) openBrokerPicker();
  else closeBrokerPicker();
});
brokerTrigger.addEventListener("keydown", (event) => {
  if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    openBrokerPicker();
  }
});
brokerPopover.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    event.preventDefault();
    closeBrokerPicker(true);
    return;
  }

  if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
  event.preventDefault();
  const visibleOptions = [...brokerOptionsList.querySelectorAll('[role="option"]:not([hidden])')];
  if (!visibleOptions.length) return;

  const focusedIndex = visibleOptions.indexOf(document.activeElement);
  const direction = event.key === "ArrowDown" ? 1 : -1;
  const nextIndex = focusedIndex < 0
    ? (direction > 0 ? 0 : visibleOptions.length - 1)
    : (focusedIndex + direction + visibleOptions.length) % visibleOptions.length;
  visibleOptions[nextIndex].focus();
});
brokerPopover.addEventListener("keydown", (event) => {
  if ((event.key === "Enter" || event.key === " ") && event.target.matches('[role="option"]')) {
    event.preventDefault();
    event.target.click();
  }
});
brokerSearch.addEventListener("input", filterBrokerOptions);
document.addEventListener("click", (event) => {
  if (!brokerPopover.hidden && !event.target.closest(".broker-select")) {
    closeBrokerPicker();
  }
});

const exnessLiveServers = Array.from({ length: 32 }, (_, index) => {
  const suffix = index === 0 ? "" : String(index + 1);
  const value = `Exness-MT5Real${suffix}`;
  return { value, label: `Live — ${value}` };
});
const exnessDemoServers = Array.from({ length: 4 }, (_, index) => {
  const suffix = index === 0 ? "" : String(index + 1);
  const value = `Exness-MT5Trial${suffix}`;
  return { value, label: `Demo — ${value}` };
});
const BROKER_SERVER_PRESETS = {
  admirals: [
    { value: "AdmiralsGroup-Live", label: "Live — AdmiralsGroup-Live" },
    { value: "AdmiralsGroup-Demo", label: "Demo — AdmiralsGroup-Demo" },
  ],
  avatrade: [
    { value: "AvaTrade-MT5 Live", label: "Live — AvaTrade-MT5 Live" },
    { value: "AvaTrade-MT5 Demo", label: "Demo — AvaTrade-MT5 Demo" },
  ],
  dukascopy: [
    { value: "Dukascopy-Live", label: "Live — Dukascopy-Live" },
    { value: "Dukascopy-Demo", label: "Demo — Dukascopy-Demo" },
  ],
  exness: [...exnessLiveServers, ...exnessDemoServers],
  fbs: [
    ...["FBS-Real", ...Array.from({ length: 12 }, (_, index) => `FBS-Real-${index + 1}`)]
      .map((value) => ({ value, label: `Live — ${value}` })),
    { value: "FBS-Demo", label: "Demo — FBS-Demo" },
  ],
  "forex-com": [
    { value: "FOREX.comGlobal-MT5", label: "Live — FOREX.comGlobal-MT5" },
    { value: "FOREX.comGlobal-Demo", label: "Demo — FOREX.comGlobal-Demo" },
  ],
  "fp-markets": [
    { value: "FPMarketsLLC-Live", label: "Live — FPMarketsLLC-Live" },
    { value: "FPMarketsLLC-Demo", label: "Demo — FPMarketsLLC-Demo" },
  ],
  fxpro: [
    { value: "FxPro-MT5", label: "Live — FxPro-MT5" },
    { value: "FxPro-MT5 Demo", label: "Demo — FxPro-MT5 Demo" },
  ],
  fxtm: [
    { value: "ForexTimeFXTM-Live", label: "Live — ForexTimeFXTM-Live" },
    { value: "ForexTimeFXTM-Demo", label: "Demo — ForexTimeFXTM-Demo" },
  ],
  hfm: [
    { value: "HFMarketsGlobal-Live", label: "Live — HFMarketsGlobal-Live" },
    { value: "HFMarketsGlobal-Demo", label: "Demo — HFMarketsGlobal-Demo" },
  ],
  "ic-markets": [
    { value: "ICMarketsSC-MT5-2", label: "Live — ICMarketsSC-MT5-2" },
    { value: "ICMarketsSC-MT5-4", label: "Live — ICMarketsSC-MT5-4" },
    { value: "ICMarketsEU-MT5-1", label: "Live — ICMarketsEU-MT5-1" },
  ],
  instaforex: [
    { value: "InstaForex-Server", label: "Live — InstaForex-Server" },
    { value: "InstaForex-Demo", label: "Demo — InstaForex-Demo" },
  ],
  "just-markets": [
    { value: "JustMarkets-Live", label: "Live — JustMarkets-Live" },
    { value: "JustMarkets-Demo", label: "Demo — JustMarkets-Demo" },
  ],
  litefinance: [
    { value: "LiteFinance-MT5-Live", label: "Live — LiteFinance-MT5-Live" },
    { value: "LiteFinance-MT5-Demo", label: "Demo — LiteFinance-MT5-Demo" },
  ],
  mmarkets: [
    { value: "MMarkets-Live", label: "Live — MMarkets-Live" },
    { value: "MMarkets-Demo", label: "Demo — MMarkets-Demo" },
  ],
  "moneta-markets": [
    { value: "MonetaMarkets-Live", label: "Live — MonetaMarkets-Live" },
    { value: "MonetaMarkets-Demo", label: "Demo — MonetaMarkets-Demo" },
  ],
  oanda: [
    { value: "OANDA-v20-1", label: "Live — OANDA-v20-1" },
    { value: "OANDA-v20-2", label: "Live — OANDA-v20-2" },
    { value: "OANDA-v20-demo-1", label: "Demo — OANDA-v20-demo-1" },
  ],
  octa: [
    { value: "OctaFX-Real", label: "Live — OctaFX-Real" },
    { value: "OctaFX-Demo", label: "Demo — OctaFX-Demo" },
  ],
  pepperstone: [
    { value: "mt5-1.pepperstone.com", label: "Live — mt5-1.pepperstone.com" },
    { value: "mt5-demo01.pepperstone.com", label: "Demo — mt5-demo01.pepperstone.com" },
  ],
  roboforex: [
    { value: "RoboForex-ECN", label: "Live — RoboForex-ECN" },
    { value: "RoboForex-Pro", label: "Live — RoboForex-Pro" },
    { value: "RoboForex-Demo", label: "Demo — RoboForex-Demo" },
  ],
  startrader: [
    { value: "STARTRADERFinancial-Live", label: "Live — STARTRADERFinancial-Live" },
    { value: "STARTRADERFinancial-Live 2", label: "Live — STARTRADERFinancial-Live 2" },
    { value: "STARTRADERFinancial-Live 3", label: "Live — STARTRADERFinancial-Live 3" },
    { value: "STARTRADERFinancial-Demo", label: "Demo — STARTRADERFinancial-Demo" },
  ],
  swissquote: [
    { value: "Swissquote-Live", label: "Live — Swissquote-Live" },
    { value: "Swissquote-Demo", label: "Demo — Swissquote-Demo" },
  ],
  tickmill: [
    { value: "Tickmill-Live", label: "Live — Tickmill-Live" },
    { value: "Tickmill-Demo", label: "Demo — Tickmill-Demo" },
  ],
  "ultima-markets": [
    { value: "UltimaMarkets-Live", label: "Live — UltimaMarkets-Live" },
    { value: "UltimaMarkets-Live 1", label: "Live — UltimaMarkets-Live 1" },
    { value: "UltimaMarkets-Live 2", label: "Live — UltimaMarkets-Live 2" },
    { value: "UltimaMarkets-Demo", label: "Demo — UltimaMarkets-Demo" },
  ],
  vantage: [
    { value: "VantageInternational-Live", label: "Live — VantageInternational-Live" },
    { value: "VantageInternational-Live 2", label: "Live — VantageInternational-Live 2" },
    { value: "VantageInternational-Live 3", label: "Live — VantageInternational-Live 3" },
    { value: "VantageInternational-Live 4", label: "Live — VantageInternational-Live 4" },
    { value: "VantageInternational-Live 5", label: "Live — VantageInternational-Live 5" },
    { value: "VantageInternational-Demo", label: "Demo — VantageInternational-Demo" },
  ],
  weltrade: [
    { value: "Weltrade-Real", label: "Live — Weltrade-Real" },
    { value: "Weltrade-Demo", label: "Demo — Weltrade-Demo" },
  ],
  xm: [
    ...["XMGlobal-MT5", ...Array.from({ length: 6 }, (_, index) => `XMGlobal-MT5 ${index + 2}`), "XMGlobal-MT5 9"]
      .map((value) => ({ value, label: `Live — ${value}` })),
    { value: "XMGlobal-MT5 Demo 2", label: "Demo — XMGlobal-MT5 Demo 2" },
  ],
  xtb: [
    { value: "XTB-Live", label: "Live — XTB-Live" },
    { value: "XTB-Demo", label: "Demo — XTB-Demo" },
  ],
};

function updateServerOptions() {
  const presets = BROKER_SERVER_PRESETS[brokerSelect.value] ?? [];
  serverSelect.replaceChildren(new Option("Select your broker server", ""));
  for (const preset of presets) {
    serverSelect.add(new Option(preset.label, preset.value));
  }
  serverSelect.add(new Option("Enter server manually", "manual"));
  manualServerInput.value = "";
  manualServerWrap.hidden = true;
}

updateServerOptions();
brokerSelect.addEventListener("change", updateServerOptions);
serverSelect.addEventListener("change", () => {
  manualServerWrap.hidden = serverSelect.value !== "manual";
  if (serverSelect.value === "manual") manualServerInput.focus();
});

themeToggle.addEventListener("click", () => {
  const isLight = screen.dataset.theme !== "light";
  screen.dataset.theme = isLight ? "light" : "dark";
  themeToggle.setAttribute("aria-pressed", String(isLight));
  themeToggle.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
});

accessCode.addEventListener("input", () => {
  submitButton.disabled = verificationInProgress || !accessCode.value.trim();
  feedback.textContent = "";
});

revealButton.addEventListener("click", () => {
  const showCode = accessCode.type === "password";
  accessCode.type = showCode ? "text" : "password";
  revealButton.setAttribute("aria-label", showCode ? "Hide access code" : "Show access code");
});

for (const button of document.querySelectorAll(".runtime-options button")) {
  button.addEventListener("click", () => {
    for (const option of document.querySelectorAll(".runtime-options button")) {
      option.setAttribute("aria-pressed", String(option === button));
    }

    const platform = button.dataset.platform;
    if (platform === "windows" || platform === "macos") {
      guidePlatform.textContent = `${platform} SETUP`;
      guide.hidden = false;
      document.querySelector("#close-guide").focus();
    }
  });
}

function closeGuide() {
  guide.hidden = true;
}

document.querySelector("#close-guide").addEventListener("click", closeGuide);
document.querySelector("#guide-done").addEventListener("click", closeGuide);
guide.addEventListener("click", (event) => {
  if (event.target === guide) closeGuide();
});

accessForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (verificationInProgress) return;

  verificationInProgress = true;
  submitButton.disabled = true;
  submitButton.textContent = "Verifying...";
  feedback.textContent = "";

  window.setTimeout(() => {
    feedback.textContent = "That access code is not valid. Check it and try again.";
    submitButton.textContent = "Sign in";
    verificationInProgress = false;
    submitButton.disabled = !accessCode.value.trim();
  }, 700);
});
