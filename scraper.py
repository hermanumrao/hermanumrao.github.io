#!/usr/bin/env python3
"""
Portfolio Auto-Updater for Herman Singh Umrao
Scrapes & ranks:
  1. GitHub public repositories (via GitHub API + HTML scraper fallback), ordered strictly
     from MOST stars to LEAST stars
  2. LinkedIn Pulse articles (zero-auth public crawler via section.stacked-articles + JSON-LD)
     + optional LinkedIn feed posts via linkedin-api if credentials are set
  3. YouTube channel videos via YouTube Data API v3, downloading highest-resolution 16:9
     thumbnails (maxresdefault -> sddefault -> hqdefault) cropped cleanly to 960x540
Saves everything into js/data.js and bumps cache-busting asset query tags in index.html.
"""

import datetime
import json
import math
import os
import re
import subprocess
import sys
import urllib.request

try:
    import requests
    from bs4 import BeautifulSoup
    from googleapiclient.discovery import build
except ImportError:
    print("Dependencies missing. Please run:")
    print("  python3 -m venv venv")
    print("  source venv/bin/activate")
    print("  pip install requests beautifulsoup4 google-api-python-client linkedin-api")
    print("  python3 scraper.py")
    sys.exit(1)

try:
    from linkedin_api import Linkedin
except ImportError:
    Linkedin = None


