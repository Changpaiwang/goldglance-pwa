#!/usr/bin/env python3
"""Fetch complete daily futures closes, preserving the previous snapshot on errors."""
import json
import math
import urllib.error
import urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path
from zoneinfo import ZoneInfo

HISTORY = Path(__file__).resolve().parents[1] / "history.json"
SYMBOLS = {"xau": "GC=F", "xag": "SI=F"}
SOURCES = ("query1.finance.yahoo.com", "query2.finance.yahoo.com")


def closes(symbol):
    from urllib.parse import quote

    for host in SOURCES:
        req = urllib.request.Request(
            f"https://{host}/v8/finance/chart/{quote(symbol)}?range=1y&interval=1d",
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


def main():
    try:
        data = {key: closes(symbol) for key, symbol in SYMBOLS.items()}
        previous = json.loads(HISTORY.read_text()) if HISTORY.exists() else {}
        for key, rows in data.items():
            if previous.get(key) and rows[-1]["d"] < previous[key][-1]["d"]:
                raise ValueError(f"{key}: upstream would replace a newer close")
    except (OSError, ValueError, KeyError, IndexError, TypeError) as error:
        raise SystemExit(f"History unchanged: {error}") from error

    for key, rows in data.items():
        print(f"{key}: {len(rows)} closes, {rows[0]['d']} to {rows[-1]['d']}")
    if any(data[key] != previous.get(key) for key in SYMBOLS):
        output = {"updatedAt": datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z"), **data}
        temporary = HISTORY.with_suffix(".tmp")
        temporary.write_text(json.dumps(output, indent=2) + "\n", encoding="utf-8")
        temporary.replace(HISTORY)


if __name__ == "__main__":
    main()
