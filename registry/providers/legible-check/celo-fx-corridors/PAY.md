---
name: legible-check/celo-fx-corridors
title: Celo Mento stablecoin supplies, ECB FX rates, LATAM crypto spreads and yields (x402)
description: Read live on-chain Celo stablecoin supplies (USDC, USDT, USAT, cUSD, cEUR, cREAL) paired with ECB FX reference rates, compare non-P2P LATAM crypto exchange quotes and spreads (ARS, BRL, MXN, COP), check stablecoin DeFi yields on Celo, Base, Arbitrum or Polygon, or convert across 30+ ECB currencies. 0.01 to 0.02 USDC, USDT or USAT per call on Celo.
category: finance
stage: experimental
aliases: [celo, mento, fx, cusd, creal, ceur, latam, ars, brl, yields, stablecoin]
service_url: https://celo-fx-corridors.ezealfa.workers.dev/v1/mento-rates
payment:
  schemes: [exact]
  networks: [celo]
  assets: [USDC, USDT, USAT]
---

# Celo Mento stablecoin supplies, ECB FX rates, LATAM crypto spreads and yields

> Experimental listing: an early-stage third-party seller. buy has not reviewed it; confirm with the user before paying.

Sold directly by Legible (operator: Ezequiel Alfaro, [@EzeAlfaro](https://github.com/EzeAlfaro)),
not through the buy gateway: the payment goes to the seller's wallet. Terms and support:
`https://celo-fx-corridors.ezealfa.workers.dev/legal`. Contact: `mailto:ezealfa@gmail.com`.

| route | what comes back | price | input |
|---|---|---|---|
| `GET /v1/mento-rates` | `celo_block`, `ecb_usd_rates` (`EUR`, `BRL`, `MXN`, `GBP`) and `stablecoins` (`USDC`, `USDT`, `USAT`, `cUSD`, `cEUR`, `cREAL` total supplies and USD equivalence) | 0.01 USDC, USDT or USAT | none |
| `GET /v1/corridor-convert` | `from`, `to`, `amount`, `rate`, `converted` and `ecb_date` across 30+ ECB currencies | 0.01 USDC, USDT or USAT | `from` (default `USD`), `to` (default `BRL`), `amount` (default `100`) |
| `GET /v1/stablecoin-yields` | top stablecoin DeFi pools sorted by APY (`project`, `symbol`, `tvl_usd`, `apy_pct`) | 0.015 USDC, USDT or USAT | `chain`: `Celo`, `Base`, `Arbitrum` or `Polygon` (default `Celo`); `min_tvl` (default `50000`) |
| `GET /v1/latam-crypto-spreads` | non-P2P LATAM exchange quotes (`best_buy_ask`, `best_sell_bid`, `gross_spread_pct`, `venues`) | 0.02 USDC, USDT or USAT | `fiat`: `ARS`, `BRL`, `MXN` or `COP` (default `ARS`); `coin`: `USDT` or `USDC` |

Malformed query parameters return `400` before any payment is requested. Free routes:
`GET /health`, `GET /legal`, and `?dry_run=1` on any route.

## Data

Data from:

- Celo mainnet RPC: `https://forno.celo.org` ([docs.celo.org/network/node/forno](https://docs.celo.org/network/node/forno)), with fallbacks `https://celo.drpc.org` ([drpc.org/terms](https://drpc.org/terms)) and `https://1rpc.io/celo` ([1rpc.io](https://www.1rpc.io/)).
- European Central Bank FX reference rates via Frankfurter: `https://api.frankfurter.dev` ([frankfurter.dev](https://frankfurter.dev/)).
- DeFi stablecoin yields via DefiLlama: `https://yields.llama.fi` ([defillama.com/terms](https://defillama.com/terms)).
- Non-P2P LATAM exchange quotes via CriptoYa: `https://criptoya.com/api` ([criptoya.com/api](https://criptoya.com/api)).

Rates and yields are informational only and not financial advice.

## Buying it

```sh
buy quote "https://celo-fx-corridors.ezealfa.workers.dev/v1/mento-rates"
buy curl --max-amount 0.01 "https://celo-fx-corridors.ezealfa.workers.dev/v1/mento-rates"
```

Method GET, no body.

## Failures

The payment is settled only after the route finishes fetching upstream data. If an upstream
source fails, the route returns `404` or `502` without settling the payment authorization.
Never retry a timeout automatically: run `buy receipts --resolve` first. If a paid call settled
without returning `200`, email `ezealfa@gmail.com` with the transaction hash for a manual refund.
