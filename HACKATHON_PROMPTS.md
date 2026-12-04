# AITradeLens — Step-by-Step Build Prompts
JustBuildLah 2026 · Paste each prompt into Google AI Studio one at a time.
After each step, copy the HTML output and paste into Claude Code to verify before moving on.

---

## STEP 1 — UI Shell

Paste this into Google AI Studio:

```
I am building AITradeLens — a Bloomberg terminal-style AI stock analyst app that runs in the browser.

Build me a single HTML file with just the UI shell — no data, no API calls yet.

DESIGN REQUIREMENTS:
- Dark theme: page background #0a0a0a, panel background #111, border colour #222
- Accent colours: cyan #00e5ff (primary), green #00ff88 (bullish), red #ff4444 (bearish)
- Fonts: load JetBrains Mono and Space Grotesk from Google Fonts
- Fully responsive — works on mobile and desktop

LAYOUT:
1. Top bar: "AITradeLens" logo on left, "🔊 Read" button, "⚙ API Key" button on right
2. Below top bar: ticker text input (placeholder "Enter ticker e.g. NVDA") + blue "▶ ANALYSE" button
3. Watchlist chips row: GOOG · NVDA · AAPL · TSLA · SPY · BTC · ETH · XAU (clicking fills the input)
4. Price header row: shows ticker, price, change %, company name (all placeholder text for now)
5. Main 3-column analysis grid (shown after analyse — hidden by default):
   - Column 1: "GOOG — AI VERDICT" panel (placeholder green BULLISH badge, 75% confidence, placeholder summary text, trade idea section with Entry / Stop Loss / Take Profit rows)
   - Column 2: "FUNDAMENTAL SCORECARD" panel (3 score tiles: Momentum 2/5, Valuation —, Risk 0/1; then rows of placeholder pass/fail checks)
   - Column 3: "CHART · TECHNICAL & NEWS" panel (empty canvas placeholder 180px tall, Technical Analysis text, News Sentiment label, Latest Headlines section)
6. Chat section below the grid: title "ASK YOUR AI ANALYST", a row of cyan chip buttons (Why BULLISH? · How long will this rally last? · Is this a good entry right now? · What's the downside scenario?), a text input with a mic button and "▶ Ask" button
7. Bottom status bar: left side shows "GEMINI API · YAHOO FINANCE · [TICKER] · [PRICE]", right shows "AI: Gemini 2.0 Flash"

Output the complete HTML file. Use inline CSS only — no external CSS files.
```

---

## STEP 2 — Live Chart

Paste this into Google AI Studio (send the full HTML from Step 1 first, then add):

```
Now add a live candlestick chart to the HTML file above.

DATA SOURCE:
Fetch OHLCV data from this URL (replace TICKER with the actual ticker):
https://ao-proxy.maiapps99.workers.dev/?url=https://query1.finance.yahoo.com/v8/finance/chart/TICKER?interval=1d&range=3mo

The response is Yahoo Finance JSON. Extract from:
response.chart.result[0].indicators.quote[0] → open, high, low, close, volume arrays
response.chart.result[0].meta.regularMarketPrice → current price
response.chart.result[0].meta.longName → company name

CHART REQUIREMENTS:
- Draw on the HTML Canvas element in Column 3 using the Canvas 2D API (no chart libraries)
- Candlestick body: green (#00ff88) if close >= open, red (#ff4444) if close < open
- Thin wick lines above and below each candle
- EMA9 overlay line in cyan (#00e5ff)
- EMA20 overlay line in amber (#ffaa00)
- Volume bars at the bottom 20% of the chart, same colour as candle
- Dark background #0a0a0a inside the chart
- After fetching, update the price header with real ticker, price, change %

When the user clicks ANALYSE or a watchlist chip, fetch the data and draw the chart.
Show a loading spinner while fetching.
If fetch fails, try these fallback proxy URLs in order:
1. https://corsproxy.io/?url=https://query1.finance.yahoo.com/v8/finance/chart/TICKER?interval=1d&range=3mo
2. https://api.allorigins.win/raw?url=https://query1.finance.yahoo.com/v8/finance/chart/TICKER?interval=1d&range=3mo

Output the complete updated HTML file.
```

---

## STEP 3 — Gemini AI Verdict

Paste this into Google AI Studio:

