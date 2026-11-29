import json
import os
import sys
from datetime import datetime
from typing import List, Dict, Any

import requests
from bs4 import BeautifulSoup

# ---------------------------------------------------------------------------
# Configuration
# ---------------------------------------------------------------------------
HEADERS = {
    "User-Agent": "Mozilla/5.0 (compatible; Project04WebScraper/1.0; +https://example.com)"
}
TIMEOUT = 10  # seconds

# Output directory (created if missing)
OUTPUT_DIR = os.path.join(os.path.dirname(__file__), "output")
os.makedirs(OUTPUT_DIR, exist_ok=True)

# ---------------------------------------------------------------------------
# Helper utilities
# ---------------------------------------------------------------------------
def fetch_url(url: str) -> str:
    """Fetch a URL with robust error handling.

    Returns the raw HTML text on success.
    Raises RuntimeError with a helpful message on failure.
    """
    try:
        response = requests.get(url, headers=HEADERS, timeout=TIMEOUT)
        response.raise_for_status()
        return response.text
    except requests.exceptions.RequestException as exc:
        raise RuntimeError(f"Failed to fetch {url!r}: {exc}") from exc


def clean_text(text: str) -> str:
    """Strip surrounding whitespace and collapse internal spaces."""
    return " ".join(text.strip().split())

def save_txt(filename: str, records: List[Dict[str, Any]]) -> None:
    """Save records to a human‑readable ``.txt`` file.

    Each record is written as a JSON string on its own line – easy to grep.
    """
    path = os.path.join(OUTPUT_DIR, filename)
    with open(path, "w", encoding="utf-8") as f:
        for rec in records:
            f.write(json.dumps(rec, ensure_ascii=False) + "\n")
    print(f"✔ Saved TXT: {path}")


def save_json(filename: str, records: List[Dict[str, Any]]) -> None:
    """Save records to a pretty‑printed ``.json`` file with a timestamp."""
    payload = {
        "scraped_at": datetime.utcnow().isoformat() + "Z",
        "source": filename.replace(".json", ""),
        "data": records,
    }
    path = os.path.join(OUTPUT_DIR, filename)
    with open(path, "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, indent=2)
    print(f"✔ Saved JSON: {path}")

# ---------------------------------------------------------------------------
# Specific scrapers
# ---------------------------------------------------------------------------
def scrape_quotes() -> List[Dict[str, Any]]:
    """Scrape quotes from https://quotes.toscrape.com.

    Returns a list of dictionaries with ``text``, ``author`` and ``tags``.
    """
    url = "https://quotes.toscrape.com"
    html = fetch_url(url)
    soup = BeautifulSoup(html, "html.parser")
    quotes_el = soup.select("div.quote")
    results: List[Dict[str, Any]] = []
    for el in quotes_el:
        text_el = el.select_one("span.text")
        author_el = el.select_one("small.author")
        tags_el = el.select("div.tags a.tag")
        text = clean_text(text_el.get_text()) if text_el else ""
        author = clean_text(author_el.get_text()) if author_el else ""
        tags = [clean_text(t.get_text()) for t in tags_el] if tags_el else []
        results.append({"text": text, "author": author, "tags": tags})
    return results


def scrape_headlines() -> List[Dict[str, Any]]:
    """Scrape headlines from a news front page (BBC as an example).

    Returns a list of dictionaries with ``level`` (h1/h2/h3) and ``text``.
    """
    url = "https://www.bbc.com/news"
    html = fetch_url(url)
    soup = BeautifulSoup(html, "html.parser")
    # Look for common heading tags – BBC uses many CSS classes, so we fall back to tag names.
    headline_tags = soup.find_all(["h1", "h2", "h3"])  # type: ignore[arg-type]
    results: List[Dict[str, Any]] = []
    for tag in headline_tags:
        level = tag.name
        text = clean_text(tag.get_text())
        if text:  # ignore empty headings
            results.append({"level": level, "text": text})
    return results

# ---------------------------------------------------------------------------
# Main driver
# ---------------------------------------------------------------------------
def main() -> None:
    # Quotes
    try:
        quotes = scrape_quotes()
        save_txt("quotes.txt", quotes)
        save_json("quotes.json", quotes)
    except Exception as exc:
        print(f"[Error] while scraping quotes: {exc}", file=sys.stderr)

    # Headlines
    try:
        headlines = scrape_headlines()
        save_txt("headlines.txt", headlines)
        save_json("headlines.json", headlines)
    except Exception as exc:
        print(f"[Error] while scraping headlines: {exc}", file=sys.stderr)

if __name__ == "__main__":
    main()
