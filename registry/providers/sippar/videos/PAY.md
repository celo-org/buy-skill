---
name: sippar/videos
title: Sippar Studio, video clips from many models (x402)
description: One short video clip per call from the model you pick, among them Kling, Veo, Seedance, Wan, Runway, MiniMax, Grok Imagine and Vidu, made from a description or a start picture, plus a walkthrough video of a public web page. Priced per clip at the chosen length and resolution, and the 402 quotes the exact clip. A clip takes a minute or two.
category: media
stage: experimental
aliases: [sippar, video, clip, kling, veo, seedance, wan, runway, minimax, grok-imagine, website-video]
service_url: https://sippar.network/api/sippar/sell/video-kling-v4-text-to-video
payment:
  schemes: [exact]
  networks: [celo]
  assets: [USDC, USDT, USAT]
---

# Sippar Studio, video clips from many models

> Experimental listing: an early-stage third-party seller. buy has not reviewed it; confirm with the user before paying.

Sold directly by Sippar (sippar.network), not through the buy gateway: the payment goes to the seller's wallet.
Terms and support: https://sippar.network/api/sippar/sell/terms. Contact: the address on that page.
Every route's full options and an example request are in the free catalogue, `GET https://sippar.network/api/sippar/sell/catalog`.

From $0.09 to $2.81 a call. Each price is one default call, and the 402 quotes the exact request.

Each model route returns one video clip (MP4) made by the model named in the row.

