import baseline from "./baseline.js";
import bundledVideos from "./videos.js";
import { initHistory } from "./history.js";

const spotLabels = {
  "zh-TW": {
    "gold": "國際現貨金",
    "silver": "國際現貨銀",
    "usd_unit": "美元/盎司"
  },
  "zh-CN": {
    "gold": "国际现货黄金",
    "silver": "国际现货白银",
    "usd_unit": "美元／金衡盎司"
  },
  "en": {
    "gold": "Global spot gold",
    "silver": "Global spot silver",
    "usd_unit": "USD per troy ounce"
  },
  "ar": {
    "gold": "السعر الفوري العالمي للذهب",
    "silver": "السعر الفوري العالمي للفضة",
    "usd_unit": "دولار أمريكي للأونصة الترويسية"
  },
  "hi": {
    "gold": "सोने का वैश्विक हाजिर भाव",
    "silver": "चाँदी का वैश्विक हाजिर भाव",
    "usd_unit": "अमेरिकी डॉलर प्रति ट्रॉय औंस"
  },
  "id": {
    "gold": "Harga spot emas global",
    "silver": "Harga spot perak global",
    "usd_unit": "USD per ons troy"
  },
  "ja": {
    "gold": "金の国際スポット価格",
    "silver": "銀の国際スポット価格",
    "usd_unit": "米ドル／トロイオンス"
  },
  "th": {
    "gold": "ราคาสปอตทองคำโลก",
    "silver": "ราคาสปอตเงินโลก",
    "usd_unit": "ดอลลาร์สหรัฐต่อทรอยออนซ์"
  },
  "tr": {
    "gold": "Küresel spot altın",
    "silver": "Küresel spot gümüş",
    "usd_unit": "Troy ons başına ABD doları"
  },
  "vi": {
    "gold": "Giá vàng giao ngay quốc tế",
    "silver": "Giá bạc giao ngay quốc tế",
    "usd_unit": "USD mỗi ounce troy"
  }
};

const $ = id => document.getElementById(id);
const browserLocale = navigator.language || "zh-TW";
const [language] = browserLocale.split("-");
const spotLocale = language === "zh" ? (/Hans|CN|SG/i.test(browserLocale) ? "zh-CN" : "zh-TW") :
  Object.hasOwn(spotLabels, language) ? language : "zh-TW";
const labels = spotLabels[spotLocale];
for (const metal of ["gold", "silver"]) {
  $(metal + "-heading").lang = spotLocale;
  $(metal + "-heading").dir = spotLocale === "ar" ? "rtl" : "ltr";
  $(metal + "-title").textContent = labels[metal];
  $(metal + "-unit").textContent = labels.usd_unit;
}
const currencies = Object.keys(baseline.FX.rates);
const units = {
  taelCash: { label: "台錢", grams: 3.75 },
  tael: { label: "台兩", grams: 37.5 },
  gram: { label: "公克", grams: 1 },
  ounce: { label: "盎司", grams: 31.1034768 }
};
const endpoints = {
  XAU: "https://api.gold-api.com/price/XAU",
  XAG: "https://api.gold-api.com/price/XAG",
  FX: "https://open.er-api.com/v6/latest/USD"
};

function load(key) {
  try {
    return JSON.parse(localStorage.getItem("goldglance-" + key));
  } catch {
    return null;
  }
}

function save(key, value) {
  try {
    localStorage.setItem("goldglance-" + key, JSON.stringify(value));
  } catch {
    // The current view remains usable if private browsing or storage limits prevent saving.
  }
}

const positive = value => Number.isFinite(value) && value > 0;
const validQuote = (key, entry) => entry && positive(new Date(entry.time).getTime()) &&
  (key === "FX" ? currencies.every(currency => positive(entry.rates?.[currency])) : positive(entry.price));
const savedQuotes = load("quotes");
const quotes = {};
const confirmed = new Set();

for (const key of Object.keys(endpoints)) {
  const saved = savedQuotes?.[key];
  quotes[key] = validQuote(key, saved) && new Date(saved.time) >= new Date(baseline[key].time)
    ? saved : baseline[key];
}

function fillOptions(id, entries) {
  const select = $(id);
  for (const [value, label] of entries) select.add(new Option(label, value));
}

