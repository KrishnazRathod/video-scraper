# Video Scraper

Puppeteer opens a page, finds video URLs (or their download links), and streams each file into `downloads/`. Use it only on pages where you’re allowed to grab the media.

## Requirements

- Node.js 18+
- npm

## Getting Started

```bash
npm install
```

Create a `.env` file next to `package.json` and fill in:

```
TARGET_URLS=https://www.pexels.com/videos/
OUTPUT_DIR=downloads
HEADLESS=true
PAGE_WAIT_MS=2000
# PUPPETEER_EXEC_PATH=C:\Path\To\chrome.exe (optional)
```

Then run:

```bash
npm run scrape
```

What happens:

1. URLs from `TARGET_URLS` are split by comma.
2. Each URL gets selector settings from `config/selectors.js`.
3. Puppeteer loads the page (headless by default, set `HEADLESS=false` to watch).
4. Matching elements provide URLs, which Axios downloads into `downloads/`.

## Customizing

- Update `config/selectors.js` to add new domains or tweak selectors/attributes.
- Increase `PAGE_WAIT_MS` or set `waitFor` per domain when pages need extra time.
- Add helper logic in `src/utils.js` if you want different filenames or logging.

## Tests

```bash
npm test
```

## Stay Legal

Only download content you have permission to use and respect every site’s terms.