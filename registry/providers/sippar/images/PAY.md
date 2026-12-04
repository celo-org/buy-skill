---
name: sippar/images
title: Sippar Studio, images from many models (x402)
description: One image per call from the model you pick, among them FLUX, GPT Image, Nano Banana, Ideogram, Recraft, Seedream, Qwen-Image, Krea and Luma, or let Sippar pick the model at one flat price. Send a description, and a picture to start from where the model takes one. The answer names the model and its seller.
category: media
stage: experimental
aliases: [sippar, image, picture, flux, gpt-image, nano-banana, qwen-image, ideogram, recraft, seedream, upscale]
service_url: https://sippar.network/api/sippar/sell/image-generation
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
Every route's full options and an example request are in the free catalogue, `GET https://sippar.network/api/sippar/sell/catalog`.

From $0.048 to $1.30 a call. Each price is one default call, and the 402 quotes the exact request.
A price shown as a range follows the live rates of the models and their sellers; the 402 quotes the exact
request at today's rate, and every quote Sippar has taken so far falls inside the range.

Each model route returns one image made by the model named in the row.

| route | what comes back | price | example body fields |
|---|---|---|---|
| `POST /api/sippar/sell/image-chroma` | Chroma | $0.048 to $0.075, follows live model rates | `query` |
| `POST /api/sippar/sell/image-flux-2-max` | Flux 2 Max | $0.12 to $0.19, follows live model rates | `query` |
| `POST /api/sippar/sell/image-flux-2-pro` | Flux 2 Pro | $0.16 to $0.25, follows live model rates | `query` |
| `POST /api/sippar/sell/image-flux-3-image` | Flux 3 | $0.79 to $1.30, follows live model rates | `query` |
| `POST /api/sippar/sell/image-generation` | One image made from your description by an open-weight model, bought on AntSeed from a pinned… | $0.07 | `query` |
| `POST /api/sippar/sell/image-gpt-image-1-5` | GPT Image 1.5 | $0.26 to $0.42, follows live model rates | `query` |
| `POST /api/sippar/sell/image-gpt-image-2` | GPT Image 2 | $0.78 to $1.30, follows live model rates | `query` |
| `POST /api/sippar/sell/image-gpt-image-2-5-flare` | GPT Image 2.5 Flare | $0.68 to $1.10, follows live model rates | `query` |
| `POST /api/sippar/sell/image-gpt-image-2-5-sunburst` | GPT Image 2.5 Sunburst | $0.68 to $1.10, follows live model rates | `query` |
| `POST /api/sippar/sell/image-grok-imagine-image` | Grok Imagine | $0.08 to $0.13, follows live model rates | `query` |
| `POST /api/sippar/sell/image-grok-imagine-image-2-0` | Grok Imagine 2.0 | $0.096 to $0.15, follows live model rates | `query` |
| `POST /api/sippar/sell/image-grok-imagine-image-quality` | Grok Imagine High Quality | $0.088 to $0.14, follows live model rates | `query` |
| `POST /api/sippar/sell/image-hunyuan-image-v3` | Hunyuan Image 3.0 | $0.12 to $0.19, follows live model rates | `query` |
| `POST /api/sippar/sell/image-ideogram-v4` | Ideogram V4 | $0.088 to $0.14, follows live model rates | `query` |
| `POST /api/sippar/sell/image-ideogram-v4-5` | Ideogram V4.5 | $0.24 to $0.38, follows live model rates | `query` |
| `POST /api/sippar/sell/image-imagineart-1-5-pro` | ImagineArt 1.5 Pro | $0.088 to $0.14, follows live model rates | `query` |
| `POST /api/sippar/sell/image-krea-2-turbo` | Krea 2 Turbo | $0.072 to $0.12, follows live model rates | `query` |
| `POST /api/sippar/sell/image-krea-v2-large` | Krea v2 Large | $0.096 to $0.15, follows live model rates | `query` |
| `POST /api/sippar/sell/image-krea-v2-medium` | Krea v2 Medium | $0.072 to $0.12, follows live model rates | `query` |
| `POST /api/sippar/sell/image-luma-uni-1` | Luma Uni-1 | $0.08 to $0.13, follows live model rates | `query` |
| `POST /api/sippar/sell/image-luma-uni-1-max` | Luma Uni-1 Max | $0.14 to $0.23, follows live model rates | `query` |
| `POST /api/sippar/sell/image-muse-image` | Muse Image | $0.056 to $0.14, follows live model rates | `query` |
| `POST /api/sippar/sell/image-nano-banana-2` | Nano Banana 2 | $0.17 to $0.28, follows live model rates | `query` |
| `POST /api/sippar/sell/image-nano-banana-2-1` | Nano Banana 2.1 | $0.18 to $0.29, follows live model rates | `query` |
| `POST /api/sippar/sell/image-nano-banana-2-lite` | Nano Banana 2 Lite | $0.088 to $0.14, follows live model rates | `query` |
| `POST /api/sippar/sell/image-nano-banana-pro` | Nano Banana Pro | $0.32 to $0.52, follows live model rates | `query` |
| `POST /api/sippar/sell/image-qwen-image` | Qwen Image | $0.064 to $0.10, follows live model rates | `query` |
| `POST /api/sippar/sell/image-qwen-image-2` | Qwen Image 2 | $0.12 to $0.20, follows live model rates | `query` |
| `POST /api/sippar/sell/image-qwen-image-2-1-pro` | Qwen Image 2.1 Pro | $0.08 to $0.13, follows live model rates | `query` |
| `POST /api/sippar/sell/image-qwen-image-2-1-turbo` | Qwen Image 2.1 Turbo | $0.056 to $0.088, follows live model rates | `query` |
| `POST /api/sippar/sell/image-qwen-image-2-pro` | Qwen Image 2 Pro | $0.21 to $0.34, follows live model rates | `query` |
| `POST /api/sippar/sell/image-qwen-image-3` | Qwen Image 3 | $0.072 to $0.12, follows live model rates | `query` |
| `POST /api/sippar/sell/image-qwen-image-3-pro` | Qwen Image 3 Pro | $0.08 to $0.13, follows live model rates | `query` |
| `POST /api/sippar/sell/image-recraft-v4` | Recraft V4 | $0.08 to $0.13, follows live model rates | `query` |
| `POST /api/sippar/sell/image-recraft-v4-pro` | Recraft V4 Pro | $0.29 to $0.47, follows live model rates | `query` |
| `POST /api/sippar/sell/image-seedream-v4` | Seedream V4.5 | $0.08 to $0.13, follows live model rates | `query` |
| `POST /api/sippar/sell/image-seedream-v5-lite` | Seedream V5 Lite | $0.08 to $0.13, follows live model rates | `query` |
| `POST /api/sippar/sell/image-seedream-v5-pro` | Seedream V5 Pro | $0.24 to $0.38, follows live model rates | `query` |
| `POST /api/sippar/sell/image-upscale` | Sharpen and upscale your picture | $0.12 | `referenceImage` |
| `POST /api/sippar/sell/image-venice-sd35` | Venice SD35 | $0.048 to $0.075, follows live model rates | `query` |
| `POST /api/sippar/sell/image-wan-2-7-pro-text-to-image` | Wan 2.7 Pro | $0.12 to $0.19, follows live model rates | `query` |
| `POST /api/sippar/sell/image-wan-2-7-text-to-image` | Wan 2.7 | $0.10 to $0.17, follows live model rates | `query` |
| `POST /api/sippar/sell/image-z-image-turbo` | Z-Image Turbo | $0.056 to $0.088, follows live model rates | `query` |

Prices are in USDC, USD₮ or USA₮ on Celo. The 402 also offers USDC on Base and the wARS and wBRL peso and real
tokens on Celo; buy picks one of the three dollar tokens.

Data from: AntSeed (https://antseed.com/terms-of-service); Venice (https://venice.ai/legal/tos). Each answer names its source. Sippar read each source's terms before
selling what it returns; the pull request that added this entry quotes the part that allows it.

## Buying it

Every route answers an unpaid GET or POST with the 402. Quote and pay the request as you will send it, JSON body
included, so the price matches it. For this entry's main route:

```text
method: POST
url:    https://sippar.network/api/sippar/sell/image-generation
body:   {"query": "a copper lighthouse on a navy rock, flat illustration"}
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
- A picture you send must be the user's or one they may use. No real person's likeness without their consent,
  no pictures taken from the media or of public figures, and never sexual content involving minors. When a
  picture shows a real person, say who is in it (the `people` field). Sippar checks every description and
  picture before anything is made and refuses what breaks these rules.
