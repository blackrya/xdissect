# XDissect

Dissect any **X (Twitter) post** or **long-form X Article** into clean Markdown, original media links, real reach metrics, and sharp Quote Post drafts, with **zero login, zero cookies, and zero $200/mo X API key**.

**Live Web App (6 Languages):** https://minhanh.fun/xdissect/

---

## Features

| Feature | XDissect |
|---|---|
| **Full X Articles** | Extracts title, cover image, headings, lists, blockquotes, and code blocks cleanly |
| **Quote Tweets & Original Media** | Preserves quoted context and direct MP4 / JPG media links |
| **Reach Metrics** | Computes `Views / Followers` multiplier and `Bookmarks / Likes` save ratio |
| **Quote Engine v4 (41M+ combos)** | 6.9M+ grammar-locked combinations per language across 6 languages (`EN · VI · JA · ZH · ES · KO`) × 6 moods, 108 native referents/lang, zero `@handle` tags |
| **Deep Quote with AI** | 1-click links for ChatGPT, Claude, Grok + full untruncated Master Prompt copy (MrBeast + South Park `BUT / THEREFORE` framework) |
| **Dynamic Trending Radar** | Live Hacker News X-post radar via `/api/xdissect/trending` (20-min edge cache, zero hardcoded 3rd-party accounts) |
| **Zero Dependencies** | Pure Node.js `>= 18` ESM CLI + static Web UI |

---

## CLI Usage

```bash
# Run instantly via npx (no npm install required)
npx github:blackrya/xdissect https://x.com/username/status/1234567890

# Save clean Markdown to a file (Obsidian / Notion ready)
npx github:blackrya/xdissect https://x.com/username/status/1234567890 --out post.md

# Wrap with an AI analysis prompt for Claude / Cursor (en|vi|ja|zh|es|ko)
npx github:blackrya/xdissect https://x.com/username/status/1234567890 --prompt --lang en

# Structured JSON output for scripts and pipelines
npx github:blackrya/xdissect https://x.com/username/status/1234567890 --json
```

Or link globally:

```bash
npm link
xdissect https://x.com/username/status/1234567890
```

---

## Web App & Self-Hosting

Open `web/index.html` locally (auto-falls back to `api.vxtwitter.com`) or deploy alongside Cloudflare Pages Functions (`functions/api/xdissect.js` and `functions/api/xdissect/trending.js`) for full `fxtwitter` X Article support, edge caching, and dynamic trending discovery.

## License

MIT © 2026 [Mian Studio](https://minhanh.fun/) (`@mianmakes` / `blackrya`)
