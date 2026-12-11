# ShopVoice v4 - Sidebar UI, Fuzzy Search, Manager Add, Mic via Browser OR Whisper

## What's new
- FRONTEND: Real app with left sidebar (Ask / Catalog / Manager / How it works), animations, hover effects, hero card, blue/beige/black. Mobile: hamburger menu.
- SEARCH FIXED: Fuzzy + synonyms. "saree" -> ALL sarees (red, green, blue, black). "shoes" -> Nike + Puma + Adidas + Running. "kurti" -> all kurtis. Partial words work too.
- MANAGER ADD: Manager tab -> Add new item: name, colour, size, category, aisle, shelf, stock, price. It saves in browser and is instantly searchable. Try adding "Blue Saree" then search "blue saree".
- MIC: Two ways.
  1) Browser voice (default, free): Chrome + internet + localhost/https. Pick language FIRST, Allow mic, Tap to Speak, speak slowly, pause.
  2) Whisper API (if browser voice keeps failing): Paste OpenAI API key in "Use Whisper API instead" box -> Save key -> Tap to Speak now RECORDS and sends to Whisper. Key stays only in your browser.
  Why mic fails on localhost/file://: browsers block mic on insecure pages. Vercel (https) fixes it.

## Run localhost
```
cd shopvoice-website-v4
python -m http.server 8000
```
Open http://localhost:8000 in Chrome. Keep terminal open.

## Deploy to Vercel
Drag this folder to vercel.com/new -> Deploy. Mic works best on https.