```
Now add the Gemini AI analysis to the HTML file.

When the user clicks ANALYSE, after the chart loads, call the Gemini API to generate an AI verdict.

GEMINI API CALL:
POST https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=GEMINI_KEY
Content-Type: application/json

Body:
{
  "contents": [{ "parts": [{ "text": YOUR_PROMPT }] }],
  "generationConfig": { "temperature": 0.3, "maxOutputTokens": 800 }
}

THE PROMPT TO SEND TO GEMINI:
"You are a professional quantitative analyst. Analyse this asset and return ONLY valid JSON (no markdown).

TICKER: [ticker]
LAST 10 CLOSING PRICES: [last 10 closes]
EMA9: [latest EMA9 value]
EMA20: [latest EMA20 value]
VOLUME TREND: [increasing/decreasing based on comparing recent 5 vs earlier 5 volume average]
RECENT NEWS: [news headlines if available, else 'No recent news']

Return this exact JSON:
{
  'signal': 'BULLISH' or 'BEARISH' or 'NEUTRAL',
  'confidence': number 0-100,
  'summary': '2-3 sentence verdict',
  'technical': 'technical observation with key price levels',
  'fundamental': 'fundamental health assessment',
  'news_sentiment': 'POSITIVE' or 'NEGATIVE' or 'NEUTRAL',
  'news_summary': 'what the news means for this asset',
  'entry': 'price or range',
  'stop_loss': 'price',
  'take_profit': 'price',
  'timeframe': 'e.g. 2-4 weeks',
  'risk_rating': 'LOW' or 'MEDIUM' or 'HIGH',
  'key_risk': 'one sentence main risk'
}"

DISPLAY THE RESULT:
- Column 1: Show signal as large coloured badge (green=BULLISH, red=BEARISH, grey=NEUTRAL), confidence %, summary text, risk rating, timeframe, trade idea with entry/SL/TP
- Column 3: Show verdict.technical in Technical Analysis section, verdict.news_sentiment + verdict.news_summary in News Sentiment section

GEMINI KEY STORAGE:
- Store Gemini API key in localStorage with key 'ao_gemini_key'
- The ⚙ API Key button opens a settings modal to enter and save keys
- If key is missing, show "Click ⚙ API Key to add your Gemini key" message

Also add a fallback: if Gemini fails, try OpenRouter at https://openrouter.ai/api/v1/chat/completions with model 'google/gemma-4-31b-it:free' using Bearer token from localStorage key 'ao_openrouter_key'.

Show which model answered in the bottom status bar.

Output the complete updated HTML file.
```

---

## STEP 4 — Chat + Fundamental Scorecard

Paste this into Google AI Studio:

```
Now add two features to the HTML file:

FEATURE A — CONVERSATIONAL CHAT:
When user clicks a chip button or types in the chat input and clicks Ask:
- Build a prompt that includes the full analysis context (ticker, signal, summary, entry/SL/TP from the last analysis)
- Send to Gemini (same API as before), ask it to answer the user's question about this specific stock
- Display the response in a chat bubble below the input
- Keep a running chat history array and include the last 3 exchanges in every new prompt for context
- Show a loading spinner while waiting
- After response appears, show 3 new suggested follow-up chips

FEATURE B — FUNDAMENTAL SCORECARD:
Compute these checks from chart data only (no extra API calls):

PRICE MOMENTUM (5 checks):
- M1: 3-month return > 5% → compare first close vs last close
- M2: 1-month trend positive → compare close 20 days ago vs today
- M3: EMA9 above EMA20 (uptrend cross)
- M4: Price near 3-month high (within top 30% of range)
- M5: Volume expanding (recent 10-day avg vs full period avg)

VALUATION CHECK (2 checks):
- V1: Price trend (3-month return value shown)
- V2: Trend structure (EMA cross status shown)

RISK PROFILE (1 check):
- R1: Annualised volatility < 40% (compute as: stddev of daily returns × sqrt(252))

Display each check with ✓ or ✗ icon, label, and computed value.
Show total score e.g. "2/5 PASS" for momentum.

Output the complete updated HTML file.
```

---

## STEP 5 — Gemini Vision (Chart Pattern Recognition)

Paste this into Google AI Studio:

```
Now add one final feature to the HTML file: Gemini Vision chart analysis.

After the chart draws, show a cyan button below it:
"🔍 Ask Gemini: What does this chart show?"

When clicked:
1. Take the chart canvas as a base64 PNG image: canvas.toDataURL('image/png')
2. Remove the data URL prefix to get the raw base64 string
3. Call Gemini API with BOTH text and image:

POST https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=GEMINI_KEY

Body:
{
  "contents": [{
    "parts": [
      { "text": "You are a professional chart analyst. Look at this price chart for [TICKER]. Identify: 1) Trend direction (uptrend/downtrend/sideways) 2) Any visible chart patterns (head & shoulders, double top/bottom, triangle, flag, cup & handle etc) 3) Key support and resistance levels 4) Volume trend 5) Overall visual verdict: BULLISH, BEARISH, or NEUTRAL. Be specific. Under 120 words." },
      { "inline_data": { "mime_type": "image/png", "data": "[BASE64_STRING]" } }
    ]
  }],
  "generationConfig": { "temperature": 0.2, "maxOutputTokens": 300 }
}

4. Display the response in a styled box below the button with label "🔭 Gemini Chart Vision:"
5. Show loading state on the button while waiting ("⏳ Gemini is reading the chart...")
6. If Gemini fails, try with model gemini-1.5-flash as fallback
7. Show any error message in the result box (never fail silently)

This feature shows Gemini 4's multimodal capability — it literally reads the chart image.

Output the complete updated HTML file. This is the final version.
```

---

## After each step — paste the HTML output here in Claude Code

Say: "Here is the HTML from Step [N]" and paste the code.
Claude will check it works and tell you if anything needs fixing before you move to the next step.

---
*Written: 4 Dec 2026 · JustBuildLah 2026 prep*
