# Project 04 – Web Scraper for Headlines & Quotes

## Overview
This small Python project demonstrates how to scrape textual data from web pages using **`requests`** and **`BeautifulSoup`** (`bs4`). It includes:
- Robust HTTP request handling (custom User‑Agent, timeout, error handling).
- Two example scrapers:
  1. **Quotes** – pulls quote text, author, and tags from https://quotes.toscrape.com.
  2. **Headlines** – extracts headings (`<h1>`, `<h2>`, `<h3>`) from a news page (BBC in the example).
- Clean extraction with safe tag look‑ups and whitespace stripping.
- Output saved in two formats:
  - Human‑readable **`.txt`** (one JSON‑encoded line per record).
  - Structured **`.json`** with a top‑level timestamp and the data array.
- Modular, well‑commented code ready for extension.

## Project Structure
```
project4_web_scraper/
├─ scraper.py          # main script
├─ requirements.txt    # Python dependencies
├─ README.md           # this document
└─ output/             # generated files (created on first run)
```

## Prerequisites
- Python 3.8+ installed and added to your `PATH`.
- Internet access (for the live scraping examples).

## Setup
```powershell
# 1. Navigate to the project folder
cd "C:\Users\nandu\.gemini\antigravity\scratch\project4_web_scraper"

# 2. (Optional) Create a virtual environment
python -m venv venv
.\venv\Scripts\activate

# 3. Install dependencies
pip install -r requirements.txt
```

## Run the scraper
```powershell
python scraper.py
```
The script will:
1. Fetch the quotes page and write `output/quotes.txt` and `output/quotes.json`.
2. Fetch the BBC news homepage and write `output/headlines.txt` and `output/headlines.json`.
3. Print status messages to the console.

## Extending the scraper
- Add new `parse_…` functions for other sites.
- Adjust `HEADERS` or `TIMEOUT` as needed.
- Change the URLs in `main()` or accept command‑line arguments for flexibility.

---
*Enjoy experimenting with web scraping!*