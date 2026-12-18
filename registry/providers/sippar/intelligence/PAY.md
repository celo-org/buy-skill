---
name: sippar/intelligence
title: Sippar Intelligence, one AI model or several (x402)
description: Ask one AI model, or several. A second opinion from another model, a council where models answer, review each other and a chair decides, how AI assistants describe a brand, or a review of a web page's design. Every answer names the model. Prices follow live model rates, and the 402 quotes the exact request.
category: ai
stage: experimental
aliases: [sippar, llm, chat, second-opinion, council, ai-visibility, ui-review]
service_url: https://sippar.network/api/sippar/buy/ask-model
payment:
  schemes: [exact]
  networks: [celo]
  assets: [USDC, USDT, USAT]
---

# Sippar Intelligence, one AI model or several

> Experimental listing: an early-stage third-party seller. buy has not reviewed it; confirm with the user before paying.

Sold directly by Sippar (sippar.network), not through the buy gateway: the payment goes to the seller's wallet.
Operator: Elad Mintzer, sole proprietor, Berlin (https://sippar.network/legal.html), elad@sippar.network.
Terms and support: https://sippar.network/api/sippar/sell/terms.
Every route's full options and an example request are in the free catalogue, `GET https://sippar.network/api/sippar/buy/catalog`.

From $0.10 a call. The 402 quotes the exact request, and is always the price.
Prices follow the live rates of the models and their sellers and move during the day, so no top price is
listed. Each row gives the lowest price a call can have, and the free catalogue's price on the day named.

| route | what comes back | price | example body fields |
|---|---|---|---|
| `POST /api/sippar/buy/ai-visibility` | What AI chat models say about a brand when buyers ask them, from the models' own knowledge… | from $0.10; $2.57 in the catalogue on 18 December 2026 | `query`, `category` |
| `POST /api/sippar/buy/ask-model` | One AI model, your own prompt, its answer exactly as written | from $0.10; $0.19 in the catalogue on 18 December 2026 | `query`, `family` |
| `POST /api/sippar/buy/council` | A council of AI models on one question | from $0.10; $1.56 in the catalogue on 18 December 2026 | `query` |
| `POST /api/sippar/buy/second-opinion` | A second opinion from several AI models at once | from $0.10; $0.39 in the catalogue on 18 December 2026 | `query` |
| `POST /api/sippar/buy/ui-review` | A review of a web page's design by several AI models at once | from $0.10; $1.03 in the catalogue on 18 December 2026 | `url` |

Prices are in USDC, USD₮ or USA₮ on Celo. The 402 also offers USDC on Base and the wARS and wBRL peso and real
tokens on Celo; buy picks one of the three dollar tokens.

Data from: Corestrom, an Antseed seller (https://corestrom.com/terms/); Super Seeder, an Antseed seller (https://super-seeder.com/terms/); Antseed, the marketplace those sellers sell on (https://antseed.com/terms-of-service); AiSpace, which runs each model it sells on Venice and is paid per call over x402 (https://aispace.bot/legal/terms); Surplus Intelligence, the merchant of record for inference fulfilled by the sellers registered with it, paid per call over x402 (https://surplusintelligence.ai/terms-of-service); Apify (https://docs.apify.com/legal/general-terms-and-conditions); Browserbase (https://www.browserbase.com/legal/terms-of-service); Venice (https://venice.ai/legal/tos), bought directly as Sippar's own backup when a frontier model's Antseed sellers fail; such an answer is marked via Venice. Each answer names its source. Sippar is responsible for the right to sell
what it returns.

Apify serves one route here, ui-review: Sippar reads the page's text through an Apify Actor (its web-content reader) and sends it to the models with the screenshots. The buyer gets the models' reviews and a count of the page's characters, never the page text or the Actor's output. AiSpace serves ask-model, second-opinion and council only for a model no Antseed seller named here sells; such an answer is marked via AiSpace, and the models list names those models under aispace. Surplus Intelligence serves the same three routes only for a model neither of those sells; such an answer is marked via Surplus, names Surplus Intelligence as its seller, and the models list names those models under surplus.

## Buying it

Every route answers an unpaid GET or POST with the 402. Quote and pay the request as you will send it, JSON body
included, so the price matches it. For this entry's main route:

```text
method: POST
url:    https://sippar.network/api/sippar/buy/ask-model
body:   {"query": "In one sentence, what is the Solana blockchain?", "family": "deepseek"}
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
