const periods = { week: { days: 7 }, month: { months: 1 }, quarter: { months: 3 }, halfYear: { months: 6 }, year: { months: 12 } };
const instruments = {
  xau: { card: "gold", title: "黃金歷史走勢", url: "https://www.tradingview.com/symbols/XAUUSD/" },
  xag: { card: "silver", title: "白銀歷史走勢", url: "https://www.tradingview.com/symbols/XAGUSD/" }
};
const percent = new Intl.NumberFormat("zh-TW", {
  style: "percent", maximumFractionDigits: 2, minimumFractionDigits: 2, signDisplay: "exceptZero"
});

function validSeries(rows) {
  return Array.isArray(rows) && rows.length >= 2 && rows.every((row, index) =>
    row && /^\d{4}-\d{2}-\d{2}$/.test(row.d) && Number.isFinite(row.c) && row.c > 0 &&
    (index === 0 || row.d > rows[index - 1].d));
}

function validIntraday(rows) {
  return Array.isArray(rows) && rows.length >= 2 && rows.every((row, index) =>
    row && Number.isSafeInteger(row.t) && row.t > 0 && Number.isFinite(row.c) && row.c > 0 &&
    (index === 0 || row.t > rows[index - 1].t)) && rows.at(-1).t - rows[0].t <= 86400;
}

const intradayTime = new Intl.DateTimeFormat("zh-TW", {
  timeZone: "Asia/Taipei", month: "2-digit", day: "2-digit",
  hour: "2-digit", minute: "2-digit", hourCycle: "h23"
});
const timeLabel = row => row.t ? intradayTime.format(new Date(row.t * 1000)) : row.d;
const epoch = row => row.t ? row.t * 1000 : Date.parse(row.d);

function rangeStart(last, period) {
  const [year, month, day] = last.split("-").map(Number);
  if (period.days) return new Date(Date.UTC(year, month - 1, day - period.days));
  const endOfMonth = new Date(Date.UTC(year, month - period.months, 0)).getUTCDate();
  return new Date(Date.UTC(year, month - 1 - period.months, Math.min(day, endOfMonth)));
}

function setChange(label, value) {
  label.textContent = percent.format(value);
  label.dataset.direction = value > 0 ? "up" : value < 0 ? "down" : "flat";
}

