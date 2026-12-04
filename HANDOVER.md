# HANDOVER — AITradeLens Hackathon
**JustBuildLah 2026 · Sat 5 Dec · Everest room (Prompt Builders track)**
**Building session: 10:45am–4pm · Submit by 3:30–4:00pm**

---

## What we built
**AITradeLens** — Bloomberg terminal in a browser. Single HTML file.
- Live candlestick chart (Yahoo Finance via Cloudflare Worker proxy)
- AI verdict: BULLISH / BEARISH / NEUTRAL + trade plan (entry, SL, TP)
- **Gemini Vision** — reads the chart image and identifies patterns (NEW, built tonight)
- Conversational chat with AI analyst
- Daily Market Brief (runs all 4 watchlist tickers at once)
- 6-provider AI fallback chain (Gemini → OpenRouter → Groq → etc.)

---

## Files
| File | What it is |
|---|---|
| `HACKATHON_aittradelens_v34.html` | THE APP — single HTML file, everything in here |
| `Dockerfile` + `nginx.conf` | Cloud Run deployment (nginx on port 8080) |
| `HACKATHON_PITCH_SCRIPT.md` | Full pitch script + judge Q&A answers |
| `HACKATHON_README.md` | GitHub README for submission |

**GitHub repo:** `maiapps/alphaoracle` · branch `hackathon2`
**GitHub Pages URL:** `https://maiapps.github.io/alphaoracle/HACKATHON_aittradelens_v34.html`
**Git remote name:** `alphaoracle` (NOT origin) → push with `git push alphaoracle hackathon2`

---

## Gemini API key
Vera's key (Dec 4 2026, new format): starts with `AQ.Ab8RN6...`
- New Google key format — does NOT start with `AIzaSy` anymore, that's normal
- Enter it in the app: click ⚙ Settings → Gemini API Key → Save
- Keys are stored in browser localStorage only (never hardcoded)

**Current Gemini model list in the app (line ~789):**
```
['gemini-2.0-flash', 'gemini-2.5-flash', 'gemini-2.0-flash-lite', 'gemini-1.5-flash', 'gemini-1.5-flash-latest']
```
If all 404 → ask a Google mentor at the event for the correct model name for Dec 2026.
They are ON SITE specifically to help. Ask Ivan Leo or Gabby Ong.

---

## What works / what to test first
- Chart loads ✅ (Cloudflare Worker proxy at `https://ao-proxy.maiapps99.workers.dev`)
- News loads ✅
- AI verdict ⚠️ — Gemini returning 404 on GitHub Pages. Test tonight with Vera's key.
- Gemini Vision ✅ (newly added — button appears below chart after analysis)
- Chat ✅ (falls back to OpenRouter if Gemini fails)

---

## Cloud Run deployment (REQUIRED for submission)
Claim $50 credits first: `goo.gle/justbuildlah-credits`

Then run these commands (replace `YOUR_PROJECT_ID`):

```bash
# 1. Set project
gcloud config set project YOUR_PROJECT_ID

# 2. Build and push container
gcloud builds submit --tag gcr.io/YOUR_PROJECT_ID/aittradelens

# 3. Deploy to Cloud Run
gcloud run deploy aittradelens \
  --image gcr.io/YOUR_PROJECT_ID/aittradelens \
  --platform managed \
  --region asia-southeast1 \
  --allow-unauthenticated \
  --port 8080

# 4. It prints a URL like https://aittradelens-xxxx-as.a.run.app
# That is your submission URL
```

Working directory must be `C:\VeraLee\mAI\PredictionBot` (has the Dockerfile).

---

## Demo script (5 steps for judges)
1. Type **NVDA** → ANALYSE → chart + verdict appears
2. Click **🔍 Ask Gemini: What does this chart show?** → Gemini Vision reads the chart
3. Click **"Is this a good entry right now?"** chat chip → AI responds
4. Click **▶ Brief** → runs all 4 watchlist tickers
5. If asked about resilience → Settings → delete Gemini key → Analyse → shows fallback to OpenRouter

