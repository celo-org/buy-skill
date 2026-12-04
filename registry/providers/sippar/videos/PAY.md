---
name: sippar/videos
title: Sippar Studio, video clips from many models (x402)
description: One short video clip per call from the model you pick, among them Kling, Veo, Seedance, Wan, Runway, MiniMax, Grok Imagine and Vidu, made from a description alone, plus a walkthrough video of a public web page. Priced per clip at the chosen length and resolution, and the 402 quotes the exact clip. A clip takes a minute or two. To start from your own picture or clip, see sippar/videos-from-pictures-and-clips.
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
Operator: Elad Mintzer, sole proprietor, Berlin (https://sippar.network/legal.html), elad@sippar.network.
Terms and support: https://sippar.network/api/sippar/sell/terms.
Every route's full options and an example request are in the free catalogue, `GET https://sippar.network/api/sippar/sell/catalog`.

From $0.09 to $3.60 a call. Each price is one default call, and the 402 quotes the exact request.
A price shown as a range follows the live rates of the models and their sellers; the 402 quotes the exact
request at today's rate, and every quote Sippar has taken so far falls inside the range.

Each model route returns one video clip (MP4) made by the model named in the row from a description alone.

| route | what comes back | price | example body fields |
|---|---|---|---|
| `POST /api/sippar/sell/media-workflow` | The plan for a picture or video job over Sippar's picture and video models: Sippar searches… | $0.10 to $0.24, follows live model rates | `query`, `size`, `request` |
| `POST /api/sippar/sell/video-fal-alibaba-wan-3-0-prime-text-to-video` | alibaba/wan-3.0-prime/text-to-video, AntSeed sellers Open Forge, OpenCheap | $0.68 to $1.10, follows live model rates | `query` |
| `POST /api/sippar/sell/video-fal-alibaba-wan-3-0-text-to-video` | alibaba/wan-3.0/text-to-video, AntSeed sellers Open Forge, OpenCheap | $0.56 to $1.40, follows live model rates | `query` |
| `POST /api/sippar/sell/video-fal-bytedance-seedance-2-0-fast-text-to-video` | bytedance/seedance-2.0/fast/text-to-video | $1.10 to $1.90, follows live model rates | `query` |
| `POST /api/sippar/sell/video-fal-bytedance-seedance-2-0-text-to-video` | bytedance/seedance-2.0/text-to-video | $1.40 to $2.30, follows live model rates | `query` |
| `POST /api/sippar/sell/video-fal-bytedance-seedance-2-5-text-to-video` | bytedance/seedance-2.5/text-to-video | $2.20 to $3.60, follows live model rates | `query` |
| `POST /api/sippar/sell/video-fal-google-gemini-omni-flash-v1-1-text-to-video` | google/gemini-omni-flash/v1.1/text-to-video | $0.48 to $0.77, follows live model rates | `query` |
| `POST /api/sippar/sell/video-fal-kling-video-v3-pro-text-to-video` | fal-ai/kling-video/v3/pro/text-to-video | $0.94 to $1.50, follows live model rates | `query` |
| `POST /api/sippar/sell/video-fal-kling-video-v3-standard-text-to-video` | fal-ai/kling-video/v3/standard/text-to-video | $0.70 to $1.10, follows live model rates | `query` |
| `POST /api/sippar/sell/video-fal-lightricks-ltx-2-5-text-to-video-pro` | lightricks/ltx-2.5/text-to-video/pro | $0.69 to $1.10, follows live model rates | `query` |
| `POST /api/sippar/sell/video-fal-minimax-h3-max-text-to-video` | minimax/h3-max/text-to-video | $0.40 to $0.63, follows live model rates | `query` |
| `POST /api/sippar/sell/video-fal-minimax-h3-text-to-video` | minimax/h3/text-to-video | $0.30 to $0.48, follows live model rates | `query` |
| `POST /api/sippar/sell/video-fal-veo3-1-fast` | fal-ai/veo3.1/fast | $0.58 to $0.92, follows live model rates | `query` |
| `POST /api/sippar/sell/video-fal-xai-grok-imagine-video-v1-5-lite-text-to-video` | xai/grok-imagine-video/v1.5/lite/text-to-video | $0.16 to $0.25, follows live model rates | `query` |
| `POST /api/sippar/sell/video-fal-xai-grok-imagine-video-v1-5-text-to-video` | xai/grok-imagine-video/v1.5/text-to-video | $0.68 to $1.10, follows live model rates | `query` |
| `POST /api/sippar/sell/video-flux-3-max-text-to-video` | flux-3-max-text-to-video | $0.40 to $0.64, follows live model rates | `query` |
| `POST /api/sippar/sell/video-flux-3-text-to-video` | blackforestlabs/flux-3/text-to-video | $0.81 to $1.30, follows live model rates | `query` |
| `POST /api/sippar/sell/video-gemini-omni-flash-1-1-text-to-video` | gemini-omni-flash-1-1-text-to-video | $0.25 to $0.40, follows live model rates | `query` |
| `POST /api/sippar/sell/video-grok-imagine-1-5-lite-text-to-video` | grok-imagine-1-5-lite-text-to-video | $0.11 to $0.18, follows live model rates | `query` |
| `POST /api/sippar/sell/video-grok-imagine-1-5-text-to-video-private` | grok-imagine-1-5-text-to-video-private | $0.43 to $0.68, follows live model rates | `query` |
| `POST /api/sippar/sell/video-happyhorse-1-1-text-to-video` | happyhorse-1-1-text-to-video | $0.38 to $0.60, follows live model rates | `query` |
| `POST /api/sippar/sell/video-kling-o3-4k-text-to-video` | kling-o3-4k-text-to-video | $1.10 to $1.80, follows live model rates | `query` |
| `POST /api/sippar/sell/video-kling-o3-pro-text-to-video` | kling-o3-pro-text-to-video | $0.41 to $0.65, follows live model rates | `query` |
| `POST /api/sippar/sell/video-kling-o3-standard-text-to-video` | kling-o3-standard-text-to-video | $0.30 to $0.48, follows live model rates | `query` |
| `POST /api/sippar/sell/video-kling-v3-pro-text-to-video` | kling-v3-pro-text-to-video | $0.49 to $0.78, follows live model rates | `query` |
| `POST /api/sippar/sell/video-kling-v3-standard-text-to-video` | kling-v3-standard-text-to-video | $0.37 to $0.59, follows live model rates | `query` |
| `POST /api/sippar/sell/video-kling-v3-turbo-pro-text-to-video` | kling-v3-turbo-pro-text-to-video | $0.38 to $0.60, follows live model rates | `query` |
| `POST /api/sippar/sell/video-kling-v3-turbo-standard-text-to-video` | kling-v3-turbo-standard-text-to-video | $0.31 to $0.49, follows live model rates | `query` |
| `POST /api/sippar/sell/video-kling-v4-text-to-video` | kling-v4-text-to-video | $0.48 to $0.75, follows live model rates | `query` |
| `POST /api/sippar/sell/video-ltx-2-5-pro-text-to-video` | ltx-2-5-pro-text-to-video | $0.43 to $0.68, follows live model rates | `query` |
| `POST /api/sippar/sell/video-minimax-h3-max-text-to-video` | minimax-h3-max-text-to-video | $0.19 to $0.39, follows live model rates | `query` |
| `POST /api/sippar/sell/video-minimax-h3-text-to-video` | minimax-h3-text-to-video | $0.28 to $0.44, follows live model rates | `query` |
| `POST /api/sippar/sell/video-pixverse-c1-text-to-video` | pixverse-c1-text-to-video | $0.18 to $0.29, follows live model rates | `query` |
| `POST /api/sippar/sell/video-runway-gen4-5` | runway-gen4-5 | $0.40 to $0.63, follows live model rates | `query` |
| `POST /api/sippar/sell/video-runway-gen4-5-text` | runway-gen4-5-text | $0.44 to $0.69, follows live model rates | `query` |
| `POST /api/sippar/sell/video-seedance-2-0-fast-text-to-video-basic` | seedance-2-0-fast-text-to-video-basic | $0.45 to $0.72, follows live model rates | `query` |
| `POST /api/sippar/sell/video-seedance-2-0-mini-text-to-video-basic` | seedance-2-0-mini-text-to-video-basic | $0.24 to $0.38, follows live model rates | `query` |
| `POST /api/sippar/sell/video-seedance-2-0-text-to-video-basic` | seedance-2-0-text-to-video-basic | $0.56 to $0.88, follows live model rates | `query` |
| `POST /api/sippar/sell/video-seedance-2-5` | seedance-2.5 | $0.96 to $1.50, follows live model rates | `query` |
| `POST /api/sippar/sell/video-seedance-2-5-text-to-video-basic` | seedance-2-5-text-to-video-basic | $0.96 to $1.50, follows live model rates | `query` |
| `POST /api/sippar/sell/video-veo3-1-fast-text-to-video` | veo3.1-fast-text-to-video | $0.36 to $0.57, follows live model rates | `query` |
| `POST /api/sippar/sell/video-veo3-1-full-text-to-video` | veo3.1-full-text-to-video | $0.92 to $1.50, follows live model rates | `query` |
| `POST /api/sippar/sell/video-vidu-q3-text-to-video` | vidu-q3-text-to-video | $0.47 to $0.74, follows live model rates | `query` |
| `POST /api/sippar/sell/video-wan-3-0-prime-text-to-video` | wan-3-0-prime-text-to-video, AntSeed sellers Apex Ant | $0.33 to $0.70, follows live model rates | `query` |
| `POST /api/sippar/sell/video-wan-3-0-text-to-video` | wan-3-0-text-to-video, AntSeed sellers Apex Ant, Venice.ai Proxy, attacompute.ai | $0.35 to $0.55, follows live model rates | `query` |
| `POST /api/sippar/sell/website-video` | A video of a website | $0.09 | `url` |

Prices are in USDC, USD₮ or USA₮ on Celo. The 402 also offers USDC on Base and the wARS and wBRL peso and real
tokens on Celo; buy picks one of the three dollar tokens.

Data from: AntSeed (https://antseed.com/terms-of-service); Browserbase (https://www.browserbase.com/legal/terms-of-service). Each answer names its source. Sippar read each source's terms before
selling what it returns; the pull request that added this entry quotes the part that allows it.

## Buying it

Every route answers an unpaid GET or POST with the 402. Quote and pay the request as you will send it, JSON body
included, so the price matches it. For this entry's main route:

```text
method: POST
url:    https://sippar.network/api/sippar/sell/video-kling-v4-text-to-video
body:   {"query": "ants carry a gold coin across a circuit board and drop it into a glowing jar, slow push-in, no text"}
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
- A picture you send must be the user's or one they may use. No real person's likeness without their consent,
  no pictures taken from the media or of public figures, and never sexual content involving minors. When a
  picture shows a real person, say who is in it (the `people` field). Sippar checks every description and
  picture before anything is made and refuses what breaks these rules.
