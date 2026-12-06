---
name: penny/celo-fx-quote
title: Celo stablecoin FX quotes from live Textile FX rates (x402)
description: Ask for a conversion (e.g. 10 USDT to NGN, 100 USDT to wARS) and get the rate, the converted amount and the route, priced from Textile FX's live Celo tickers. 0.001 USDC or USDT per call. Use it to price a local-currency payout or an FX swap on Celo before executing it.
category: finance
stage: experimental
aliases: [fx, fx-rate, exchange-rate, stablecoin-fx, textile, corridor, ngn, ars, brl, mxn, cop]
service_url: https://penny-celo-fx.netlify.app/api/quote?from=USDT&to=NGN&amount=10
payment:
  schemes: [exact]
  networks: [celo]
  assets: [USDC, USDT]
---

# Celo stablecoin FX quotes from live Textile FX rates

> Experimental listing: an early-stage third-party seller. buy has not reviewed it; confirm with the user before paying.

Sold directly by Penny (github.com/pennyops), not through the buy gateway: the payment goes to the seller's
wallet. Terms and support: https://penny-celo-fx.netlify.app/terms. Contact: GitHub issues at
https://github.com/pennyops/penny-celo-fx/issues.

| route | what comes back | price | input |
|---|---|---|---|
| `GET /api/quote` | JSON: `from`, `to`, `amount`, `rate`, `result`, `path`, `source`, `at` | 0.001 USDC or 0.001 USDT | `from`, `to`: currency codes from `/api/pairs`; `amount`: number > 0 |
| `GET /api/pairs` | JSON list of supported currencies and Textile pairs | free | none |

Data from: Textile FX's public ticker feed (https://api.textilecredit.com/tickers), read at request time. Direct pairs use the ticker; inverse and crossed pairs (via USDT) are computed by the seller. Quotes are indicative, not an executable RFQ: execute the conversion on Textile FX itself.

## Buying it

`GET https://penny-celo-fx.netlify.app/api/quote?from=USDT&to=NGN&amount=10`

Example response:

```json
{"from":"USDT","to":"NGN","amount":10,"rate":1450.46,"result":14504.6,"path":["USDT_NGN"],"source":"textile","at":"2026-12-04T18:21:07.759Z"}
```

The same route also offers payment in Base USDC and, on Celo, in local stablecoins (2 wARS or 0.006 wBRL per call, Permit2); those offers are outside this listing's `assets`.

## Failures

An `amount` that is not a number above 0 gets `400` before any payment is asked. A pair with no route returns `404` (see `/api/pairs`); it is not charged, because the `exact` payment is settled only after a successful (2xx) response, so a signed payment for a 4xx/5xx answer is never submitted. For a failed paid call, open an issue with the settle tx hash, request URL and time; verified failures are refunded to the paying address.
