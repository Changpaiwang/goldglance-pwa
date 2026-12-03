#!/usr/bin/env python3
"""Add per-locale public gold videos (last 30 days) to videos.json as `byLocale`.

Every video must pass: YouTube watch-page metadata (public, not Short, >= 90 s,
published inside the 30-day window) and an oEmbed HTTP 200 whose title and
channel become the displayed text. Non-Chinese locales never receive Han-script
titles; each locale needs its own script/keyword match.
"""
import json
import re
import urllib.error
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timedelta, timezone
from pathlib import Path
from zoneinfo import ZoneInfo
from video_title_policy import allowed, validate

ROOT = Path(__file__).resolve().parents[1]
FEED = ROOT / "videos.json"
YOUTUBE = "https://www.youtube.com"
WATCH = YOUTUBE + "/watch?v="
TAIPEI = ZoneInfo("Asia/Taipei")
NOW = datetime.now(timezone.utc)
ID = re.compile(r"[A-Za-z0-9_-]{11}")
HAN = re.compile(r"[㐀-鿿豈-﫿]")
KANA = re.compile(r"[぀-ヿ]")
HANGUL = re.compile(r"[가-힯]")
SIMPLIFIED = re.compile(r"[价银这会涨发显资贸稳总买卖国现趋线黄]")
NETWORK_ERRORS = (OSError, ValueError)
MAX_AGE_DAYS = 29  # one day inside the app's 30-day hard rule
PER_LOCALE = 6
LOCALES = {
    "en": dict(hl="en", gl="US", queries=("gold market news today", "gold reserves central banks"),
               topic=r"\bgold\b|\bxau\b|\bbullion\b|\bsilver\b", latin=True),
    "zh-CN": dict(hl="zh-CN", gl="SG", queries=("黄金 金价 分析", "白银 金价 走势"),
                  topic=r"黄金|金价|白银|贵金属", simplified=True),
    "ja": dict(hl="ja", gl="JP", queries=("金 価格 ゴールド 相場 分析", "金価格 今日"),
               topic=r"ゴールド|金価格|金相場|金の|金先物|純金|金\s*価格|金\s*相場|金投資|銀", kana=True),
    "th": dict(hl="th", gl="TH", queries=("ราคาทองคำ วิเคราะห์", "ทองคำ วันนี้"),
               topic=r"ทอง", script=r"[฀-๿]"),
    "ar": dict(hl="ar", gl="AE", queries=("سعر الذهب اليوم تحليل", "أخبار سوق الذهب"),
               topic=r"ذهب|الذهب|فضة|الفضة", script=r"[؀-ۿ]"),
    "hi": dict(hl="hi", gl="IN", queries=("सोने का भाव आज", "सोना चांदी भाव विश्लेषण"),
               topic=r"सोन[ाे]|गोल्ड|चांदी|चाँदी", script=r"[ऀ-ॿ]"),
    "id": dict(hl="id", gl="ID", queries=("harga emas hari ini analisis", "berita pasar emas"),
               topic=r"\bemas\b|\bperak\b|antam", latin=True),
    "tr": dict(hl="tr", gl="TR", queries=("altın fiyatları yorum", "gram altın ons analiz"),
               topic=r"altın|altin|gümüş|\bons\b", latin=True),
    "vi": dict(hl="vi", gl="VN", queries=("giá vàng hôm nay phân tích", "tin tức thị trường vàng"),
               topic=r"\bvàng\b|\bbạc\b", latin=True),
}


def read(url, lang="en"):
    request = urllib.request.Request(url, headers={
        "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36",
        "Accept-Language": lang,
    })
    with urllib.request.urlopen(request, timeout=12) as response:
        return response.read().decode("utf-8", "replace")


def page_json(html, name):
    marker = re.search(r"\b" + name + r"\s*=\s*", html)
    return json.JSONDecoder().raw_decode(html[marker.end():])[0] if marker else {}


def iso(value):
    date = datetime.fromisoformat(value)
    return date if date.tzinfo else date.replace(tzinfo=timezone.utc)


def title_ok(config, title):
    heading = title.split("#", 1)[0]
    if not allowed(title) or not re.search(config["topic"], heading, re.IGNORECASE):
        return False
    if config.get("simplified"):
        return len(HAN.findall(heading)) >= 5 and bool(SIMPLIFIED.search(heading))
    if HANGUL.search(title):
        return False
    if config.get("kana"):
        return bool(KANA.search(title))
    if HAN.search(title):
        return False  # no Chinese-only titles for non-Chinese locales
    if config.get("script"):
        return len(re.findall(config["script"], heading)) >= 4
    letters = re.findall(r"[^\W\d_]", heading)
    ascii_letters = re.findall(r"[A-Za-z]", heading)
    return len(letters) >= 12 and (len(ascii_letters) / len(letters) >= (0.9 if config["hl"] == "en" else 0.75))


