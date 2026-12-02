#!/usr/bin/env python3
"""Build the GoldGlance public video feed from official YouTube metadata."""
import concurrent.futures
import json
import re
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
FEED = ROOT / "videos.json"
BUNDLE = ROOT / "videos.js"
YOUTUBE = "https://www.youtube.com"
WATCH = YOUTUBE + "/watch?v="
CHANNELS = {
    "UCIIcSp0vkdJLfTgElnY71YQ": "TradingKey 美股財經",
    "UCYIVkruUoN04UjV9pkBTswg": "USTV 非凡電視",
    "UC9EKRnmql5QmpPpeqb5H-2g": "MTF CHANNEL",
    "UCoNYj9OFHZn3ACmmeRCPwbA": "三立財經iNEWS",
    "UC5nwNW4KdC0SzrhF9BXEYOQ": "TVBS NEWS",
    "UClRaYVzu5DIh3kRZkXIX9WA": "信報財經新聞",
    "UC4EsC_ZNlHz1zoV79mqaPfg": "富途牛牛",
    "UCqh3W35LLTeV3_Nm4VyWGOA": "TRUNEY 貴金屬交易中心",
    "UCp7-13LocXyn87OPfjYywGg": "錬金研究室",
    "UCyyzTcxZ2B5c60yEcVcjXTw": "財富咖啡",
}
QUERIES = ("黃金 金價 分析", "白銀 金銀比 走勢")
ID = re.compile(r"[\w-]{11}", re.ASCII)
TOPIC = re.compile(r"黃金(?!時段|時間|交叉|比例|年代|地段|週|周|海岸|機會)|金價|白銀|貴金屬|金銀比")
CJK = re.compile(r"[\u3400-\u9fff]")
SIMPLIFIED = re.compile(r"[价银这会涨发显资贸稳总买卖国现趋线]")
NOW = datetime.now(timezone.utc)
NAMESPACES = {"a": "http://www.w3.org/2005/Atom", "yt": "http://www.youtube.com/xml/schemas/2015"}
NETWORK_ERRORS = (OSError, ValueError, ET.ParseError)


def read(url):
    req = urllib.request.Request(url, headers={
        "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36",
        "Accept-Language": "zh-TW,zh;q=0.9",
    })
    with urllib.request.urlopen(req, timeout=10) as response:
        return response.read().decode("utf-8")


def iso(value):
    date = datetime.fromisoformat(value)
    return date if date.tzinfo else date.replace(tzinfo=timezone.utc)


def fresh(date):
    return NOW - timedelta(days=30) <= date <= NOW


def relevant(title):
    heading = title.split("#", 1)[0]
    return (len(CJK.findall(heading)) >= 5 and TOPIC.search(heading)
            and not SIMPLIFIED.search(heading))


def feed_candidates(channel_id):
    try:
        feed = ET.fromstring(read(f"{YOUTUBE}/feeds/videos.xml?channel_id={channel_id}"))
        print(f"RSS OK {feed.findtext('a:title', '', NAMESPACES)} ({channel_id})")
        return [
            (entry.findtext("yt:videoId", "", NAMESPACES), iso(entry.findtext("a:published", "", NAMESPACES)))
            for entry in feed.findall("a:entry", NAMESPACES)
            if relevant(entry.findtext("a:title", "", NAMESPACES))
        ]
    except NETWORK_ERRORS as error:
        print(f"RSS {channel_id}: {error}")
        return []


def page_json(html, name):
    marker = re.search(r"\b" + name + r"\s*=\s*", html)
    return json.JSONDecoder().raw_decode(html[marker.end():])[0] if marker else {}