for (const view of ["market", "convert"]) {
  fillOptions(view + "-currency", currencies.map(currency => [currency, currency]));
  fillOptions(view + "-unit", Object.entries(units).map(([key, unit]) => [key, unit.label]));
}

const timestamp = new Intl.DateTimeFormat("zh-TW", {
  timeZone: "Asia/Taipei", year: "numeric", month: "2-digit", day: "2-digit",
  hour: "2-digit", minute: "2-digit", hourCycle: "h23"
});
const priceFormats = Object.fromEntries(currencies.map(currency => [
  currency, new Intl.NumberFormat("zh-TW", {
    style: "currency", currency, currencyDisplay: "symbol",
    minimumFractionDigits: currency === "TWD" || currency === "JPY" ? 0 : 2,
    maximumFractionDigits: currency === "TWD" || currency === "JPY" ? 0 : 2
  })
]));
function formatMoney(amount, currency) {
  const symbol = { TWD: "NT$", USD: "US$" }[currency];
  return priceFormats[currency].formatToParts(amount)
    .map(part => part.type === "currency" && symbol ? symbol : part.value)
    .join("");
}
const quoteSource = key => (confirmed.has(key) ? "已接通" : "快取") +
  " · 更新 " + timestamp.format(new Date(quotes[key].time)) + " · gold-api.com";
const fxSource = () => "匯率 " + (confirmed.has("FX") ? "" : "快取 · ") +
  timestamp.format(new Date(quotes.FX.time)) + " · ExchangeRate-API";

function amount(key, weight, purity, unit, currency) {
  return quotes[key].price * (units[unit].grams / units.ounce.grams) *
    quotes.FX.rates[currency] * weight * purity;
}

function renderConverter() {
  const metal = $("metal").value;
  $("purity-field").hidden = metal === "XAG";
  const purity = metal === "XAG" ? 1 : Number($("purity").value) / 24;
  const currency = $("convert-currency").value;
  const weightField = $("weight");
  const weight = weightField.valueAsNumber;
  const validWeight = positive(weight);
  weightField.setAttribute("aria-invalid", String(!validWeight));
  const computed = amount(metal, weight, purity, $("convert-unit").value, currency);
  $("result").value = !validWeight ? "請輸入大於 0 的重量"
    : Number.isFinite(computed) ? formatMoney(computed, currency) : "重量超出可換算範圍";
  $("converter-source").textContent = quoteSource(metal);
  $("converter-fx").textContent = fxSource();
}

const historyChart = initHistory({
  find: $, load, save,
  pricing: () => {
    const unit = units[$("market-unit").value];
    const currency = $("market-currency").value;
    const rate = quotes.FX.rates[currency];
    return {
      label: currency + "／" + unit.label + (currency === "USD" ? "" : " · 依目前匯率換算"),
      format: value => formatMoney(value * unit.grams / units.ounce.grams * rate, currency)
    };
  }
});

function renderMarket() {
  const unit = $("market-unit").value;
  const currency = $("market-currency").value;
  $("gold-price").textContent = formatMoney(quotes.XAU.price, "USD");
  $("silver-price").textContent = formatMoney(quotes.XAG.price, "USD");
  $("ratio").textContent = (quotes.XAU.price / quotes.XAG.price).toFixed(2);
  $("gold-source").textContent = quoteSource("XAU");
  $("silver-source").textContent = quoteSource("XAG");
  $("local-price").textContent = "約 " + formatMoney(amount("XAU", 1, 1, unit, currency), currency) + " / " + units[unit].label;
  $("market-fx").textContent = fxSource();
  historyChart.render();
}

async function fetchQuote(key, signal) {
  const response = await fetch(endpoints[key], { cache: "no-store", signal });
  if (!response.ok) throw new Error(key + " HTTP " + response.status);
  const data = await response.json();
  const next = key === "FX"
    ? { rates: Object.fromEntries(currencies.map(currency => [currency, data.rates?.[currency]])),
        time: data.time_last_update_unix * 1000 }
    : { price: data.price, time: data.updatedAt };
  const expected = key === "FX" ? data.result === "success" && data.base_code === "USD"
    : data.symbol === key && data.currency === "USD";
  if (!expected || !validQuote(key, next) || new Date(next.time) < new Date(quotes[key].time)) return;
  quotes[key] = next;
  confirmed.add(key);
}

