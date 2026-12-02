#!/usr/bin/env python3
"""Build the GoldGlance public video feed from official YouTube metadata."""
import concurrent.futures
import json
import re
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from dataclasses import dataclass
from datetime import datetime, timedelta, timezone
from zoneinfo import ZoneInfo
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
TAIPEI = ZoneInfo("Asia/Taipei")
NAMESPACES = {"a": "http://www.w3.org/2005/Atom", "yt": "http://www.youtube.com/xml/schemas/2015"}
NETWORK_ERRORS = (OSError, ValueError, ET.ParseError)
YOUTUBE_DATE_ZONE = ZoneInfo("America/Los_Angeles")


@dataclass(frozen=True)
class AtomVideo:
    id: str
    title: str
    published: datetime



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
        videos = []
        for entry in feed.findall("a:entry", NAMESPACES):
            title = entry.findtext("a:title", "", NAMESPACES)
            if not relevant(title):
                continue
            published = iso(entry.findtext("a:published", "", NAMESPACES))
            if fresh(published):
                videos.append(AtomVideo(entry.findtext("yt:videoId", "", NAMESPACES), title, published))
        official_videos = normal_uploads(channel_id) if videos else set()
        return videos, official_videos
    except NETWORK_ERRORS as error:
        print(f"RSS {channel_id}: {error}")
        return [], set()


def page_json(html, name):
    marker = re.search(r"\b" + name + r"\s*=\s*", html)
    return json.JSONDecoder().raw_decode(html[marker.end():])[0] if marker else {}


def normal_uploads(channel_id):
    # The official Videos tab excludes Shorts and live streams. It also remains
    # accessible when the individual watch pages omit their player metadata.
    try:
        page = read(f"{YOUTUBE}/channel/{channel_id}/videos?hl=zh-TW")
        data = page_json(page, "ytInitialData")
        browse = data.get("contents", {}).get("twoColumnBrowseResultsRenderer", {})
        tabs = [item.get("tabRenderer", {}) for item in browse.get("tabs", [])]
        tab = next((item for item in tabs if item.get("selected")
                    and item.get("endpoint", {}).get("commandMetadata", {})
                    .get("webCommandMetadata", {}).get("url", "").rstrip("/").endswith("/videos")), {})
        grid = tab.get("content", {}).get("richGridRenderer", {})
        ids = set()
        for row in grid.get("contents", []):
            item = row.get("richItemRenderer", {}).get("content", {})
            video = item.get("videoRenderer", {}).get("videoId", "")
            lockup = item.get("lockupViewModel", {})
            if lockup.get("contentType") == "LOCKUP_CONTENT_TYPE_VIDEO":
                video = lockup.get("contentId", "")
            if ID.fullmatch(video):
                ids.add(video)
        print(f"Videos tab {channel_id}: {len(ids)} regular uploads")
        return ids
    except NETWORK_ERRORS as error:
        print(f"Videos tab {channel_id}: {error}")
        return set()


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


def embed_channel(url):
    data = json.loads(read(YOUTUBE + "/oembed?" + urllib.parse.urlencode({"url": url, "format": "json"})))
    return data.get("author_name") if data.get("title") and data.get("type") == "video" else None


def item(video_id, title, channel, published, source):
    print(f"Verified {video_id} {published.isoformat()} {channel} ({source})")
    return {
        "id": video_id, "title": title, "channel": channel, "url": WATCH + video_id,
        "publishedAt": published.astimezone(timezone.utc).isoformat().replace("+00:00", "Z"),
        "publishedDate": published.astimezone(TAIPEI).strftime("%Y/%m/%d"),
    }


def verify(video_id, prior, atom):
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
        published = atom.published if atom and len(publish_date) == 10 else iso(publish_date)
        if (details.get("videoId") != video_id or details.get("channelId") not in CHANNELS
                or metadata.get("isUnlisted") is not False or metadata.get("isShortsEligible")
                or re.search(r'"canonicalUrl":"[^"]*/shorts/', html)
                or int(details.get("lengthSeconds", 0)) < 90
                or not fresh(published) or not relevant(title)):
            return None
        channel = embed_channel(url)
        return item(video_id, title, channel, published, "watch") if channel else None
    except urllib.error.HTTPError as error:
        print(f"{video_id}: {error}")
        if error.code in (401, 404, 410):
            return None
    except NETWORK_ERRORS as error:
        print(f"{video_id}: {error}")

    if atom is None:
        return prior
    try:
        channel = embed_channel(url)
        if not channel:
            return None
        verified = item(video_id, atom.title, channel, atom.published.astimezone(YOUTUBE_DATE_ZONE),
                        "Atom + public Videos tab + oEmbed")
        # Preserve the exact watch publishDate for a previously verified item.
        return prior or verified
    except urllib.error.HTTPError as error:
        print(f"{video_id} Atom/oEmbed: {error}")
        return None if error.code in (401, 404, 410) else prior
    except NETWORK_ERRORS as error:
        print(f"{video_id} Atom/oEmbed: {error}")
        return prior


def main():
    previous = json.loads(FEED.read_text()) if FEED.exists() else {"videos": []}
    prior = {video["id"]: video for video in previous["videos"] if fresh(iso(video["publishedAt"]))}
    with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
        search = [pool.submit(search_candidates, query) for query in QUERIES]
        candidates = {key: iso(video["publishedAt"]) for key, video in prior.items()}
        atom = {}
        for rows, official_videos in pool.map(feed_candidates, CHANNELS):
            for video in rows:
                if ID.fullmatch(video.id):
                    candidates[video.id] = video.published
                    if video.id in official_videos:
                        atom[video.id] = video
        for task in search:
            for video_id, published in task.result():
                if ID.fullmatch(video_id):
                    candidates.setdefault(video_id, published)
        latest = sorted(candidates, key=candidates.get, reverse=True)
        # Always recheck the existing feed, including when search returns many new candidates.
        ids = list(dict.fromkeys([*prior, *latest[:36]]))
        checked = list(pool.map(lambda video_id: verify(video_id, prior.get(video_id), atom.get(video_id)), ids))

    videos = sorted((dict(item) for item in checked if item), key=lambda video: video["publishedAt"], reverse=True)[:6]
    for video in videos:
        video["publishedDate"] = iso(video["publishedAt"]).astimezone(TAIPEI).strftime("%Y/%m/%d")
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