def search_candidates(query):
    try:
        params = urllib.parse.urlencode({"search_query": query, "sp": "CAISBAgDEAE=", "hl": "zh-TW", "gl": "TW"})
        data = page_json(read(f"{YOUTUBE}/results?{params}"), "ytInitialData")
        pending = [data]
        found = {}
        while pending:
            value = pending.pop()
            if isinstance(value, list):
                pending.extend(value)
            elif isinstance(value, dict):
                video = value.get("videoRenderer")
                if isinstance(video, dict):
                    byline = video.get("ownerText", {}).get("runs", [])
                    channel = byline[0].get("navigationEndpoint", {}).get("browseEndpoint", {}).get("browseId") if byline else None
                    title = "".join(run.get("text", "") for run in video.get("title", {}).get("runs", []))
                    if channel in CHANNELS and relevant(title):
                        found[video.get("videoId", "")] = NOW
                else:
                    pending.extend(value.values())
        print(f"Search {query}: {len(found)} candidates")
        return list(found.items())
    except NETWORK_ERRORS as error:
        print(f"Search {query}: {error}")
        return []


def verify(video_id, prior):
    url = WATCH + video_id
    try:
        html = read(url + "&hl=zh-TW")
        player = page_json(html, "ytInitialPlayerResponse")
        details = player.get("videoDetails", {})
        metadata = player.get("microformat", {}).get("playerMicroformatRenderer", {})
        publish_date = metadata.get("publishDate")
        playability = player.get("playabilityStatus", {}).get("status")
        if playability in ("UNPLAYABLE", "ERROR", "LIVE_STREAM_OFFLINE"):
            return None
        if not publish_date or not details:
            raise ValueError("YouTube publication metadata unavailable")
        title = metadata.get("title", {}).get("simpleText") or details.get("title", "")
        published = iso(publish_date)
        if (details.get("videoId") != video_id or details.get("channelId") not in CHANNELS
                or metadata.get("isUnlisted") is not False or metadata.get("isShortsEligible")
                or re.search(r'"canonicalUrl":"[^"]*/shorts/', html)
                or int(details.get("lengthSeconds", 0)) < 90
                or not fresh(published) or not relevant(title)):
            return None
        embed = json.loads(read(YOUTUBE + "/oembed?" + urllib.parse.urlencode({"url": url, "format": "json"})))
        if not embed.get("author_name") or not embed.get("title") or embed.get("type") != "video":
            return None
        print(f"Verified {video_id} {publish_date} {embed['author_name']}")
        return {
            "id": video_id, "title": title, "channel": embed["author_name"], "url": url,
            "publishedAt": published.astimezone(timezone.utc).isoformat().replace("+00:00", "Z"),
            "publishedDate": published.strftime("%Y/%m/%d"),
        }
    except urllib.error.HTTPError as error:
        print(f"{video_id}: {error}")
        return None if error.code in (401, 404, 410) else prior
    except NETWORK_ERRORS as error:
        print(f"{video_id}: {error}")
        return prior


def main():
    previous = json.loads(FEED.read_text()) if FEED.exists() else {"videos": []}
    prior = {video["id"]: video for video in previous["videos"] if fresh(iso(video["publishedAt"]))}
    with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
        search = [pool.submit(search_candidates, query) for query in QUERIES]
        candidates = {key: iso(video["publishedAt"]) for key, video in prior.items()}
        for rows in list(pool.map(feed_candidates, CHANNELS)) + [task.result() for task in search]:
            for video_id, published in rows:
                if ID.fullmatch(video_id) and fresh(published):
                    candidates[video_id] = min(candidates.get(video_id, published), published)
        latest = sorted(candidates, key=candidates.get, reverse=True)
        # Always recheck the existing feed, including when search returns many new candidates.
        ids = list(dict.fromkeys([*prior, *latest[:36]]))
        checked = list(pool.map(lambda video_id: verify(video_id, prior.get(video_id)), ids))

    videos = sorted((item for item in checked if item), key=lambda video: video["publishedAt"], reverse=True)[:6]
    if not videos:
        raise SystemExit("No fresh verified videos. Retained the previous file; clients discard expired entries.")
    if videos != previous["videos"]:
        payload = {"updatedAt": NOW.isoformat(timespec="seconds").replace("+00:00", "Z"), "videos": videos}
        FEED.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    BUNDLE.write_text("export default " + json.dumps(videos[:4], ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")
    print(f"Feed contains {len(videos)} videos")
    if len(videos) < 4:
        raise SystemExit("Fewer than four fresh videos. The file only contains verified, unexpired entries.")


if __name__ == "__main__":
    main()