| route | what comes back | price | example body fields |
|---|---|---|---|
| `POST /api/sippar/sell/video-fal-alibaba-happyhorse-1-1-reference-to-video` | alibaba/happyhorse-1.1/reference-to-video | $0.85 | `query` |
| `POST /api/sippar/sell/video-fal-alibaba-wan-3-0-image-to-video` | alibaba/wan-3.0/image-to-video | $0.61 | `query` |
| `POST /api/sippar/sell/video-fal-alibaba-wan-3-0-prime-image-to-video` | alibaba/wan-3.0-prime/image-to-video | $0.85 | `query` |
| `POST /api/sippar/sell/video-fal-alibaba-wan-3-0-prime-text-to-video` | alibaba/wan-3.0-prime/text-to-video | $0.85 | `query` |
| `POST /api/sippar/sell/video-fal-alibaba-wan-3-0-text-to-video` | alibaba/wan-3.0/text-to-video | $1.11 | `query` |
| `POST /api/sippar/sell/video-fal-bytedance-omnihuman-v2` | bytedance/omnihuman/v2 | $0.74 | `query` |
| `POST /api/sippar/sell/video-fal-bytedance-seedance-2-0-fast-image-to-video` | bytedance/seedance-2.0/fast/image-to-video | $0.92 | `query` |
| `POST /api/sippar/sell/video-fal-bytedance-seedance-2-0-fast-text-to-video` | bytedance/seedance-2.0/fast/text-to-video | $1.45 | `query` |
| `POST /api/sippar/sell/video-fal-bytedance-seedance-2-0-image-to-video` | bytedance/seedance-2.0/image-to-video | $1.11 | `query` |
| `POST /api/sippar/sell/video-fal-bytedance-seedance-2-0-text-to-video` | bytedance/seedance-2.0/text-to-video | $1.81 | `query` |
| `POST /api/sippar/sell/video-fal-bytedance-seedance-2-5-image-to-video` | bytedance/seedance-2.5/image-to-video | $1.61 | `query` |
| `POST /api/sippar/sell/video-fal-bytedance-seedance-2-5-reference-to-video` | bytedance/seedance-2.5/reference-to-video | $1.61 | `query` |
| `POST /api/sippar/sell/video-fal-bytedance-seedance-2-5-text-to-video` | bytedance/seedance-2.5/text-to-video | $2.81 | `query` |
| `POST /api/sippar/sell/video-fal-google-gemini-omni-flash-v1-1-image-to-video` | google/gemini-omni-flash/v1.1/image-to-video | $0.61 | `query` |
| `POST /api/sippar/sell/video-fal-google-gemini-omni-flash-v1-1-text-to-video` | google/gemini-omni-flash/v1.1/text-to-video | $0.61 | `query` |
| `POST /api/sippar/sell/video-fal-kling-v4-video-to-video-edit` | kling/v4/video-to-video/edit | $1.27 | `query` |
| `POST /api/sippar/sell/video-fal-kling-video-ai-avatar-v2-pro` | fal-ai/kling-video/ai-avatar/v2/pro | $0.70 | `query` |
| `POST /api/sippar/sell/video-fal-kling-video-ai-avatar-v2-standard` | fal-ai/kling-video/ai-avatar/v2/standard | $0.35 | `query` |
| `POST /api/sippar/sell/video-fal-kling-video-v3-pro-image-to-video` | fal-ai/kling-video/v3/pro/image-to-video | $1.18 | `query` |
| `POST /api/sippar/sell/video-fal-kling-video-v3-pro-text-to-video` | fal-ai/kling-video/v3/pro/text-to-video | $1.18 | `query` |
| `POST /api/sippar/sell/video-fal-kling-video-v3-standard-image-to-video` | fal-ai/kling-video/v3/standard/image-to-video | $0.88 | `query` |
| `POST /api/sippar/sell/video-fal-kling-video-v3-standard-motion-control` | fal-ai/kling-video/v3/standard/motion-control | $0.78 | `query` |
| `POST /api/sippar/sell/video-fal-kling-video-v3-standard-text-to-video` | fal-ai/kling-video/v3/standard/text-to-video | $0.88 | `query` |
| `POST /api/sippar/sell/video-fal-lightricks-ltx-2-5-text-to-video-pro` | lightricks/ltx-2.5/text-to-video/pro | $0.87 | `query` |
| `POST /api/sippar/sell/video-fal-minimax-h3-image-to-video` | minimax/h3/image-to-video | $0.38 | `query` |
| `POST /api/sippar/sell/video-fal-minimax-h3-max-image-to-video` | minimax/h3-max/image-to-video | $0.50 | `query` |
| `POST /api/sippar/sell/video-fal-minimax-h3-max-text-to-video` | minimax/h3-max/text-to-video | $0.50 | `query` |
| `POST /api/sippar/sell/video-fal-minimax-h3-text-to-video` | minimax/h3/text-to-video | $0.38 | `query` |
| `POST /api/sippar/sell/video-fal-veo3-1-fast` | fal-ai/veo3.1/fast | $0.73 | `query` |
| `POST /api/sippar/sell/video-fal-wan-v2-7-edit-video` | fal-ai/wan/v2.7/edit-video | $0.62 | `query` |
| `POST /api/sippar/sell/video-fal-xai-grok-imagine-video-v1-5-image-to-video` | xai/grok-imagine-video/v1.5/image-to-video | $0.86 | `query` |
| `POST /api/sippar/sell/video-fal-xai-grok-imagine-video-v1-5-lite-image-to-video` | xai/grok-imagine-video/v1.5/lite/image-to-video | $0.21 | `query` |
| `POST /api/sippar/sell/video-fal-xai-grok-imagine-video-v1-5-lite-text-to-video` | xai/grok-imagine-video/v1.5/lite/text-to-video | $0.20 | `query` |
| `POST /api/sippar/sell/video-fal-xai-grok-imagine-video-v1-5-text-to-video` | xai/grok-imagine-video/v1.5/text-to-video | $0.85 | `query` |
| `POST /api/sippar/sell/video-flux-3-image-to-video` | blackforestlabs/flux-3/image-to-video | $1.02 | `query` |
| `POST /api/sippar/sell/video-flux-3-max-image-to-video` | flux-3-max-image-to-video | $0.51 | `query` |
| `POST /api/sippar/sell/video-flux-3-max-text-to-video` | flux-3-max-text-to-video | $0.51 | `query` |
| `POST /api/sippar/sell/video-flux-3-text-to-video` | blackforestlabs/flux-3/text-to-video | $1.02 | `query` |
| `POST /api/sippar/sell/video-gemini-omni-flash-1-1-image-to-video` | gemini-omni-flash-1-1-image-to-video | $0.32 | `query` |
| `POST /api/sippar/sell/video-gemini-omni-flash-1-1-text-to-video` | gemini-omni-flash-1-1-text-to-video | $0.32 | `query` |
| `POST /api/sippar/sell/video-grok-imagine-1-5-image-to-video-private` | grok-imagine-1-5-image-to-video-private | $0.55 | `query` |
| `POST /api/sippar/sell/video-grok-imagine-1-5-lite-image-to-video` | grok-imagine-1-5-lite-image-to-video | $0.15 | `query` |
| `POST /api/sippar/sell/video-grok-imagine-1-5-lite-text-to-video` | grok-imagine-1-5-lite-text-to-video | $0.14 | `query` |
| `POST /api/sippar/sell/video-grok-imagine-1-5-text-to-video-private` | grok-imagine-1-5-text-to-video-private | $0.54 | `query` |
| `POST /api/sippar/sell/video-happyhorse-1-1-image-to-video` | happyhorse-1-1-image-to-video | $0.48 | `query` |
| `POST /api/sippar/sell/video-happyhorse-1-1-text-to-video` | happyhorse-1-1-text-to-video | $0.48 | `query` |
| `POST /api/sippar/sell/video-kling-o3-4k-image-to-video` | kling-o3-4k-image-to-video | $1.38 | `query` |
| `POST /api/sippar/sell/video-kling-o3-4k-text-to-video` | kling-o3-4k-text-to-video | $1.38 | `query` |
| `POST /api/sippar/sell/video-kling-o3-pro-image-to-video` | kling-o3-pro-image-to-video | $0.52 | `query` |
| `POST /api/sippar/sell/video-kling-o3-pro-text-to-video` | kling-o3-pro-text-to-video | $0.52 | `query` |
| `POST /api/sippar/sell/video-kling-o3-standard-image-to-video` | kling-o3-standard-image-to-video | $0.38 | `query` |
| `POST /api/sippar/sell/video-kling-o3-standard-text-to-video` | kling-o3-standard-text-to-video | $0.38 | `query` |
| `POST /api/sippar/sell/video-kling-v3-pro-image-to-video` | kling-v3-pro-image-to-video | $0.62 | `query` |
| `POST /api/sippar/sell/video-kling-v3-pro-motion-control` | kling-v3-pro-motion-control | $0.64 | `query` |
| `POST /api/sippar/sell/video-kling-v3-pro-text-to-video` | kling-v3-pro-text-to-video | $0.62 | `query` |
| `POST /api/sippar/sell/video-kling-v3-standard-image-to-video` | kling-v3-standard-image-to-video | $0.47 | `query` |
| `POST /api/sippar/sell/video-kling-v3-standard-motion-control` | kling-v3-standard-motion-control | $0.49 | `query` |
| `POST /api/sippar/sell/video-kling-v3-standard-text-to-video` | kling-v3-standard-text-to-video | $0.47 | `query` |
| `POST /api/sippar/sell/video-kling-v3-turbo-pro-image-to-video` | kling-v3-turbo-pro-image-to-video | $0.48 | `query` |
| `POST /api/sippar/sell/video-kling-v3-turbo-pro-text-to-video` | kling-v3-turbo-pro-text-to-video | $0.48 | `query` |
| `POST /api/sippar/sell/video-kling-v3-turbo-standard-image-to-video` | kling-v3-turbo-standard-image-to-video | $0.39 | `query` |
| `POST /api/sippar/sell/video-kling-v3-turbo-standard-text-to-video` | kling-v3-turbo-standard-text-to-video | $0.39 | `query` |
| `POST /api/sippar/sell/video-kling-v4-flash-video-to-video` | kling-v4-flash-video-to-video | $0.55 | `query` |
| `POST /api/sippar/sell/video-kling-v4-image-to-video` | kling-v4-image-to-video | $0.60 | `query` |
| `POST /api/sippar/sell/video-kling-v4-reference-to-video` | kling-v4-reference-to-video | $0.60 | `query` |
| `POST /api/sippar/sell/video-kling-v4-text-to-video` | kling-v4-text-to-video | $0.60 | `query` |
| `POST /api/sippar/sell/video-ltx-2-5-pro-image-to-video` | ltx-2-5-pro-image-to-video | $0.54 | `query` |
| `POST /api/sippar/sell/video-ltx-2-5-pro-text-to-video` | ltx-2-5-pro-text-to-video | $0.54 | `query` |
| `POST /api/sippar/sell/video-minimax-h3-image-to-video` | minimax-h3-image-to-video | $0.35 | `query` |
| `POST /api/sippar/sell/video-minimax-h3-max-image-to-video` | minimax-h3-max-image-to-video | $0.31 | `query` |
| `POST /api/sippar/sell/video-minimax-h3-max-text-to-video` | minimax-h3-max-text-to-video | $0.31 | `query` |
| `POST /api/sippar/sell/video-minimax-h3-text-to-video` | minimax-h3-text-to-video | $0.35 | `query` |
| `POST /api/sippar/sell/video-pixverse-c1-image-to-video` | pixverse-c1-image-to-video | $0.23 | `query` |
| `POST /api/sippar/sell/video-pixverse-c1-text-to-video` | pixverse-c1-text-to-video | $0.23 | `query` |
| `POST /api/sippar/sell/video-runway-gen4-5` | runway-gen4-5 | $0.50 | `query` |
| `POST /api/sippar/sell/video-runway-gen4-5-text` | runway-gen4-5-text | $0.55 | `query` |
| `POST /api/sippar/sell/video-seedance-2-0-fast-image-to-video-basic` | seedance-2-0-fast-image-to-video-basic | $0.56 | `query` |
| `POST /api/sippar/sell/video-seedance-2-0-fast-text-to-video-basic` | seedance-2-0-fast-text-to-video-basic | $0.57 | `query` |
| `POST /api/sippar/sell/video-seedance-2-0-image-to-video-basic` | seedance-2-0-image-to-video-basic | $0.70 | `query` |
| `POST /api/sippar/sell/video-seedance-2-0-mini-image-to-video-basic` | seedance-2-0-mini-image-to-video-basic | $0.30 | `query` |
| `POST /api/sippar/sell/video-seedance-2-0-mini-text-to-video-basic` | seedance-2-0-mini-text-to-video-basic | $0.30 | `query` |
| `POST /api/sippar/sell/video-seedance-2-0-text-to-video-basic` | seedance-2-0-text-to-video-basic | $0.70 | `query` |
| `POST /api/sippar/sell/video-seedance-2-5` | seedance-2.5 | $1.20 | `query` |
| `POST /api/sippar/sell/video-seedance-2-5-flash-reference-to-video-basic` | seedance-2-5-flash-reference-to-video-basic | $0.85 | `query` |
| `POST /api/sippar/sell/video-seedance-2-5-image-to-video-basic` | seedance-2-5-image-to-video-basic | $1.20 | `query` |
| `POST /api/sippar/sell/video-seedance-2-5-reference-to-video` | seedance-2-5-reference-to-video | $1.20 | `query` |
| `POST /api/sippar/sell/video-seedance-2-5-reference-to-video-basic` | seedance-2-5-reference-to-video-basic | $1.20 | `query` |
| `POST /api/sippar/sell/video-seedance-2-5-text-to-video-basic` | seedance-2-5-text-to-video-basic | $1.20 | `query` |
| `POST /api/sippar/sell/video-veo3-1-fast-image-to-video` | fal-ai/veo3.1/fast/image-to-video | $0.73 | `query` |
| `POST /api/sippar/sell/video-veo3-1-fast-text-to-video` | veo3.1-fast-text-to-video | $0.45 | `query` |
| `POST /api/sippar/sell/video-veo3-1-full-image-to-video` | veo3.1-full-image-to-video | $1.16 | `query` |
| `POST /api/sippar/sell/video-veo3-1-full-text-to-video` | veo3.1-full-text-to-video | $1.16 | `query` |
| `POST /api/sippar/sell/video-vidu-q3-image-to-video` | vidu-q3-image-to-video | $0.59 | `query` |
| `POST /api/sippar/sell/video-vidu-q3-text-to-video` | vidu-q3-text-to-video | $0.59 | `query` |
| `POST /api/sippar/sell/video-wan-2-7-video-to-video` | wan-2-7-video-to-video | $0.75 | `query` |
| `POST /api/sippar/sell/video-wan-3-0-image-to-video` | wan-3-0-image-to-video | $0.44 | `query` |
| `POST /api/sippar/sell/video-wan-3-0-prime-image-to-video` | wan-3-0-prime-image-to-video | $0.56 | `query` |
| `POST /api/sippar/sell/video-wan-3-0-prime-text-to-video` | wan-3-0-prime-text-to-video | $0.56 | `query` |
| `POST /api/sippar/sell/video-wan-3-0-text-to-video` | wan-3-0-text-to-video | $0.44 | `query` |
| `POST /api/sippar/sell/website-video` | A video of a website | $0.09 | `url` |

Prices are in USDC, USD₮ or USA₮ on Celo. The 402 also offers USDC on Base and the wARS and wBRL peso and real
tokens on Celo; buy picks one of the three dollar tokens.

Data from: AntSeed (https://antseed.com/terms-of-service); Browserbase (https://www.browserbase.com/legal/terms-of-service). Each answer names its source; the terms of each source named here allow
reselling what it returns.

## Buying it

Every route answers an unpaid GET or POST with the 402. Quote and pay the request as you will send it, JSON body
included, so the price matches it. For this entry's main route:

```text
method: POST
url:    https://sippar.network/api/sippar/sell/video-kling-v4-text-to-video
body:   {"query": "ants carry a gold coin across a circuit board and drop it into a glowing jar, slow push-in, no text"}
```

## Failures

- A slow product, such as a video clip, answers in a minute or two. Keep the request open until it answers.
- If a paid call fails, times out or answers with an error, do not pay again. Tell the user, and reach Sippar
  through the terms page with the payment's transaction reference (`buy receipts` lists it). A call that failed
  before Sippar spent anything leaves the payment unused, and Sippar reconciles it.
