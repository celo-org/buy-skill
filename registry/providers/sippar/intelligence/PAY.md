---
name: sippar/intelligence
title: Sippar Intelligence, one AI model or several (x402)
description: Ask one AI model, or several. A second opinion from another model, a council where models answer, review each other and a chair decides, how AI assistants describe a brand, or a review of a web page's design. Every answer names the model. Prices follow live model rates, and the 402 quotes the exact request.
category: ai
stage: experimental
aliases: [sippar, llm, chat, second-opinion, council, ai-visibility, ui-review]
service_url: https://sippar.network/api/sippar/sell/ask-model
payment:
  schemes: [exact]
  networks: [celo]
  assets: [USDC, USDT, USAT]
---

# Sippar Intelligence, one AI model or several

> Experimental listing: an early-stage third-party seller. buy has not reviewed it; confirm with the user before paying.

Sold directly by Sippar (sippar.network), not through the buy gateway: the payment goes to the seller's wallet.
Terms and support: https://sippar.network/api/sippar/sell/terms. Contact: the address on that page.
Every route's full options and an example request are in the free catalogue, `GET https://sippar.network/api/sippar/sell/catalog`.

From $0.10 to $1.19 a call. Each price is one default call, and the 402 quotes the exact request.

| route | what comes back | price | example body fields |
|---|---|---|---|
| `POST /api/sippar/sell/ai-visibility` | What AI chat models say about a brand when buyers ask them, from the models' own knowledge… | about $1.19, from live model rates | `query` |
| `POST /api/sippar/sell/ask-model` | One AI model, your own prompt, its answer exactly as written | $0.10 | `query` |
| `POST /api/sippar/sell/council` | A council of AI models on one question | about $1.06, from live model rates | `query` |
| `POST /api/sippar/sell/second-opinion` | A second opinion from several AI models at once | about $0.31, from live model rates | `query` |
| `POST /api/sippar/sell/ui-review` | A review of a web page's design by several AI models at once | $0.59 | `url` |

Prices are in USDC, USD₮ or USA₮ on Celo. The 402 also offers USDC on Base and the wARS and wBRL peso and real
tokens on Celo; buy picks one of the three dollar tokens.

Data from: AntSeed (https://antseed.com/terms-of-service); Venice (https://venice.ai/legal/tos); Browserbase (https://www.browserbase.com/legal/terms-of-service); Apify (https://docs.apify.com/legal/general-terms-and-conditions). Each answer names its source; the terms of each source named here allow
reselling what it returns.

## Buying it

Every route answers an unpaid GET or POST with the 402. Quote and pay the request as you will send it, JSON body
included, so the price matches it. For this entry's main route:

```text
method: POST
url:    https://sippar.network/api/sippar/sell/ask-model
body:   {"query": "Write a one-file HTML page that ... (the whole job, with its material)"}
```

## Failures

- A slow product, such as a video clip, answers in a minute or two. Keep the request open until it answers.
- If a paid call fails, times out or answers with an error, do not pay again. Tell the user, and reach Sippar
  through the terms page with the payment's transaction reference (`buy receipts` lists it). A call that failed
  before Sippar spent anything leaves the payment unused, and Sippar reconciles it.