async function refresh() {
  const button = $("refresh");
  if (button.disabled) return;
  button.disabled = true;
  button.textContent = "更新中…";
  confirmed.clear();
  renderMarket();
  renderConverter();
  try {
    if (navigator.onLine) {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 8000);
      try {
        await Promise.allSettled([
          ...Object.keys(endpoints).map(key => fetchQuote(key, controller.signal)),
          fetchVideos(controller.signal),
          historyChart.update(controller.signal)
        ]);
      } finally {
        clearTimeout(timeout);
      }
      save("quotes", quotes);
    }
    renderVideos();
    renderMarket();
    renderConverter();
  } finally {
    button.disabled = false;
    button.textContent = "更新";
  }
}

function showPage(id) {
  for (const view of ["market", "converter"]) {
    $(view).hidden = view !== id;
    $(view + "-tab").setAttribute("aria-pressed", String(view === id));
  }
  window.scrollTo(0, 0);
}

let pinned = load("pinned-video");
const videoList = $("video-list");
const maxVideoAge = 30 * 24 * 60 * 60 * 1000;
const youtubeWatch = "https://www.youtube.com/watch?v=";
const validVideoId = /^[A-Za-z0-9_-]{11}$/;
let currentVideos = load("videos");

function freshVideos(source) {
  if (!Array.isArray(source)) return [];
  const now = Date.now();
  const seen = new Set();
  return source.filter(video => {
    if (!video || !validVideoId.test(video.id) || video.url !== youtubeWatch + video.id ||
        seen.has(video.id) || !video.title || !video.channel ||
        !/^\d{4}\/\d{2}\/\d{2}$/.test(video.publishedDate)) return false;
    const published = Date.parse(video.publishedAt);
    if (!(published <= now && published >= now - maxVideoAge)) return false;
    seen.add(video.id);
    return true;
  }).sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt)).slice(0, 6);
}

async function fetchVideos(signal) {
  const response = await fetch("./videos.json", { cache: "no-store", signal });
  if (!response.ok) return;
  const next = freshVideos((await response.json()).videos);
  if (next.length) {
    currentVideos = next;
    save("videos", next);
  }
}

function renderVideos() {
  const cached = freshVideos(currentVideos);
  const videos = cached.length ? cached : freshVideos(bundledVideos);
  $("video-empty").hidden = videos.length > 0;
  videoList.hidden = !videos.length;
  const first = videos.find(video => video.url === pinned);
  const ordered = first ? [first, ...videos.filter(video => video !== first)] : videos;
  const fragment = document.createDocumentFragment();
  for (const video of ordered) {
    const card = $("video-template").content.cloneNode(true);
    card.querySelector("h3").textContent = video.title;
    card.querySelector(".meta").textContent = video.channel + " · " + video.publishedDate;
    card.querySelector("a").href = video.url;
    const button = card.querySelector(".pin");
    const active = video.url === pinned;
    button.textContent = active ? "取消置頂" : "置頂";
    button.setAttribute("aria-pressed", String(active));
    button.addEventListener("click", () => {
      pinned = active ? null : video.url;
      save("pinned-video", pinned);
      renderVideos();
      const newIndex = active ? videos.indexOf(video) : 0;
      const movedButton = videoList.querySelectorAll(".pin")[newIndex];
      movedButton?.focus({ preventScroll: true });
      movedButton?.closest(".video").scrollIntoView({ block: "nearest" });
    });
    fragment.append(card);
  }
  videoList.replaceChildren(fragment);
}

for (const id of ["market-currency", "market-unit"]) $(id).addEventListener("change", renderMarket);
for (const id of ["metal", "purity", "convert-unit", "convert-currency"]) $(id).addEventListener("change", renderConverter);
$("weight").addEventListener("input", renderConverter);
$("market-tab").addEventListener("click", () => showPage("market"));
$("converter-tab").addEventListener("click", () => showPage("converter"));
$("refresh").addEventListener("click", refresh);
window.addEventListener("online", refresh);
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") refresh();
});
renderMarket();
renderConverter();
renderVideos();
refresh();

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch(() => {
    // The quote and converter views remain available online without a service worker.
  });
}
