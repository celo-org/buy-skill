---
name: sippar/images
title: Sippar Studio, images from many models (x402)
description: One image per call from the model you pick, among them FLUX, GPT Image, Nano Banana, Ideogram, Recraft, Seedream, Qwen-Image, Krea and Luma, or let Sippar pick the model at one flat price. Send a description; or send a picture to enlarge it. The answer names the model and where it was made.
category: media
stage: experimental
aliases: [sippar, image, picture, flux, gpt-image, nano-banana, qwen-image, ideogram, recraft, seedream, upscale]
service_url: https://sippar.network/api/sippar/buy/image-generation
payment:
  schemes: [exact]
  networks: [celo]
  assets: [USDC, USDT, USAT]
---

# Sippar Studio, images from many models

> Experimental listing: an early-stage third-party seller. buy has not reviewed it; confirm with the user before paying.

Sold directly by Sippar (sippar.network), not through the buy gateway: the payment goes to the seller's wallet.
Operator: Elad Mintzer, sole proprietor, Berlin (https://sippar.network/legal.html), elad@sippar.network.
Terms and support: https://sippar.network/api/sippar/sell/terms.
Every route's full options and an example request are in the free catalogue, `GET https://sippar.network/api/sippar/buy/catalog`.

From $0.07 to $0.57 a call. Each price is one default call, and the 402 quotes the exact request.

Each model route returns one image made by the model named in the row.

| route | what comes back | price | example body fields |
|---|---|---|---|
| `POST /api/sippar/buy/image-chroma` | Chroma | $0.07 | `query` |
| `POST /api/sippar/buy/image-flux-2-max` | Flux 2 Max | $0.14 | `query` |
| `POST /api/sippar/buy/image-flux-2-pro` | Flux 2 Pro | $0.08 | `query` |
| `POST /api/sippar/buy/image-flux-3-image` | Flux 3 | $0.17 | `query` |
| `POST /api/sippar/buy/image-generation` | One image made from your description, bought per call from AiSpace (aispace.bot), which runs… | $0.07 | `query` |
| `POST /api/sippar/buy/image-gpt-image-1-5` | GPT Image 1.5 | $0.57 | `query` |
| `POST /api/sippar/buy/image-gpt-image-2` | GPT Image 2 | $0.32 | `query` |
| `POST /api/sippar/buy/image-gpt-image-2-5-flare` | GPT Image 2.5 Flare | $0.12 | `query` |
| `POST /api/sippar/buy/image-gpt-image-2-5-sunburst` | GPT Image 2.5 Sunburst | $0.12 | `query` |
| `POST /api/sippar/buy/image-grok-imagine-image` | Grok Imagine | $0.08 | `query` |
| `POST /api/sippar/buy/image-grok-imagine-image-2-0` | Grok Imagine 2.0 | $0.12 | `query` |
| `POST /api/sippar/buy/image-hunyuan-image-v3` | Hunyuan Image 3.0 | $0.14 | `query` |
| `POST /api/sippar/buy/image-ideogram-v4` | Ideogram V4 | $0.11 | `query` |
| `POST /api/sippar/buy/image-ideogram-v4-5` | Ideogram V4.5 | $0.31 | `query` |
| `POST /api/sippar/buy/image-krea-2-turbo` | Krea 2 Turbo | $0.09 | `query` |
| `POST /api/sippar/buy/image-krea-v2-large` | Krea v2 Large | $0.12 | `query` |
| `POST /api/sippar/buy/image-krea-v2-medium` | Krea v2 Medium | $0.09 | `query` |
| `POST /api/sippar/buy/image-luma-uni-1` | Luma Uni-1 | $0.10 | `query` |
| `POST /api/sippar/buy/image-luma-uni-1-max` | Luma Uni-1 Max | $0.17 | `query` |
| `POST /api/sippar/buy/image-muse-image` | Muse Image | $0.07 | `query` |
| `POST /api/sippar/buy/image-nano-banana-2` | Nano Banana 2 | $0.15 | `query` |
| `POST /api/sippar/buy/image-nano-banana-2-1` | Nano Banana 2.1 | $0.15 | `query` |
| `POST /api/sippar/buy/image-nano-banana-2-lite` | Nano Banana 2 Lite | $0.11 | `query` |
| `POST /api/sippar/buy/image-nano-banana-pro` | Nano Banana Pro | $0.23 | `query` |
| `POST /api/sippar/buy/image-qwen-image` | Qwen Image | $0.08 | `query` |
| `POST /api/sippar/buy/image-qwen-image-2` | Qwen Image 2 | $0.10 | `query` |
| `POST /api/sippar/buy/image-qwen-image-2-1-pro` | Qwen Image 2.1 Pro | $0.10 | `query` |
| `POST /api/sippar/buy/image-qwen-image-2-1-turbo` | Qwen Image 2.1 Turbo | $0.07 | `query` |
| `POST /api/sippar/buy/image-qwen-image-2-pro` | Qwen Image 2 Pro | $0.15 | `query` |
| `POST /api/sippar/buy/image-qwen-image-3` | Qwen Image 3 | $0.09 | `query` |
| `POST /api/sippar/buy/image-qwen-image-3-pro` | Qwen Image 3 Pro | $0.10 | `query` |
| `POST /api/sippar/buy/image-recraft-v4` | Recraft V4 | $0.10 | `query` |
| `POST /api/sippar/buy/image-recraft-v4-pro` | Recraft V4 Pro | $0.34 | `query` |
| `POST /api/sippar/buy/image-seedream-v4` | Seedream V4.5 | $0.10 | `query` |
| `POST /api/sippar/buy/image-seedream-v5-lite` | Seedream V5 Lite | $0.10 | `query` |
| `POST /api/sippar/buy/image-seedream-v5-pro` | Seedream V5 Pro | $0.11 | `query` |
| `POST /api/sippar/buy/image-upscale` | Sharpen and upscale your picture | $0.12 (2x, the default) or $0.24 (`"scale": "4"`) | `referenceImage` |
| `POST /api/sippar/buy/image-venice-sd35` | Venice SD35 | $0.07 | `query` |
| `POST /api/sippar/buy/image-wan-2-7-pro-text-to-image` | Wan 2.7 Pro | $0.14 | `query` |
| `POST /api/sippar/buy/image-wan-2-7-text-to-image` | Wan 2.7 | $0.08 | `query` |
| `POST /api/sippar/buy/image-z-image-turbo` | Z-Image Turbo | $0.07 | `query` |

Prices are in USDC, USD₮ or USA₮ on Celo. The 402 also offers USDC on Base and the wARS and wBRL peso and real
tokens on Celo; buy picks one of the three dollar tokens.

Data from: AiSpace, which runs each model it sells on Venice and is paid per call over x402 (https://aispace.bot/legal/terms); Surplus Intelligence, the merchant of record for inference fulfilled by the sellers registered with it, paid per call over x402 (https://surplusintelligence.ai/terms-of-service); Venice (https://venice.ai/legal/tos). Each answer names its source. Sippar is responsible for the right to sell
what it returns.

## Buying it

Every route answers an unpaid GET or POST with the 402. Quote and pay the request as you will send it, JSON body
included, so the price matches it. For this entry's main route:

```text
method: POST
url:    https://sippar.network/api/sippar/buy/image-generation
body:   {"query": "a copper lighthouse on a navy rock, flat illustration"}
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
- `image-upscale` is the only route that takes a picture. Send only the user's own picture or one they may use:
  no real person's likeness without their consent, no pictures taken from the media or of public figures, and never
  sexual content involving minors. When it shows a real face, say who it is in `people`: `me`, `ai-made`, `agreed`
  (everyone shown agreed) or `my-child`; without it the picture is refused. Sippar checks the picture before enlarging
  it and the larger one before delivery. On every other route it checks the description before the picture is made
  and the picture before it is delivered. It refuses what breaks these rules.
