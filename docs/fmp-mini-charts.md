# Conference Research Hub: FMP mini charts

This implementation uses a Netlify Function to create one-year SVG stock price sparklines. The original FMP API key and the proxy Bearer token are never embedded into the page or stored in the GitHub repository.

## Required Netlify environment variables

Configure these in **Netlify > Site configuration > Environment variables**, with the **Functions** scope and the development deploy context:

- `FMP_PROXY_BASE_URL`: your existing FMP proxy base URL, enter the actual proxy base URL in Netlify only (do not include it in repository files) (no trailing path like `/quote`).
- `FMP_PROXY_KEY`: the proxy Bearer token, **not** the original FMP API key. Treat as secret.

The Function requests `GET {FMP_PROXY_BASE_URL}/historical-price-eod/full?symbol=SYRA` with `Authorization: Bearer <FMP_PROXY_KEY>`.

The proxy must expose the same endpoint shape as FMP's stable historical-price-eod/full endpoint and return an array of `{symbol,date,open,high,low,close,volume}` rows. If your proxy instead requires `/stable/historical-price-eod/full`, adjust the server-side path in `netlify/functions/fmp-mini-chart.mjs` (do not add tokens to the query string).

## Verify after deploying

1. Redeploy the development branch after adding environment variables.
2. Open `https://development--msecosystem.netlify.app/api/fmp-mini-chart?symbol=SYRA`. It should return an SVG sparkline with an `As of YYYY-MM-DD` date.
3. For a development-only diagnostic JSON response, open `/api/fmp-mini-chart?symbol=SYRA&diagnostics=1` (two query parameters separated by a literal `&`). Repeat for `POWW`, `INX.V`, `CNO.V`.
4. Confirm the Research Hub displays the four company names, charts, registration buttons, and news links.
5. If a chart says `Chart unavailable`, check the Netlify Function logs for HTTP failures **without logging authorization headers, request URLs containing credentials, or upstream response bodies**. The backend deliberately does not expose such details.
6. Verify each ticker's availability and proxy market/exchange format; market data may be missing for thinly traded or Canadian listings.

The renderer shows one calendar year ending with the latest available trading day, not necessarily today. Older quote history is labeled `Historical as of ...` for transparency. Results cache at the CDN for six hours when available. Failures display a neutral SVG without fake data.

The site owner's FMP public display permissions must remain in effect for production deployment.
