#!/usr/bin/env python3
"""Fetch daily closes and intraday futures prices, preserving the previous snapshot on errors."""
import json
import math
import urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path
from zoneinfo import ZoneInfo

HISTORY = Path(__file__).resolve().parents[1] / "history.json"
SYMBOLS = {"xau": "GC=F", "xag": "SI=F"}
SOURCES = ("query1.finance.yahoo.com", "query2.finance.yahoo.com")
INTRADAY_INTERVAL = 15 * 60


def fetch_chart(symbol, period, interval):
    from urllib.parse import quote

    for host in SOURCES:
        req = urllib.request.Request(
            f"https://{host}/v8/finance/chart/{quote(symbol)}?range={period}&interval={interval}",
            headers={"User-Agent": "Mozilla/5.0"},
        )
        try:
            with urllib.request.urlopen(req, timeout=12) as response:
                chart = json.load(response)["chart"]["result"][0]
            break
        except (OSError, ValueError, KeyError, IndexError, TypeError) as error:
            print(f"{symbol} {host}: {error}")
    else:
        raise ValueError(f"{symbol}: no response from Yahoo Finance")

    meta = chart["meta"]
    if meta["symbol"] != symbol or meta["currency"] != "USD" or meta["instrumentType"] != "FUTURE":
        raise ValueError(f"{symbol}: unexpected series metadata")
    return chart


def closes(symbol):
    chart = fetch_chart(symbol, "1y", "1d")
    meta = chart["meta"]
    dates, values = chart["timestamp"], chart["indicators"]["quote"][0]["close"]
    if len(dates) != len(values):
        raise ValueError(f"{symbol}: malformed daily rows")
    exchange_zone = ZoneInfo(meta["exchangeTimezoneName"])
    daily = {}
    for index, (stamp, value) in enumerate(zip(dates, values)):
        if not isinstance(value, (int, float)) or not math.isfinite(value) or value <= 0:
            continue
        # Yahoo can append the latest tick after its daily buckets. The moving tick is not a close.
        if index == len(dates) - 1 and stamp == meta.get("regularMarketTime"):
            continue
        day = datetime.fromtimestamp(stamp, exchange_zone).date().isoformat()
        daily[day] = round(value, 4)
    today = datetime.now(exchange_zone).date()
    if len(daily) < 200 or max(daily) < (today - timedelta(days=7)).isoformat():
        raise ValueError(f"{symbol}: daily history incomplete or stale")
    return [{"d": date, "c": daily[date]} for date in sorted(daily)]


def intraday(symbol):
    chart = fetch_chart(symbol, "5d", "15m")
    dates, values = chart["timestamp"], chart["indicators"]["quote"][0]["close"]
    if len(dates) != len(values):
        raise ValueError(f"{symbol}: malformed intraday rows")
    samples = {
        stamp: round(value, 4)
        for stamp, value in zip(dates, values)
        if isinstance(stamp, int) and isinstance(value, (int, float)) and math.isfinite(value) and value > 0
    }
    last = max(samples, default=0)
    now = datetime.now(timezone.utc).timestamp()
    if not now - 4 * 86400 <= last <= now:
        raise ValueError(f"{symbol}: stale or invalid intraday timestamps")
    rows = merge_intraday([], [{"t": stamp, "c": value} for stamp, value in samples.items()])
    if len(rows) < 2:
        raise ValueError(f"{symbol}: insufficient intraday samples")
    return rows


def merge_intraday(previous, current):
    # Keep previously verified prices if the source omits part of the 24-hour window.
    buckets = {}
    for point in sorted(previous + current, key=lambda row: row["t"]):
        buckets[point["t"] // INTRADAY_INTERVAL] = point
    rows = list(buckets.values())
    start = rows[-1]["t"] - 86400 if rows else 0
    return [point for point in rows if point["t"] >= start]


def main():
    try:
        data = {key: closes(symbol) for key, symbol in SYMBOLS.items()}
        data["intraday"] = {key: intraday(symbol) for key, symbol in SYMBOLS.items()}
        previous = json.loads(HISTORY.read_text()) if HISTORY.exists() else {}
        for key in SYMBOLS:
            rows = data[key]
            if previous.get(key) and rows[-1]["d"] < previous[key][-1]["d"]:
                raise ValueError(f"{key}: upstream would replace a newer close")
            old = previous.get("intraday", {}).get(key)
            if old:
                current = data["intraday"][key]
                lag = old[-1]["t"] - current[-1]["t"]
                if lag > 2 * INTRADAY_INTERVAL:
                    raise ValueError(f"{key}: upstream intraday data lagged the published sample by {lag}s")
                # Yahoo can return a cached chart from an earlier 15-minute bucket.
                if lag > 0:
                    print(f"{key}: upstream is {lag}s behind the published intraday series; retaining newer prices")
                data["intraday"][key] = merge_intraday(old, current)
    except (OSError, ValueError, KeyError, IndexError, TypeError) as error:
        raise SystemExit(f"History unchanged: {error}") from error

    for key in SYMBOLS:
        rows = data[key]
        session = data["intraday"][key]
        print(f"{key}: {len(session)} intraday points, {session[0]['t']} to {session[-1]['t']} UTC epoch")
        print(f"{key}: {len(rows)} closes, {rows[0]['d']} to {rows[-1]['d']}")
    if any(rows != previous.get(key) for key, rows in data.items()):
        output = {"updatedAt": datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z"), **data}
        temporary = HISTORY.with_suffix(".tmp")
        temporary.write_text(json.dumps(output, indent=2) + "\n", encoding="utf-8")
        temporary.replace(HISTORY)


if __name__ == "__main__":
    main()