def load_dotenv_file(filepath: str = ".env") -> None:
    """Loads key=value pairs from .env if not already present in os.environ."""
    if not os.path.exists(filepath):
        return
    with open(filepath, "r", encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            key, val = line.split("=", 1)
            key = key.strip()
            val = val.strip().strip('"').strip("'")
            if key and key not in os.environ:
                os.environ[key] = val


load_dotenv_file()

# ======= CONFIGURATION =======
YOUTUBE_API_KEY = os.environ.get("YOUTUBE_API_KEY", "")
YOUTUBE_CHANNEL_ID = os.environ.get("YOUTUBE_CHANNEL_ID", "UCd98NkpFay5RNE637jaNeXw")

GITHUB_USERNAME = os.environ.get("GITHUB_USERNAME", "hermanumrao")

# Optional secondary LinkedIn credentials for feed post scraping
LINKEDIN_EMAIL = os.environ.get("LINKEDIN_EMAIL", "")
LINKEDIN_PASSWORD = os.environ.get("LINKEDIN_PASSWORD", "")
LINKEDIN_TARGET_PROFILE = os.environ.get("LINKEDIN_TARGET_PROFILE", "herman-singh-umrao")

# Seed LinkedIn Pulse URLs — crawler automatically discovers any newer/older articles
# via LinkedIn's public "More articles by Herman Singh Umrao" (section.stacked-articles)
LINKEDIN_PULSE_SEEDS = [
    "https://www.linkedin.com/pulse/arduino-uno-q-series-herman-singh-umrao-yufdf",
    "https://www.linkedin.com/pulse/beyond-connectivity-can-wi-fi-become-ultimate-sensor-singh-umrao-ppsec",
    "https://www.linkedin.com/pulse/ros2-powered-rtab-map-realsense-cameras-herman-singh-umrao-ozsdc",
    "https://www.linkedin.com/pulse/modern-robotic-perception-intel-realsense-herman-singh-umrao-g6dsf",
    "https://www.linkedin.com/pulse/mastering-real-time-ai-nvidia-isaac-ros-herman-singh-umrao-myubc",
]

# Static non-LinkedIn documentation entries to preserve at the end of articles
STATIC_ARTICLES = [
    {
        "source": "GitHub Documentation",
        "topic": "Autonomous Navigation · Algorithms",
        "image": "./assets/images/proj-nvblox-map.jpg",
        "title": "Autonomous Navigation Engineering Notes & Algorithms",
        "desc": "Open-source field notes covering SLAM methods, path planning architectures, and custom navigation code experiments.",
        "url": "https://github.com/hermanumrao/Autnomous-nav-DOCS",
    }
]

# Curated local 16:9 images for articles that either use video covers or share cover art
EXISTING_IMAGE_OVERRIDES = {
    "mastering-real-time-ai-nvidia-isaac-ros-herman-singh-umrao-myubc": "./assets/images/article-isaac-ros.jpg",
    "ros2-powered-rtab-map-realsense-cameras-herman-singh-umrao-ozsdc": "./assets/images/article-rtabmap.jpg",
    "modern-robotic-perception-intel-realsense-herman-singh-umrao-g6dsf": "./assets/images/article-realsense.jpg",
}

FORBIDDEN_TERMS = ("nxp", "novelda", ".service")

DATA_JS_PATH = "js/data.js"
INDEX_HTML_PATH = "index.html"
IMAGES_DIR = "assets/images"
USER_AGENT = (
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
)
# =============================


def sanitize_text(text: str) -> str:
    if not text:
        return ""
    cleaned = re.sub(r"\s+", " ", text).strip()
    cleaned = re.sub(r"^Video link:\s*https?://\S+\s*", "", cleaned, flags=re.IGNORECASE)
    for bad in ("NXP", "Novelda"):
        cleaned = re.sub(re.escape(bad), "", cleaned, flags=re.IGNORECASE)
    return re.sub(r"\s{2,}", " ", cleaned).strip()


def download_and_optimize_16x9_image(url: str, filename: str, force: bool = False) -> str:
    """Downloads an image, center-crops to 16:9 (removing any 4:3 black bars), and scales to 960x540."""
    if not url:
        return ""
    os.makedirs(IMAGES_DIR, exist_ok=True)
    filepath = os.path.join(IMAGES_DIR, filename)
    if force or not os.path.exists(filepath):
        tmp_path = filepath + ".tmp"
        try:
            req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
            with urllib.request.urlopen(req, timeout=20) as response, open(tmp_path, "wb") as out_file:
                out_file.write(response.read())
            res = subprocess.run(
                [
                    "ffmpeg", "-y", "-loglevel", "error",
                    "-i", tmp_path,
                    "-vf", "crop=iw:iw*9/16,scale=960:540:flags=lanczos",
                    "-q:v", "3",
                    filepath,
                ],
                check=False,
            )
            if res.returncode == 0 and os.path.exists(filepath):
                os.remove(tmp_path)
            else:
                os.replace(tmp_path, filepath)
        except Exception as exc:
            if os.path.exists(tmp_path):
                os.remove(tmp_path)
            print(f"[-] Failed to download image {url}: {exc}")
            return url
    return f"./{IMAGES_DIR}/{filename}"


def download_youtube_thumbnail(vid_id: str) -> str:
    """Fetches highest resolution YouTube thumbnail (maxresdefault -> sddefault -> hqdefault) at clean 16:9."""
    filename = f"yt-{vid_id}.jpg"
    filepath = os.path.join(IMAGES_DIR, filename)
    if os.path.exists(filepath) and os.path.getsize(filepath) > 25000:
        return f"./{IMAGES_DIR}/{filename}"

    for variant in ("maxresdefault.jpg", "sddefault.jpg", "hqdefault.jpg"):
        candidate_url = f"https://i.ytimg.com/vi/{vid_id}/{variant}"
        try:
            head = requests.head(candidate_url, headers={"User-Agent": USER_AGENT}, timeout=8)
            if head.status_code == 200:
                return download_and_optimize_16x9_image(candidate_url, filename, force=True)
        except Exception:
            continue

    return f"https://i.ytimg.com/vi/{vid_id}/hqdefault.jpg"


def rank_by_views_and_recency(
    items: list,
    views_weight: float = 0.40,
    recency_weight: float = 0.60,
    half_life_days: float = 90.0,
) -> list:
    """Normalizes views/engagement (log-scaled) and recency onto [0, 1] and sorts descending."""
    if not items:
        return []
    now = datetime.datetime.now(datetime.timezone.utc)
    max_views = max((max(int(it.get("views", 0)), 0) for it in items), default=1) or 1
    log_max = math.log1p(max_views) or 1.0

    for it in items:
        dt = it.get("date_obj") or now
        if dt.tzinfo is None:
            dt = dt.replace(tzinfo=datetime.timezone.utc)
        days_ago = max((now - dt).total_seconds() / 86400.0, 0.0)
        views = max(int(it.get("views", 0)), 0)

        norm_views = math.log1p(views) / log_max
        norm_recency = 1.0 / (1.0 + (days_ago / half_life_days))
        it["score"] = (views_weight * norm_views) + (recency_weight * norm_recency)

    items.sort(key=lambda x: x["score"], reverse=True)
    return items


def infer_article_topic(title: str, desc: str) -> str:
    combined = f"{title} {desc}".lower()
    if "uno-q" in combined or "arduino" in combined or "ventuno" in combined:
        return "Edge Robotics · Arduino UNO-Q"
    if "wi-fi" in combined or "csi" in combined or "presence" in combined:
        return "ESP32 · Wi-Fi CSI Sensing"
    if "isaac ros" in combined or "nvidia" in combined or "cuvslam" in combined:
        return "NVIDIA Isaac ROS · Edge AI"
    if "rtab-map" in combined or "rtab" in combined:
        return "ROS 2 · SLAM · RGB-D"
    if "realsense" in combined:
        return "Perception · Obstacle Avoidance"
    if "lidar" in combined or "slam" in combined:
        return "3D SLAM · Autonomy"
    return "Robotics · Edge AI"


def extract_seed_urls_from_data_js() -> list:
    if not os.path.exists(DATA_JS_PATH):
        return []
    with open(DATA_JS_PATH, "r", encoding="utf-8") as f:
        text = f.read()
    found = re.findall(r"https://(?:[a-z]+\.)?linkedin\.com/pulse/[A-Za-z0-9_-]+", text)
    return [re.sub(r"^https://[a-z]+\.linkedin\.com", "https://www.linkedin.com", u) for u in found]


def get_linkedin_pulse_articles() -> list:
    print("[*] Discovering & scraping public LinkedIn Pulse articles...")
    queue = []
    for u in LINKEDIN_PULSE_SEEDS + extract_seed_urls_from_data_js():
        norm = re.sub(r"^https://[a-z]+\.linkedin\.com", "https://www.linkedin.com", u.split("?")[0].rstrip("/"))
        if norm not in queue:
            queue.append(norm)

    seen = set()
    articles = []
    session = requests.Session()
    session.headers.update({"User-Agent": USER_AGENT, "Accept-Language": "en-US,en;q=0.9"})

    while queue:
        url = queue.pop(0)
        if url in seen:
            continue
        seen.add(url)

        try:
            res = session.get(url, timeout=15)
            if res.status_code != 200:
                print(f"[-] LinkedIn Pulse HTTP {res.status_code} for {url}")
                continue
            soup = BeautifulSoup(res.text, "html.parser")

            # Discover more articles by Herman Singh Umrao from LinkedIn's author rail
            more_sec = soup.select_one("section.stacked-articles")
            if more_sec:
                heading = more_sec.find(["h2", "h3"])
                if not heading or "herman" in heading.get_text(strip=True).lower():
                    for a_tag in more_sec.find_all("a", href=True):
                        href = a_tag["href"].split("?")[0].rstrip("/")
                        if "/pulse/" in href:
                            href = re.sub(r"^https://[a-z]+\.linkedin\.com", "https://www.linkedin.com", href)
                            if href not in seen and href not in queue:
                                queue.append(href)

            # Parse structured JSON-LD
            ld_data = {}
            for script in soup.find_all("script", type="application/ld+json"):
                if not script.string:
                    continue
                try:
                    parsed = json.loads(script.string)
                    if isinstance(parsed, dict) and parsed.get("@type") in ("Article", "NewsArticle", "BlogPosting"):
                        ld_data = parsed
                        break
                except json.JSONDecodeError:
                    continue

            author_name = ""
            author_obj = ld_data.get("author")
            if isinstance(author_obj, dict):
                author_name = author_obj.get("name", "")
            elif isinstance(author_obj, list) and author_obj:
                author_name = author_obj[0].get("name", "")
            if author_name and "herman" not in author_name.lower() and "umrao" not in url.lower():
                continue

            slug = url.rstrip("/").split("/")[-1]
            raw_title = ld_data.get("name") or (
                soup.find("meta", property="og:title")["content"]
                if soup.find("meta", property="og:title")
                else "LinkedIn Article"
            )
            title = sanitize_text(raw_title)

            blocks = [
                sanitize_text(b.get_text(" ", strip=True))
                for b in soup.select('[data-test-id="publishing-text-block"]')
            ]
            rich_blocks = [b for b in blocks if len(b) > 95]
            fallback_blocks = [b for b in blocks if len(b) > 45]
            raw_desc = (
                rich_blocks[0]
                if rich_blocks
                else (fallback_blocks[0] if fallback_blocks else sanitize_text(ld_data.get("headline", "")))
            )
            desc = raw_desc[:165].rsplit(" ", 1)[0] + "..." if len(raw_desc) > 168 else raw_desc

            date_str = ld_data.get("datePublished") or ""
            try:
                date_obj = datetime.datetime.fromisoformat(date_str.replace("Z", "+00:00"))
            except ValueError:
                date_obj = datetime.datetime.now(datetime.timezone.utc)

            interactions = 0
            stats = ld_data.get("interactionStatistic", [])
            if isinstance(stats, dict):
                stats = [stats]
            for st in stats:
                interactions += int(st.get("userInteractionCount", 0) or 0)
            interactions += int(ld_data.get("commentCount", 0) or 0)

            img_url = ""
            img_obj = ld_data.get("image")
            if isinstance(img_obj, dict):
                img_url = img_obj.get("url", "")
            elif isinstance(img_obj, str):
                img_url = img_obj

            if slug in EXISTING_IMAGE_OVERRIDES:
                local_img = EXISTING_IMAGE_OVERRIDES[slug]
            elif img_url:
                short_slug = re.sub(r"[^a-z0-9]+", "-", slug.lower()).strip("-")[:42]
                local_img = download_and_optimize_16x9_image(img_url, f"article-{short_slug}.jpg")
            else:
                og_img = soup.find("meta", property="og:image")
                if og_img and og_img.get("content"):
                    short_slug = re.sub(r"[^a-z0-9]+", "-", slug.lower()).strip("-")[:42]
                    local_img = download_and_optimize_16x9_image(og_img["content"], f"article-{short_slug}.jpg")
                else:
                    local_img = "./assets/images/article-rtabmap.jpg"

            pub_label = date_obj.strftime("%b %Y")
            articles.append(
                {
                    "source": f"LinkedIn Pulse · {pub_label}",
                    "topic": infer_article_topic(title, desc),
                    "image": local_img,
                    "title": title,
                    "desc": desc,
                    "url": url + "/",
                    "views": interactions,
                    "date_obj": date_obj,
                }
            )
            print(f"  [+] {title} ({pub_label}, {interactions} interactions)")
        except Exception as exc:
            print(f"[-] Error scraping Pulse article {url}: {exc}")

    return articles


def get_optional_linkedin_feed_posts(email: str, password: str, target_profile: str) -> list:
    if not email or not password or Linkedin is None:
        return []
    print(f"[*] Attempting optional LinkedIn feed post sync for {target_profile}...")
    try:
        api = Linkedin(email, password)
        posts_data = api.get_profile_posts(target_profile)
        posts = []
        for post in posts_data[:8]:
            urn = post.get("urn", "")
            post_id = urn.split(":")[-1] if urn else "post"
            text = ""
            if "commentary" in post and "text" in post["commentary"]:
                text = sanitize_text(post["commentary"]["text"].get("text", ""))
            if not text or any(bad in text.lower() for bad in FORBIDDEN_TERMS):
                continue

            img_url = ""
            content = post.get("content", {})
            if content and "image" in content:
                attrs = content["image"].get("attributes", [])
                if attrs:
                    img_url = attrs[0].get("miniature", {}).get("url", "")

            local_img = (
                download_and_optimize_16x9_image(img_url, f"li-post-{post_id}.jpg")
                if img_url
                else "./assets/images/proj-fastlio-rover.jpg"
            )
            social = post.get("socialDetail", {}).get("totalSocialActivityCounts", {})
            reactions = int(social.get("numLikes", 0) or 0) + int(social.get("numComments", 0) or 0)

            first_sentence = re.split(r"[.!?\n]", text)[0].strip()
            title = first_sentence[:68] + ("..." if len(first_sentence) > 68 else "")
            desc = text[:160].rsplit(" ", 1)[0] + "..." if len(text) > 163 else text

            posts.append(
                {
                    "source": "LinkedIn Post",
                    "topic": infer_article_topic(title, desc),
                    "image": local_img,
                    "title": title or "LinkedIn Engineering Update",
                    "desc": desc,
                    "url": f"https://www.linkedin.com/feed/update/{urn}/" if urn else f"https://www.linkedin.com/in/{target_profile}/",
                    "views": reactions,
                    "date_obj": datetime.datetime.now(datetime.timezone.utc),
                }
            )
        return posts
    except Exception as exc:
        print(f"[-] Optional LinkedIn feed sync skipped ({exc}); using LinkedIn Pulse articles.")
        return []


def get_youtube_videos(api_key: str, channel_id: str) -> list:
    if not api_key:
        print("[-] YOUTUBE_API_KEY not set. Skipping YouTube sync.")
        return []

    print(f"[*] Fetching YouTube videos for channel {channel_id}...")
    videos = []
    try:
        youtube = build("youtube", "v3", developerKey=api_key)
        channel_res = youtube.channels().list(id=channel_id, part="contentDetails").execute()
        if not channel_res.get("items"):
            print("[-] YouTube channel not found.")
            return []

        uploads_playlist_id = channel_res["items"][0]["contentDetails"]["relatedPlaylists"]["uploads"]
        playlist_res = (
            youtube.playlistItems()
            .list(playlistId=uploads_playlist_id, part="snippet", maxResults=25)
            .execute()
        )

        video_ids = [item["snippet"]["resourceId"]["videoId"] for item in playlist_res.get("items", [])]
        if not video_ids:
            return []

        videos_res = youtube.videos().list(id=",".join(video_ids), part="snippet,statistics").execute()
        for item in videos_res.get("items", []):
            vid_id = item["id"]
            title = sanitize_text(item["snippet"]["title"])
            desc_raw = sanitize_text(item["snippet"].get("description", ""))
            if any(bad in f"{title} {desc_raw}".lower() for bad in FORBIDDEN_TERMS):
                continue

            desc = desc_raw[:155].rsplit(" ", 1)[0] + "..." if len(desc_raw) > 158 else (desc_raw or title)
            upload_date_str = item["snippet"]["publishedAt"]
            date_obj = datetime.datetime.fromisoformat(upload_date_str.replace("Z", "+00:00"))
            views = int(item.get("statistics", {}).get("viewCount", 0) or 0)

            local_thumb = download_youtube_thumbnail(vid_id)

            videos.append(
                {
                    "id": vid_id,
                    "thumb": local_thumb,
                    "title": title,
                    "desc": desc,
                    "views": views,
                    "date_obj": date_obj,
                }
            )
    except Exception as exc:
        print(f"[-] YouTube API extraction error: {exc}")

    return rank_by_views_and_recency(videos)


def scrape_github_repos_html_fallback(username: str) -> list:
    """Fallback HTML scraper for GitHub repositories sorted by stargazers if REST API rate-limits."""
    print(f"[*] Falling back to GitHub HTML scrape for {username}...")
    repos = []
    page = 1
    session = requests.Session()
    session.headers.update({"User-Agent": USER_AGENT})
    while page <= 5:
        url = f"https://github.com/{username}?page={page}&tab=repositories&type=source&sort=stargazers"
        res = session.get(url, timeout=15)
        if res.status_code != 200:
            break
        soup = BeautifulSoup(res.text, "html.parser")
        items = soup.select("#user-repositories-list li")
        if not items:
            break
        for li in items:
            name_el = li.select_one('a[itemprop="name codeRepository"]')
            if not name_el:
                continue
            name = name_el.get_text(strip=True)
            desc_el = li.select_one('p[itemprop="description"]')
            desc = sanitize_text(desc_el.get_text(" ", strip=True)) if desc_el else ""
            lang_el = li.select_one('[itemprop="programmingLanguage"]')
            lang = lang_el.get_text(strip=True) if lang_el else "Code"
            star_el = li.select_one('a[href$="/stargazers"]')
            stars = int(re.sub(r"[^\d]", "", star_el.get_text(strip=True)) or 0) if star_el else 0
            time_el = li.select_one("relative-time")
            updated_at = time_el.get("datetime", "") if time_el else ""
            repos.append(
                {
                    "name": name,
                    "description": desc,
                    "language": lang,
                    "stargazers_count": stars,
                    "forks_count": 0,
                    "updated_at": updated_at,
                    "fork": False,
                    "html_url": f"https://github.com/{username}/{name}",
                }
            )
        page += 1
    return repos


def get_github_repos(username: str) -> list:
    print(f"[*] Scraping GitHub repositories for {username} (most stars -> least stars)...")
    raw_repos = []
    try:
        page = 1
        while page <= 5:
            res = requests.get(
                f"https://api.github.com/users/{username}/repos?per_page=100&page={page}",
                headers={"User-Agent": USER_AGENT, "Accept": "application/vnd.github+json"},
                timeout=15,
            )
            if res.status_code == 403:
                raw_repos = scrape_github_repos_html_fallback(username)
                break
            res.raise_for_status()
            batch = res.json()
            if not isinstance(batch, list) or not batch:
                break
            raw_repos.extend(batch)
            if len(batch) < 100:
                break
            page += 1
    except Exception as exc:
        print(f"[-] GitHub API warning ({exc}), attempting HTML fallback...")
        raw_repos = scrape_github_repos_html_fallback(username)

    if not raw_repos:
        return []

    filtered = []
    excluded_names = {username.lower(), f"{username.lower()}.github.io", "portfolio"}
    for r in raw_repos:
        name = r.get("name", "")
        desc = r.get("description") or ""
        if r.get("fork"):
            continue
        if name.lower() in excluded_names:
            continue
        if any(bad in f"{name} {desc}".lower() for bad in FORBIDDEN_TERMS):
            continue
        filtered.append(r)

    # Strict primary order: MOST STARS -> LEAST STARS
    filtered.sort(
        key=lambda r: (
            int(r.get("stargazers_count") or 0),
            1 if (r.get("description") or "").strip() else 0,
            int(r.get("forks_count") or 0),
            r.get("updated_at") or "",
        ),
        reverse=True,
    )

    formatted = []
    for r in filtered:
        formatted.append(
            {
                "name": r["name"],
                "language": r.get("language") or "Code",
                "stargazers_count": int(r.get("stargazers_count") or 0),
                "forks_count": int(r.get("forks_count") or 0),
                "updated_at": r.get("updated_at") or "",
                "description": sanitize_text(r.get("description") or "")
                or "Robotics, autonomy & embedded engineering repository.",
                "html_url": r["html_url"],
            }
        )
    return formatted


def update_data_js(videos: list, articles: list, repos: list) -> None:
    print(f"[*] Updating {DATA_JS_PATH}...")
    with open(DATA_JS_PATH, "r", encoding="utf-8") as f:
        content = f.read()

    if repos:
        # Also update star counts inside projects[] if matching repo URLs exist
        star_map = {r["html_url"].rstrip("/").lower(): r["stargazers_count"] for r in repos}
        for repo_url_lower, star_cnt in star_map.items():
            pattern = (
                rf"(repo:\s*['\"]"
                + re.escape(repo_url_lower)
                + rf"['\"]\s*,\s*stars:\s*)\d+"
            )
            content = re.sub(pattern, rf"\g<1>{star_cnt}", content, flags=re.IGNORECASE)

        repos_lines = ["  fallbackRepos: ["]
        for r in repos:
            repos_lines.append(
                "    {\n"
                f"      name: {json.dumps(r['name'])},\n"
                f"      language: {json.dumps(r['language'])},\n"
                f"      stargazers_count: {r['stargazers_count']},\n"
                f"      forks_count: {r['forks_count']},\n"
                f"      updated_at: {json.dumps(r['updated_at'])},\n"
                f"      description: {json.dumps(r['description'])},\n"
                f"      html_url: {json.dumps(r['html_url'])}\n"
                "    },"
            )
        repos_lines.append("  ],")
        repos_js = "\n".join(repos_lines)
        content = re.sub(r"  fallbackRepos:\s*\[.*?\],", lambda _m: repos_js, content, flags=re.DOTALL)

    if articles:
        art_lines = ["  articles: ["]
        for a in articles:
            art_lines.append(
                "    {\n"
                f"      source: {json.dumps(a['source'])},\n"
                f"      topic: {json.dumps(a['topic'])},\n"
                f"      image: {json.dumps(a['image'])},\n"
                f"      title: {json.dumps(a['title'])},\n"
                f"      desc: {json.dumps(a['desc'])},\n"
                f"      url: {json.dumps(a['url'])}\n"
                "    },"
            )
        art_lines.append("  ],")
        articles_js = "\n".join(art_lines)
        content = re.sub(r"  articles:\s*\[.*?\],", lambda _m: articles_js, content, flags=re.DOTALL)

    if videos:
        vid_lines = ["  videos: ["]
        for v in videos:
            vid_lines.append(
                "    {\n"
                f"      id: {json.dumps(v['id'])},\n"
                f"      thumb: {json.dumps(v['thumb'])},\n"
                f"      views: {int(v.get('views', 0))},\n"
                f"      title: {json.dumps(v['title'])},\n"
                f"      desc: {json.dumps(v['desc'])}\n"
                "    },"
            )
        vid_lines.append("  ],")
        videos_js = "\n".join(vid_lines)
        content = re.sub(r"  videos:\s*\[.*?\],", lambda _m: videos_js, content, flags=re.DOTALL)

    with open(DATA_JS_PATH, "w", encoding="utf-8") as f:
        f.write(content)
    print(f"[+] Successfully updated {DATA_JS_PATH}!")


def bump_cache_bust_in_index_html() -> None:
    if not os.path.exists(INDEX_HTML_PATH):
        return
    stamp = str(int(datetime.datetime.now(datetime.timezone.utc).timestamp()))
    with open(INDEX_HTML_PATH, "r", encoding="utf-8") as f:
        html = f.read()
    html = re.sub(r'(\./styles\.css)(?:\?v=[^"\']*)?', rf"\1?v={stamp}", html)
    html = re.sub(r'(\./js/(?:data|canvas|main)\.js)(?:\?v=[^"\']*)?', rf"\1?v={stamp}", html)
    with open(INDEX_HTML_PATH, "w", encoding="utf-8") as f:
        f.write(html)
    print(f"[+] Updated cache-bust version (?v={stamp}) in {INDEX_HTML_PATH}")


if __name__ == "__main__":
    pulse_articles = get_linkedin_pulse_articles()
    feed_posts = get_optional_linkedin_feed_posts(LINKEDIN_EMAIL, LINKEDIN_PASSWORD, LINKEDIN_TARGET_PROFILE)

    combined_linkedin = rank_by_views_and_recency(pulse_articles + feed_posts)
    existing_urls = {a["url"].rstrip("/") for a in combined_linkedin}
    final_articles = list(combined_linkedin)
    for st in STATIC_ARTICLES:
        if st["url"].rstrip("/") not in existing_urls:
            final_articles.append(st)

    print(f"[+] Total ranked articles ready: {len(final_articles)}")

    yt_videos = get_youtube_videos(YOUTUBE_API_KEY, YOUTUBE_CHANNEL_ID)
    print(f"[+] Total ranked YouTube videos ready: {len(yt_videos)}")

    gh_repos = get_github_repos(GITHUB_USERNAME)
    print(f"[+] Total star-sorted GitHub repos ready: {len(gh_repos)}")

    if final_articles or yt_videos or gh_repos:
        update_data_js(yt_videos, final_articles, gh_repos)
        bump_cache_bust_in_index_html()
    else:
        print("[-] No data fetched; js/data.js left unchanged.")