**Pitch line:** *"The last mile from data to decision — free, in your browser, powered by Gemini."*

---

## Submission checklist
- [ ] Live Cloud Run URL
- [ ] Public GitHub repo: `github.com/maiapps/alphaoracle` (branch `hackathon2`)
- [ ] Demo video (3 min max) — record on phone or screen capture
- [ ] Scan QR code at event for Prompt Builder Form

---

## Prompts to paste into Claude Code tomorrow

### If Gemini is still broken — ask this:
```
I'm at JustBuildLah 2026 hackathon. My app HACKATHON_aittradelens_v34.html
calls Gemini API but all models return 404. My key starts with AQ.Ab8 (new 
Dec 2026 format). The models I'm trying: gemini-2.0-flash, gemini-2.5-flash,
gemini-2.0-flash-lite. What is the correct model name for Dec 2026?
Fix the GEMINI_MODELS array in the file and push to git remote alphaoracle branch hackathon2.
```

### If you need to deploy to Cloud Run — ask this:
```
I'm at JustBuildLah 2026 hackathon. I need to deploy HACKATHON_aittradelens_v34.html
to Google Cloud Run. I have the Dockerfile and nginx.conf already in 
C:\VeraLee\mAI\PredictionBot. I've claimed my $50 credits and my project ID is 
[PASTE YOUR PROJECT ID]. Give me the exact gcloud commands to build and deploy.
```

### If you want to add a feature — ask this:
```
I'm at JustBuildLah 2026 hackathon building AITradeLens (HACKATHON_aittradelens_v34.html).
Add [DESCRIBE FEATURE]. Keep it as a single HTML file. After editing, commit and push 
to git remote alphaoracle branch hackathon2.
```

### To push any changes:
```
git add HACKATHON_aittradelens_v34.html && git commit -m "your message" && git push alphaoracle hackathon2
```

---

## Tonight before bed
1. Open `https://maiapps.github.io/alphaoracle/HACKATHON_aittradelens_v34.html`
2. Settings ⚙ → paste Gemini key (`AQ.Ab8...`) → Save
3. Type NVDA → ANALYSE → check if AI verdict works
4. If it works: you're ready. Practice the 5-step demo above.
5. If it fails: tell Claude Code what error you see

---

## Prompt to rebuild the app in Google AI Studio (Gemini)

Go to `aistudio.google.com` → New prompt → paste this:

---