def search(locale, config, query):
    params = urllib.parse.urlencode({"search_query": query, "sp": "CAISBAgDEAE=", "hl": config["hl"], "gl": config["gl"]})
    try:
        data = page_json(read(f"{YOUTUBE}/results?{params}", config["hl"]), "ytInitialData")
    except NETWORK_ERRORS as error:
        print(f"{locale} search {query}: {error}")
        return []
    pending, found = [data], {}
    while pending:
        value = pending.pop()
        if isinstance(value, list):
            pending.extend(value)
        elif isinstance(value, dict):
            video = value.get("videoRenderer")
            if isinstance(video, dict):
                title = "".join(run.get("text", "") for run in video.get("title", {}).get("runs", []))
                video_id = video.get("videoId", "")
                if ID.fullmatch(video_id) and title_ok(config, title):
                    found.setdefault(video_id, title)
            else:
                pending.extend(value.values())
    print(f"{locale} search {query!r}: {len(found)} candidates")
    return list(found.items())


def oembed(video_id):
    url = WATCH + video_id
    data = json.loads(read(YOUTUBE + "/oembed?" + urllib.parse.urlencode({"url": url, "format": "json"})))
    if data.get("type") != "video" or not data.get("title") or not data.get("author_name"):
        return None
    return data["title"], data["author_name"]


def verify(locale, config, video_id):
    try:
        html = read(WATCH + video_id + "&hl=" + config["hl"], config["hl"])
        player = page_json(html, "ytInitialPlayerResponse")
        details = player.get("videoDetails", {})
        meta = player.get("microformat", {}).get("playerMicroformatRenderer", {})
        publish = meta.get("publishDate")
        if not publish or details.get("videoId") != video_id:
            return None
        published = iso(publish)
        if (player.get("playabilityStatus", {}).get("status") != "OK" or meta.get("isUnlisted") is not False
                or meta.get("isShortsEligible") or details.get("isLiveContent") and details.get("isUpcoming")
                or int(details.get("lengthSeconds", 0)) < 90
                or not NOW - timedelta(days=MAX_AGE_DAYS) <= published <= NOW):
            return None
        embedded = oembed(video_id)
        if not embedded or not title_ok(config, embedded[0]) or not allowed(*embedded):
            return None
        title, channel = embedded
        print(f"{locale} verified {video_id} {published.isoformat()} {channel}")
        return {
            "id": video_id, "title": title, "channel": channel, "url": WATCH + video_id,
            "publishedAt": published.astimezone(timezone.utc).isoformat().replace("+00:00", "Z"),
            "publishedDate": published.astimezone(TAIPEI).strftime("%Y/%m/%d"),
        }
    except (urllib.error.URLError, *NETWORK_ERRORS) as error:
        print(f"{locale} {video_id}: {error}")
        return None


def build_locale(locale, config, prior):
    candidates = {}
    for query in config["queries"]:
        for video_id, title in search(locale, config, query):
            candidates.setdefault(video_id, title)
    ids = list(dict.fromkeys([*[video["id"] for video in prior], *list(candidates)[:30]]))
    with ThreadPoolExecutor(max_workers=6) as pool:
        checked = list(pool.map(lambda video_id: verify(locale, config, video_id), ids))
    retained = {
        video["id"]: video for video in prior
        if allowed(video["title"], video.get("channel", "")) and
        NOW - timedelta(days=MAX_AGE_DAYS) <= iso(video["publishedAt"]) <= NOW
    }
    if not any(checked):
        return list(retained.values())[:PER_LOCALE]
    videos = sorted((video for video in checked if video), key=lambda video: video["publishedAt"], reverse=True)
    return videos[:PER_LOCALE]


def main(zh_tw_videos=None):
    previous = json.loads(FEED.read_text()) if FEED.exists() else {}
    by_locale = dict(previous.get("byLocale", {}))
    if zh_tw_videos is None:
        zh_tw_videos = previous.get("videos", [])
    by_locale["zh-TW"] = zh_tw_videos
    for locale, config in LOCALES.items():
        by_locale[locale] = build_locale(locale, config, by_locale.get(locale, []))
        print(f"{locale}: {len(by_locale[locale])} videos")
    if not by_locale["zh-CN"]:
        by_locale["zh-CN"] = zh_tw_videos
    payload = {
        "updatedAt": NOW.isoformat(timespec="seconds").replace("+00:00", "Z"),
        "videos": zh_tw_videos,
        "byLocale": by_locale,
        "hodaOriginals": previous.get("hodaOriginals", []),
    }
    write_feed(payload)
    short = [locale for locale, videos in by_locale.items() if len(videos) < 3]
    print("Locales with fewer than 3 fresh videos:", short or "none")


def write_feed(payload):
    validate(payload)
    FEED.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    (ROOT / "videos.js").write_text(
        "export default " + json.dumps({
            "byLocale": {locale: videos[:4] for locale, videos in payload["byLocale"].items()},
            "hodaOriginals": payload["hodaOriginals"],
        }, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")


if __name__ == "__main__":
    main()
