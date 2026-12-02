---
name: sippar/context
title: Sippar Context, live data lookups (x402)
description: Live data, paid per call. Public posts from LinkedIn, Facebook, Instagram, TikTok, Threads, Hacker News and public forums, YouTube videos, Google News, job listings, places to stay, company funding from SEC filings, token data from Nansen, App Store data and US healthcare records. Each answer names its source. Use it when a task needs fresh public data from one of these places.
category: data
stage: experimental
aliases: [sippar, social, linkedin, instagram, tiktok, news, jobs, hotels, companies, tokens, youtube]
service_url: https://sippar.network/api/sippar/sell/news-search
payment:
  schemes: [exact]
  networks: [celo]
  assets: [USDC, USDT, USAT]
---

# Sippar Context, live data lookups

> Experimental listing: an early-stage third-party seller. buy has not reviewed it; confirm with the user before paying.

Sold directly by Sippar (sippar.network), not through the buy gateway: the payment goes to the seller's wallet.
Terms and support: https://sippar.network/api/sippar/sell/terms. Contact: the address on that page.
Every route's full options and an example request are in the free catalogue, `GET https://sippar.network/api/sippar/sell/catalog`.

From $0.01 to $0.25 a call. Each price is one default call, and the 402 quotes the exact request.

| route | what comes back | price | example body fields |
|---|---|---|---|
| `POST /api/sippar/sell/app-store` | Public Apple App Store data, bought live for each request from an Apify Actor (Apple App… | $0.02 | `query` |
| `POST /api/sippar/sell/community-forums` | Public Mastodon, Lemmy and Discourse data, bought live from an Apify Actor for each request… | $0.02 | `query` |
| `POST /api/sippar/sell/company-funding` | A company's Reg D offering history straight from SEC EDGAR: per round: amount offered, amount… | $0.05 | `company` |
| `POST /api/sippar/sell/facebook-social` | Facebook and Instagram ads from the Meta Ad Library, and a public page's recent posts, as the… | $0.03 | `query` |
| `POST /api/sippar/sell/funding-events` | Which companies filed a new Regulation D offering in a date window: criteria in, list out,… | $0.25 | `since` |
| `POST /api/sippar/sell/hacker-news` | Hacker News, read live for each request through an Apify Actor and priced per kind (the 402… | $0.05 | `query` |
| `POST /api/sippar/sell/healthparse` | HealthParse's US public healthcare records, unchanged, state-wide: hospitals, nursing homes,… | $0.08 | `query` |
| `POST /api/sippar/sell/instagram-social` | Public Instagram data, ten results a call, each kind bought live from an Apify Actor and… | $0.04 | `query` |
| `POST /api/sippar/sell/job-search` | Job postings for one search, details and links only, values as returned: title, employer, the… | $0.05 | `query` |
| `POST /api/sippar/sell/linkedin-social` | Public LinkedIn posts matching a query: for each post the link, publish date, author (name,… | $0.03 | `query` |
| `POST /api/sippar/sell/lodging-search` | Places to stay for one search from Google Maps via OpenWeb Ninja, values as returned: name,… | $0.01 | `query` |
| `POST /api/sippar/sell/motion-components` | Animated React components (Tailwind CSS, Motion) from nine MIT-licensed shadcn registries:… | $0.02 | `query` |
| `POST /api/sippar/sell/news-search` | News for one line from Google News via OpenWeb Ninja, values as returned: headline, source,… | $0.01 | `query` |
| `POST /api/sippar/sell/threads-social` | Public Meta Threads data, bought live from an Apify Actor for each request and priced per… | $0.10 | `query` |
| `POST /api/sippar/sell/tiktok-social` | Public TikTok videos, bought live from an Apify Actor by Clockworks for each request and… | $0.07 | `query` |
| `POST /api/sippar/sell/token-intel` | Canonical token market data for a ticker: price, market cap, FDV, liquidity, 24h change +… | $0.10 | `ticker` |
| `POST /api/sippar/sell/top-tokens` | Up to the twenty-five largest on-chain token CONTRACTS by fully diluted value on Solana,… | $0.08 | `query` |
| `POST /api/sippar/sell/video-search` | Public YouTube videos | $0.03 | `query` |

Prices are in USDC, USD₮ or USA₮ on Celo. The 402 also offers USDC on Base and the wARS and wBRL peso and real
tokens on Celo; buy picks one of the three dollar tokens.

Data from: Apify (https://docs.apify.com/legal/general-terms-and-conditions); company names matched to GLEIF entity records through 2s.io (GLEIF data is CC0); Social Fetch (https://socialfetch.dev/terms); HealthParse by ParseData (https://parsedata.io/terms); OpenWeb Ninja (https://www.openwebninja.com/terms); Nansen (https://nansen.ai/legal); ScrapeMole (https://scrapemole-api-mainnet.scrapemole.workers.dev/terms); SEC EDGAR Form D filings, US public records; MIT-licensed open-source component registries, each named in the answer. Each answer names its source; the terms of each source named here allow
reselling what it returns.

## Buying it

Every route answers an unpaid GET or POST with the 402. Quote and pay the request as you will send it, JSON body
included, so the price matches it. For this entry's main route:

```text
method: POST
url:    https://sippar.network/api/sippar/sell/news-search
body:   {"query": "Federal Reserve interest rates"}
```

## Failures

- A slow product, such as a video clip, answers in a minute or two. Keep the request open until it answers.
- If a paid call fails, times out or answers with an error, do not pay again. Tell the user, and reach Sippar
  through the terms page with the payment's transaction reference (`buy receipts` lists it). A call that failed
  before Sippar spent anything leaves the payment unused, and Sippar reconciles it.
