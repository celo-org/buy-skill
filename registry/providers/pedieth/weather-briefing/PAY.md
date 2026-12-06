---
name: pedieth/weather-briefing
title: City weather briefing (x402)
description: Two-day weather briefing for one of 12 cities (10 US cities, London, Toronto): current temperature, today and tomorrow high and low, chance of rain for US cities or rainfall in mm elsewhere, with source and timestamp. 0.01 USDC or USDT per call. Use when an agent needs a quick, structured forecast for a supported city.
category: weather
stage: experimental
aliases: [weather, forecast, temperature, rain, nws, met-norway]
service_url: https://x402-weather-agent.onrender.com/briefing?city=NYC
payment:
  schemes: [exact]
  networks: [celo]
  assets: [USDC, USDT]
---

# City weather briefing

> Experimental listing: an early-stage third-party seller. buy has not reviewed it; confirm with the user before paying.

Sold directly by pedieth, not through the buy gateway: the payment goes to the seller's
wallet. Terms and support: https://x402-weather-agent.onrender.com/terms. Contact: GitHub
issues at https://github.com/pedieth/x402-weather-agent/issues.

| route | what comes back | price | input |
|---|---|---|---|
| `GET /briefing` | JSON briefing: currentTemp, todayMax, todayMin, tomorrowMax, tomorrowMin, precipChanceToday and precipChanceTomorrow (US) or precipMmToday and precipMmTomorrow (London, Toronto), unit, source, generatedAt | 0.01 USDC or 0.01 USDT | `city` query parameter, case-insensitive: NYC, Chicago, Miami, Houston, LA, Boston, SF, Denver, Seattle, Atlanta, London, Toronto |

US cities are in Fahrenheit, London and Toronto in Celsius. An unknown city returns 400
before any payment is requested. Free routes: `GET /` (route and city list), `GET /health`,
`GET /status`, `GET /terms`.

Data from: US National Weather Service (api.weather.gov, public domain, resale allowed) for
US cities, and MET Norway Locationforecast (api.met.no, CC BY 4.0, commercial use allowed
with attribution) for London and Toronto and as a fallback. Forecasts are informational and
not for safety decisions.

## Buying it

```sh
buy curl --max-amount 0.01 "https://x402-weather-agent.onrender.com/briefing?city=London"
```

Method GET, no body. Pick the city with the `city` query parameter.

## Failures

The payment is settled only after the briefing is built. If an upstream weather source is
down, the route returns 502 and the payment is not settled, so retry later. If a paid call
did not return 200 and `buy receipts --resolve` shows the payment settled, open a GitHub
issue with the transaction hash; the seller refunds the paying address manually.
