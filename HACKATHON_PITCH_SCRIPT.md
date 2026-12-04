# AITradeLens — Pitch Script & Judge Q&A
JustBuildLah 2026 · Hackathon day reference

---

## The Pitch (10s + 15s + 10s + 10s + Live Demo)

### 10s — Problem
> "90% of retail investors have all the data they need on Yahoo Finance or Barchart.
> But they still don't know what to DO with it.
> The last mile — from data to decision — is missing."

### 15s — Solution
> "AITradeLens is a Bloomberg terminal in your browser.
> Type any ticker — you get a live candlestick chart, an AI verdict: BULLISH, BEARISH, or NEUTRAL, a complete trade plan with entry, stop loss and take profit — and then you can have a real conversation with your AI analyst to ask follow-up questions.
> All free. No login. Opens in Chrome."

### 10s — Our edge
> "We built a 6-provider AI fallback chain.
> If Gemini's quota hits, we silently switch to OpenRouter, Cerebras, Groq — all free.
> The app literally never goes dark.
> And you can see in the status bar exactly which model just answered you."

### 10s — Impact
> "Retail traders in Singapore, Malaysia, Indonesia — 50 million people who trade but can't afford Bloomberg.
> We charge nothing for the tool. Revenue comes from MaiApps' AI consulting services for SMEs who want this embedded in their own platforms."

### Live Demo
*(Run these in this exact order — pre-load the page, keys already set)*

1. Type **NVDA** → ▶ ANALYSE → show chart loading + spinner disappearing → verdict card appears
2. Point to the **status bar** → "See? Gemini answered that in under 3 seconds"
3. Click **🔍 Ask Gemini: What does this chart show?** → "This is Gemini Vision — it's literally reading the chart image and identifying patterns"
4. Click **"Is this a good entry right now?"** chip → show chat response
5. Click **▶ Brief** → show watchlist running 4 assets live
6. If judges ask about API failure → open Settings → delete the Gemini key → save → analyse again → "Now watch it fall back to OpenRouter"

---

## Judge Q&A — Prep Answers

### "Why this problem?"
> "I'm a solo trader myself. I spend 20 minutes reading charts and news, then another 20 trying to decide if I should buy. I wanted one screen that gives me the verdict and the trade plan in 10 seconds."

### "What makes it different?"
> "Three things together that no free tool does: live market data, an AI verdict with an actual trade plan, and a conversation. ChatGPT has no live data. Yahoo Finance has no AI verdict. TradingView has no chat. We combined all three, free, in a single HTML file."

### "What is actually built?" *(technical judges)*
> "Single HTML file — no framework, no build step, no server. Canvas API for the candlestick chart. Yahoo Finance v8/chart endpoint through a Cloudflare Worker CORS proxy for data. Gemini 4 (`gemini-2.0-flash`) as the primary model, with five fallback providers in a try/catch chain. The fundamental scorecard is computed entirely from chart math — EMA crossovers, volatility, volume trend — because Yahoo's fundamentals endpoint requires auth cookies we can't use from a browser."

### "What if an API fails?"
> "We built a 6-provider fallback chain: Gemini → OpenRouter (5 free models) → Cerebras → SambaNova → Groq → Claude Haiku. Each provider is tried in order. The status bar shows which model actually answered. Even if every free quota hits at once, it falls back to the paid Anthropic key as a last resort. The app never shows an error to the user unless literally every key is missing."

### "How will it scale?"
> "The app has no backend to scale — it's a static file. The Cloudflare Worker runs on their free tier (100k requests/day). Each user's AI calls go directly from their browser to the AI provider using their own API key — so there's no shared quota to exhaust. A million users costs us nothing extra."

### "Infra + API costs?"
> "Cloudflare Worker: free tier, $0. Yahoo Finance: free public endpoint, $0. Gemini 2.0 Flash: free tier, $0 for most usage. OpenRouter/Cerebras/Groq fallbacks: all free. Total ongoing cost to run this for the demo: $0. If a user wants to use Anthropic as backup, they pay their own API key — we're not in that chain."

### "How do you protect user data?"
> "API keys are stored in the user's own browser localStorage — never sent to our servers, never hardcoded in the HTML. The app has no login, no account, no database. We added a disclaimer: 'For educational purposes only. Not financial advice.' Market data from Yahoo Finance is public. The only outbound calls are to Yahoo Finance (public) and whichever AI provider the user configured with their own key."

---

## Rubric self-score

| Criterion | Weight | Our score | Why |
|---|---|---|---|
| Technical execution — core works live, not mocked | 25% | Strong | Live Yahoo Finance data + real AI calls + 6-provider fallback demonstrated |
| Innovation — new combination, not a wrapper | 20% | Strong | Live data + AI verdict + trade plan + chat + fallback chain in one HTML file |
| Problem understanding — named user + one stat | 15% | Medium | Retail traders (50M in SEA) · Bloomberg costs $24K/yr |
| Impact — who uses it, who pays | 15% | Medium | Free for traders · Revenue via MaiApps consulting |
| Demo — scripted + rehearsed | 15% | Strong | Script above, 5 steps rehearsed |
| UX — one clean flow | 10% | Strong | Bloomberg terminal dark UI, single input → full analysis |

---

## Backup plan if live demo breaks

1. **Gemini quota hit:** Open Settings, confirm OpenRouter key is set, re-analyse — status bar shows fallback provider
2. **Yahoo Finance blocked:** We have 4 proxy fallback tiers — `corsproxy.io`, `allorigins.win`, `codetabs`
3. **No internet:** Show the last-loaded analysis (page caches last state in DOM)
4. **Complete failure:** Walk judges through the code — single HTML file, 1,800 lines, all readable

---

*Last updated: 2 Dec 2026 · v32*