export function initHistory({ find, load, save, pricing }) {
  const panel = find("history-panel");
  const plot = find("history-plot");
  const periodButtons = [...panel.querySelectorAll("[data-period]")];
  let data = load("history");
  let active = null;
  let period = "month";
  let points = [];
  let selected = 0;
  let loading = true;

  function selectPoint(index) {
    if (!points.length) return;
    selected = Math.max(0, Math.min(points.length - 1, index));
    const point = points[selected];
    find("history-selection").textContent = timeLabel(point) + " · " + pricing().format(point.c);
    find("history-dot").setAttribute("cx", point.x);
    find("history-dot").setAttribute("cy", point.y);
    find("history-guide").setAttribute("x1", point.x);
    find("history-guide").setAttribute("x2", point.x);
  }

  function render() {
    for (const [metal, { card }] of Object.entries(instruments)) {
      const label = find(card + "-change");
      const rows = data?.[metal];
      label.hidden = !validSeries(rows);
      if (label.hidden) continue;
      const latest = rows.at(-1);
      setChange(label, latest.c / rows.at(-2).c - 1);
      label.textContent = "期貨收盤 " + label.textContent;
      label.title = latest.d + " 收盤較前一交易日";
    }

    if (!active) return;
    const intraday = period === "day";
    const rows = intraday ? data?.intraday?.[active] : data?.[active];
    const hasData = intraday ? validIntraday(rows) : validSeries(rows);
    find("history-data").hidden = !hasData;
    find("history-status").hidden = hasData;
    find("history-status").textContent = loading ? "正在讀取歷史期貨資料…" : "暫無歷史資料，連線後可按更新。";
    const prices = pricing();
    find("history-unit").textContent = prices.label;
    if (!hasData) {
      points = [];
      return;
    }

    const last = rows.at(-1);
    const start = intraday ? last.t * 1000 - 86400000 : +rangeStart(last.d, periods[period]);
    const visible = rows.filter(row => epoch(row) >= start);
    const first = visible[0];
    const from = epoch(first);
    const width = epoch(last) - from;
    const values = visible.map(row => row.c);
    const high = Math.max(...values);
    const low = Math.min(...values);
    const previousTime = points[selected] && epoch(points[selected]);
    points = visible.map(row => ({
      ...row,
      x: width ? 12 + 296 * (epoch(row) - from) / width : 160,
      y: high === low ? 74 : 132 - 116 * (row.c - low) / (high - low)
    }));
    const line = points.map(({x, y}, i) => (i ? "L" : "M") + x.toFixed(2) + " " + y.toFixed(2)).join(" ");
    find("history-line").setAttribute("d", line);
    find("history-area").setAttribute("d", line + " L" + points.at(-1).x + " 132 L" + points[0].x + " 132 Z");
    find("history-start").textContent = timeLabel(first);
    find("history-end").textContent = first === last ? "" : timeLabel(last);
    find("history-high").textContent = prices.format(high);
    find("history-low").textContent = prices.format(low);
    setChange(find("history-change"), visible.at(-1).c / visible[0].c - 1);
    const previous = points.findIndex(point => epoch(point) === previousTime);
    selectPoint(previous >= 0 ? previous : points.length - 1);
  }

  function toggle(metal) {
    active = active === metal ? null : metal;
    points = [];
    panel.hidden = !active;
    for (const [id, { card }] of Object.entries(instruments)) {
      find(card + "-history").setAttribute("aria-expanded", String(id === active));
    }
    if (!active) return;
    const { card, title, url } = instruments[metal];
    const chartCard = find(card + "-history").closest("article");
    (chartCard.closest(".secondary") ?? chartCard).after(panel);
    find("history-title").textContent = title;
    find("history-external").href = url;
    render();
    panel.scrollIntoView({ block: "nearest", behavior: "instant" });
  }

  for (const [metal, { card }] of Object.entries(instruments)) {
    const button = find(card + "-history");
    button.addEventListener("click", () => toggle(metal));
    button.closest("article").addEventListener("click", event => {
      if (!event.target.closest("button,a,select,input")) toggle(metal);
    });
  }

  for (const button of periodButtons) {
    button.addEventListener("click", () => {
      period = button.dataset.period;
      points = [];
      for (const item of periodButtons) item.setAttribute("aria-pressed", String(item === button));
      render();
    });
  }

  function seek(event) {
    if (!points.length) return;
    const screen = plot.getScreenCTM();
    if (!screen) return;
    const coordinate = new DOMPoint(event.clientX, event.clientY).matrixTransform(screen.inverse()).x;
    const nearest = points.reduce((index, point, current) =>
      Math.abs(point.x - coordinate) < Math.abs(points[index].x - coordinate) ? current : index, 0);
    if (nearest !== selected) selectPoint(nearest);
  }
  plot.addEventListener("pointerdown", event => {
    plot.setPointerCapture(event.pointerId);
    seek(event);
  });
  plot.addEventListener("pointermove", event => {
    if (plot.hasPointerCapture(event.pointerId)) seek(event);
  });
  plot.addEventListener("keydown", event => {
    const shift = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!shift) return;
    event.preventDefault();
    selectPoint(selected + shift);
  });

  async function update(signal) {
    try {
      const response = await fetch("./history.json", { cache: "no-store", signal });
      if (!response.ok) return;
      const next = await response.json();
      if (!validSeries(next.xau) || !validSeries(next.xag)) return;
      if (["xau", "xag"].some(metal =>
        (validSeries(data?.[metal]) && next[metal].at(-1).d < data[metal].at(-1).d) ||
        (validIntraday(data?.intraday?.[metal]) &&
          (!validIntraday(next.intraday?.[metal]) || next.intraday[metal].at(-1).t < data.intraday[metal].at(-1).t))
      )) return;
      data = next;
      save("history", next);
    } finally {
      loading = false;
      render();
    }
  }

  return { render, update };
}
