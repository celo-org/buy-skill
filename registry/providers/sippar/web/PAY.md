---
name: sippar/web
title: Sippar Context, Google results, page text, App Store and Hacker News (x402)
description: Live web data, paid per call. The first page of Google results for one search, the text of one web page as Markdown, App Store apps, charts and reviews, and Hacker News stories and comments for a brand or words. Each call is read live through an Apify Actor and names its source. From $0.003 a call.
category: data
stage: experimental
aliases: [sippar, google, serp, search, web, scrape, markdown, app-store, hacker-news]
service_url: https://sippar.network/api/sippar/buy/google-results
payment:
  schemes: [exact]
  networks: [celo]
  assets: [USDC, USDT, USAT]
---

# Sippar Context, Google results, page text, App Store and Hacker News

> Experimental listing: an early-stage third-party seller. buy has not reviewed it; confirm with the user before paying.

Sold directly by Sippar (sippar.network), not through the buy gateway: the payment goes to the seller's wallet.
Operator: Elad Mintzer, sole proprietor, Berlin (https://sippar.network/legal.html), elad@sippar.network.
Terms and support: https://sippar.network/api/sippar/sell/terms.
Every route's full options and an example request are in the free catalogue, `GET https://sippar.network/api/sippar/buy/catalog`.

From $0.003 to $0.19 a call.
Several routes are priced by the kind of data asked (`by`): each such row gives its cheapest and dearest
kind, and the 402 quotes the exact request.

| route | what comes back | price | example body fields |
|---|---|---|---|
| `POST /api/sippar/buy/app-store` | One App Store app's facts, ten search results, a top chart, or ten newest reviews as details | $0.02 (`by` app) to $0.19 (`by` charts) | `query` |
| `POST /api/sippar/buy/google-results` | The first page of Google results for one search: up to ten results, plus the knowledge panel and related searches | $0.003 | `query` |
| `POST /api/sippar/buy/hacker-news` | Hacker News stories and comments for a brand, domain or words; a story's rank or facts | $0.02 (`by` item) to $0.05 (`by` search) | `query` |
| `POST /api/sippar/buy/web-content` | The text of one public web page as Markdown, optionally its tables, links, images and head | $0.0056 | `url` |

Prices are in USDC, USD₮ or USA₮ on Celo. The 402 also offers USDC on Base and the wARS and wBRL peso and real
tokens on Celo; buy picks one of the three dollar tokens.

Data from: Super Seeder, an Antseed seller (https://super-seeder.com/terms/); Apify (https://docs.apify.com/legal/general-terms-and-conditions); Antseed, the marketplace those sellers sell on (https://antseed.com/terms-of-service). Each answer names its source. Sippar is responsible for the right to sell
what it returns.

Antseed serves one thing here: the one-line "In short" summary on App Store review rows and Hacker News comment rows, written by the model deepseek-v4-flash, bought on Antseed only from a seller named above whose own terms allow it.

## Buying it

Every route answers an unpaid GET or POST with the 402. Quote and pay the request as you will send it, JSON body
included, so the price matches it. For this entry's main route:

```text
method: POST
url:    https://sippar.network/api/sippar/buy/google-results
body:   {"query": "Nebius official website"}
```

## Failures

- A slow product can take minutes. Send `Prefer: respond-async` with the paid call to get
  a free `statusUrl` at once; GET it, unpaid, until `status` is `ready` or `failed`, `Retry-After` seconds apart.
- If a paid call fails, times out or answers with an error, do not pay again. Tell the user, and reach Sippar
  through the terms page with the payment's transaction reference (`buy receipts` lists it). A call that failed
  before Sippar spent anything leaves the payment unused, and Sippar reconciles it.

## Your request

- Sippar keeps no log of request text. A delivered answer is held 15 minutes so it can be collected again
  without paying twice, then dropped. Send only text the user agreed to share, without personal data or secrets.
- A route that takes a `url` reads that page. Send only public pages the user is allowed to share.
- No route here looks up a person, contact details or emails, and none takes a picture or clip. App Store reviews and
  Hacker News comments are people's own words, so they come as details only (link, author name, date, rating or
  story) with a one-line summary Sippar writes; open the link to read them. Hacker News never returns user profiles.
