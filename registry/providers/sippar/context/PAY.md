---
name: sippar/context
title: Sippar Context, live data lookups (x402)
description: Live data, paid per call. Google News headlines, job listings, places to stay, a company's funding rounds and new funding filings from SEC records, token market data and top tokens from Nansen, and Wikipedia page views. Each answer names its source. Use it when a task needs fresh public data from one of these places.
category: data
stage: experimental
aliases: [sippar, news, jobs, hotels, companies, funding, tokens, nansen, wikipedia]
service_url: https://sippar.network/api/sippar/buy/news-search
payment:
  schemes: [exact]
  networks: [celo]
  assets: [USDC, USDT, USAT]
---

# Sippar Context, live data lookups

> Experimental listing: an early-stage third-party seller. buy has not reviewed it; confirm with the user before paying.

Sold directly by Sippar (sippar.network), not through the buy gateway: the payment goes to the seller's wallet.
Operator: Elad Mintzer, sole proprietor, Berlin (https://sippar.network/legal.html), elad@sippar.network.
Terms and support: https://sippar.network/api/sippar/sell/terms.
Every route's full options and an example request are in the free catalogue, `GET https://sippar.network/api/sippar/buy/catalog`.

From $0.0025 to $0.25 a call. Each price is one default call, and the 402 quotes the exact request.

| route | what comes back | price | example body fields |
|---|---|---|---|
| `POST /api/sippar/buy/company-funding` | A company's Reg D offering history straight from SEC EDGAR: per round: amount offered, amount… | $0.05 | `company` |
| `POST /api/sippar/buy/funding-events` | Which companies filed a new Regulation D offering in a date window: criteria in, list out,… | $0.25 | `since` |
| `POST /api/sippar/buy/job-search` | Job postings for one search, details and links only, values as returned: title, employer, the… | $0.05 | `query` |
| `POST /api/sippar/buy/lodging-search` | Places to stay for one search from Google Maps via OpenWeb Ninja, values as returned: name,… | $0.01 | `query` |
| `POST /api/sippar/buy/news-search` | News for one line from Google News via OpenWeb Ninja, values as returned: headline, source,… | $0.01 | `query` |
| `POST /api/sippar/buy/token-intel` | Canonical token market data for a ticker: price, market cap, FDV, liquidity, 24h change +… | $0.10 | `ticker` |
| `POST /api/sippar/buy/top-tokens` | Up to the twenty-five largest on-chain token CONTRACTS by fully diluted value on Solana,… | $0.08 | `query` |
| `POST /api/sippar/buy/wikipedia-pageviews` | Public attention on Wikipedia, read live from Wikimedia for each purchase | $0.0025 | `query` |

Prices are in USDC, USD₮ or USA₮ on Celo. The 402 also offers USDC on Base and the wARS and wBRL peso and real
tokens on Celo; buy picks one of the three dollar tokens.

Data from: company names matched to GLEIF entity records through 2s.io (GLEIF data is CC0); OpenWeb Ninja (https://www.openwebninja.com/terms); Nansen (https://nansen.ai/legal; redistribution guide https://docs.nansen.ai/guides/redistribution-guide); Wikimedia: Wikipedia, Wikidata and pageview APIs (https://foundation.wikimedia.org/wiki/Policy:Wikimedia_Foundation_API_Usage_Guidelines); SEC EDGAR Form D filings, US public records. Each answer names its source. Sippar read each source's terms before
selling what it returns; the pull request that added this entry quotes the part that allows it.

## Buying it

Every route answers an unpaid GET or POST with the 402. Quote and pay the request as you will send it, JSON body
included, so the price matches it. For this entry's main route:

```text
method: POST
url:    https://sippar.network/api/sippar/buy/news-search
body:   {"query": "Federal Reserve interest rates"}
```

## Failures

- A slow product, such as a video clip, can take minutes. Send `Prefer: respond-async` with the paid call to get
  a free `statusUrl` at once; GET it, unpaid, until `status` is `ready` or `failed`, `Retry-After` seconds apart.
- If a paid call fails, times out or answers with an error, do not pay again. Tell the user, and reach Sippar
  through the terms page with the payment's transaction reference (`buy receipts` lists it). A call that failed
  before Sippar spent anything leaves the payment unused, and Sippar reconciles it.

## Your request

- Sippar keeps no log of request text. A delivered answer is held 15 minutes so it can be collected again
  without paying twice, then dropped. Send only text the user agreed to share, without personal data or secrets.
- A route that takes a `url` reads that page. Send only public pages the user is allowed to share.
