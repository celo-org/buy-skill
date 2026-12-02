---
name: sippar/images
title: Sippar Studio, images from many models (x402)
description: One image per call from the model you pick, among them FLUX, GPT Image, Nano Banana, Ideogram, Recraft, Seedream, Qwen-Image, Krea and Luma, or Sippar's pick at one low price. Send a description, and a picture to start from where the model takes one. The answer names the model and its seller.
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
Terms and support: https://sippar.network/api/sippar/sell/terms. Contact: the address on that page.
Every route's full options and an example request are in the free catalogue, `GET https://sippar.network/api/sippar/sell/catalog`.

From $0.06 to $0.99 a call. Each price is one default call, and the 402 quotes the exact request.

Each model route returns one image made by the model named in the row.

| route | what comes back | price | example body fields |
|---|---|---|---|
| `POST /api/sippar/sell/image-chroma` | Chroma | $0.06 | `query` |
| `POST /api/sippar/sell/image-flux-2-max` | Flux 2 Max | $0.15 | `query` |
| `POST /api/sippar/sell/image-flux-2-pro` | Flux 2 Pro | $0.20 | `query` |
| `POST /api/sippar/sell/image-flux-3-image` | Flux 3 | $0.99 | `query` |
| `POST /api/sippar/sell/image-generation` | One image made from your description by an open-weight model, bought on AntSeed from a pinned… | $0.07 | `query` |
| `POST /api/sippar/sell/image-gpt-image-1-5` | GPT Image 1.5 | $0.33 | `query` |
| `POST /api/sippar/sell/image-gpt-image-2` | GPT Image 2 | $0.98 | `query` |
| `POST /api/sippar/sell/image-gpt-image-2-5-flare` | GPT Image 2.5 Flare | $0.85 | `query` |
| `POST /api/sippar/sell/image-gpt-image-2-5-sunburst` | GPT Image 2.5 Sunburst | $0.85 | `query` |
| `POST /api/sippar/sell/image-grok-imagine-image` | Grok Imagine | $0.10 | `query` |
| `POST /api/sippar/sell/image-grok-imagine-image-2-0` | Grok Imagine 2.0 | $0.12 | `query` |
| `POST /api/sippar/sell/image-grok-imagine-image-quality` | Grok Imagine High Quality | $0.11 | `query` |
| `POST /api/sippar/sell/image-hunyuan-image-v3` | Hunyuan Image 3.0 | $0.15 | `query` |
| `POST /api/sippar/sell/image-ideogram-v4` | Ideogram V4 | $0.11 | `query` |
| `POST /api/sippar/sell/image-ideogram-v4-5` | Ideogram V4.5 | $0.30 | `query` |
| `POST /api/sippar/sell/image-imagineart-1-5-pro` | ImagineArt 1.5 Pro | $0.11 | `query` |
| `POST /api/sippar/sell/image-krea-2-turbo` | Krea 2 Turbo | $0.09 | `query` |
| `POST /api/sippar/sell/image-krea-v2-large` | Krea v2 Large | $0.12 | `query` |
| `POST /api/sippar/sell/image-krea-v2-medium` | Krea v2 Medium | $0.09 | `query` |
| `POST /api/sippar/sell/image-luma-uni-1` | Luma Uni-1 | $0.10 | `query` |
| `POST /api/sippar/sell/image-luma-uni-1-max` | Luma Uni-1 Max | $0.18 | `query` |
| `POST /api/sippar/sell/image-muse-image` | Muse Image | $0.07 | `query` |
| `POST /api/sippar/sell/image-nano-banana-2` | Nano Banana 2 | $0.22 | `query` |
| `POST /api/sippar/sell/image-nano-banana-2-1` | Nano Banana 2.1 | $0.23 | `query` |
| `POST /api/sippar/sell/image-nano-banana-2-lite` | Nano Banana 2 Lite | $0.11 | `query` |
| `POST /api/sippar/sell/image-nano-banana-pro` | Nano Banana Pro | $0.41 | `query` |
| `POST /api/sippar/sell/image-qwen-image` | Qwen Image | $0.08 | `query` |
| `POST /api/sippar/sell/image-qwen-image-2` | Qwen Image 2 | $0.16 | `query` |
| `POST /api/sippar/sell/image-qwen-image-2-1-pro` | Qwen Image 2.1 Pro | $0.10 | `query` |
| `POST /api/sippar/sell/image-qwen-image-2-1-turbo` | Qwen Image 2.1 Turbo | $0.07 | `query` |
| `POST /api/sippar/sell/image-qwen-image-2-pro` | Qwen Image 2 Pro | $0.27 | `query` |
| `POST /api/sippar/sell/image-qwen-image-3` | Qwen Image 3 | $0.09 | `query` |
| `POST /api/sippar/sell/image-qwen-image-3-pro` | Qwen Image 3 Pro | $0.10 | `query` |
| `POST /api/sippar/sell/image-recraft-v4` | Recraft V4 | $0.10 | `query` |
| `POST /api/sippar/sell/image-recraft-v4-pro` | Recraft V4 Pro | $0.37 | `query` |
| `POST /api/sippar/sell/image-seedream-v4` | Seedream V4.5 | $0.10 | `query` |
| `POST /api/sippar/sell/image-seedream-v5-lite` | Seedream V5 Lite | $0.10 | `query` |
| `POST /api/sippar/sell/image-seedream-v5-pro` | Seedream V5 Pro | $0.30 | `query` |
| `POST /api/sippar/sell/image-upscale` | Sharpen and upscale your picture | $0.12 | `query` |
| `POST /api/sippar/sell/image-venice-sd35` | Venice SD35 | $0.06 | `query` |
| `POST /api/sippar/sell/image-wan-2-7-pro-text-to-image` | Wan 2.7 Pro | $0.15 | `query` |
| `POST /api/sippar/sell/image-wan-2-7-text-to-image` | Wan 2.7 | $0.13 | `query` |
| `POST /api/sippar/sell/image-z-image-turbo` | Z-Image Turbo | $0.07 | `query` |

Prices are in USDC, USD₮ or USA₮ on Celo. The 402 also offers USDC on Base and the wARS and wBRL peso and real
tokens on Celo; buy picks one of the three dollar tokens.

Data from: AntSeed (https://antseed.com/terms-of-service); Venice (https://venice.ai/legal/tos). Each answer names its source; the terms of each source named here allow
reselling what it returns.

## Buying it

Every route answers an unpaid GET or POST with the 402. Quote and pay the request as you will send it, JSON body
included, so the price matches it. For this entry's main route:

```text
method: POST
url:    https://sippar.network/api/sippar/sell/image-generation
body:   {"query": "a copper lighthouse on a navy rock, flat illustration"}
```

## Failures

- A slow product, such as a video clip, answers in a minute or two. Keep the request open until it answers.
- If a paid call fails, times out or answers with an error, do not pay again. Tell the user, and reach Sippar
  through the terms page with the payment's transaction reference (`buy receipts` lists it). A call that failed
  before Sippar spent anything leaves the payment unused, and Sippar reconciles it.
