# RateWise – Currency Converter

A responsive currency converter made with HTML, CSS and vanilla JavaScript.

## Features
- Convert amounts between 30 popular currencies
- Fetch latest available exchange rates from an external API
- Swap source and target currencies
- Display the exchange rate and provider update timestamp
- Cache rate responses in browser localStorage to reduce repeat requests
- Responsive desktop and mobile layout
- Input validation and API error handling

## API
Uses ExchangeRate-API Open Access:
`https://open.er-api.com/v6/latest/{BASE_CURRENCY}`

No API key is required. Rates are generally refreshed once every 24 hours, so they are latest available reference rates rather than tick-by-tick live market quotes. Attribution is included in the page.

## Run locally
Open `index.html` in a modern browser with an internet connection. The API requires internet access.

## GitHub Pages
1. Create a repository named `currency-converter`.
2. Upload `index.html`, `style.css`, `script.js`, and `README.md` to the repository root.
3. Open Settings → Pages.
4. Choose Deploy from a branch, select `main` and `/ (root)`, then Save.
5. Open the published Pages URL after deployment completes.

## Technologies
HTML5, CSS3, JavaScript Fetch API, REST API, DOM, localStorage.