```
Build me a single HTML file called AITradeLens — a Bloomberg terminal-style AI stock analyst that runs entirely in the browser with no backend and no framework.

DESIGN:
- Dark theme: background #0a0a0a, accent cyan #00e5ff, green #00ff88, red #ff4444
- Font: JetBrains Mono for data, Space Grotesk for headings (load from Google Fonts)
- 3-column layout after analysis: left = AI Verdict, centre = Fundamental Scorecard, right = Chart + News
- Status bar at bottom showing which AI model responded

FEATURES TO BUILD:

1. TICKER INPUT + ANALYSE BUTTON
- Text input for ticker (e.g. NVDA, GOOG, BTC-USD, GC=F)
- Watchlist chips: GOOG, NVDA, AAPL, TSLA, SPY, BTC, ETH, XAU
- ANALYSE button triggers everything

2. LIVE CANDLESTICK CHART
- Fetch OHLCV data from Yahoo Finance v8 API via this CORS proxy:
  https://ao-proxy.maiapps99.workers.dev/?url=https://query1.finance.yahoo.com/v8/finance/chart/TICKER?interval=1d&range=3mo
- Draw chart on HTML Canvas (custom renderer — no libraries)
- EMA9 overlay in cyan, EMA20 overlay in amber
- Show volume bars at bottom

3. AI VERDICT (left column)
- Call Gemini API: POST https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=API_KEY
- Pass: ticker, last 10 closes, EMA9, EMA20, volume trend, recent news headlines
- Ask Gemini to return JSON: { signal: "BULLISH"|"BEARISH"|"NEUTRAL", confidence: 0-100, summary, technical, fundamental, news_sentiment, news_summary, entry, stop_loss, take_profit, timeframe, risk_rating, key_risk }
- Display: large BULLISH/BEARISH/NEUTRAL badge with colour, confidence %, summary text, trade plan (entry/SL/TP)

4. FUNDAMENTAL SCORECARD (centre column)
- Compute from chart data only (no paid API):
  - Price Momentum (5 checks: 3-month return, 1-month trend, EMA cross, near 3-month high, volume expanding)
  - Valuation Check (price trend, EMA structure)
  - Risk Profile (annualised volatility)
- Show pass/fail for each check with values

5. GEMINI VISION — CHART PATTERN RECOGNITION
- Button below chart: "🔍 Ask Gemini: What does this chart show?"
- Take canvas.toDataURL('image/png') as base64
- Send to Gemini vision API as inline_data with mime_type image/png
- Ask Gemini to identify: trend direction, chart patterns (H&S, double top, triangle, flag etc), support/resistance levels, volume trend, overall verdict
- Display result below chart

6. CONVERSATIONAL CHAT
- "Ask your AI analyst" section with preset chips: Why BULLISH?, How long will this rally last?, Best strategy, What technical levels?, What would change outlook?, Is this a good entry?, Downside scenario?, How risky?, Realistic profit target?
- Free text input + Ask button
- Pass full analysis context in every message so AI remembers what it said

7. DAILY MARKET BRIEF
- "▶ Brief" button runs analysis on all 4 watchlist tickers sequentially
- Shows progress and summary for each

8. MULTI-LLM FALLBACK CHAIN (try in order, skip on error)
- Step 1: Gemini 2.0 Flash (primary)
- Step 2-5: OpenRouter free models via https://openrouter.ai/api/v1/chat/completions
  Models: google/gemma-4-31b-it:free, meta-llama/llama-3.2-3b-instruct:free, nvidia/nemotron-3-nano-30b-a3b:free
- Step 6: Groq via https://api.groq.com/openai/v1/chat/completions, model: llama3-8b-8192
- Step 7: Anthropic Claude Haiku (last resort)
- Status bar shows which model answered

9. SETTINGS PANEL (⚙ API Key button top right)
- Store API keys in localStorage only — NEVER hardcode
- Fields: Gemini API Key, OpenRouter API Key, Groq API Key, Anthropic API Key, Cloudflare Worker URL
- Save/close buttons

10. VOICE FEATURES
- "🔊 Read Analysis" button — uses browser SpeechSynthesis to read the verdict aloud
- Mic button on chat input — uses browser SpeechRecognition (Chrome) for voice questions

11. PRICE ALERTS
- "🔔 Alert" button — set price above/below threshold
- Check every 2 minutes, trigger browser Notification API when hit

TECHNICAL REQUIREMENTS:
- Pure HTML/CSS/JS — zero frameworks, zero npm, zero build step
- Everything in one .html file
- API keys from localStorage via getSettings() function
- All fetch calls with AbortSignal.timeout(30000)
- Try/catch on every provider, skip on 404/429/503, fall through to next
- Mobile responsive (works on phone width)
- PWA: add manifest and service worker for install-to-homescreen

NEWS:
- Fetch from: https://ao-proxy.maiapps99.workers.dev/?url=https://query2.finance.yahoo.com/v2/finance/news?tickers=TICKER&count=5
- Display latest 3 headlines with source and time

DISCLAIMER at bottom: "For educational purposes only. Not financial advice."

Output the complete, working, single HTML file. Make it production-quality.
```

---
*Written: 4 Dec 2026 · Session with Claude Sonnet 4.6*
