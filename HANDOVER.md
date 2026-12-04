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
*Written: 4 Dec 2026 · Session with Claude Sonnet 4.6*
