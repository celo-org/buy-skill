---
name: sippar/videos-from-pictures-and-clips
title: Sippar Studio, video from your picture or clip (x402)
description: One short video clip per call from the model you pick, starting on your own picture. Models include Kling, Veo, Seedance, Wan, MiniMax, Gemini Omni and Grok Imagine. Priced per clip at the chosen length and resolution; the 402 quotes the exact request. A clip takes a minute or two.
category: media
stage: experimental
aliases: [sippar, video, image-to-video, kling, veo, seedance, wan, minimax, gemini-omni, grok-imagine]
service_url: https://sippar.network/api/sippar/buy/video-fal-kling-video-v3-pro-image-to-video
payment:
  schemes: [exact]
  networks: [celo]
  assets: [USDC, USDT, USAT]
---

# Sippar Studio, video from your picture or clip

> Experimental listing: an early-stage third-party seller. buy has not reviewed it; confirm with the user before paying.

Sold directly by Sippar (sippar.network), not through the buy gateway: the payment goes to the seller's wallet.
Operator: Elad Mintzer, sole proprietor, Berlin (https://sippar.network/legal.html), elad@sippar.network.
Terms and support: https://sippar.network/api/sippar/sell/terms.
Every route's full options and an example request are in the free catalogue, `GET https://sippar.network/api/sippar/buy/catalog`.

From $0.30 to $2.40 a call. Each price is one default call, and the 402 quotes the exact request.
A price shown as a range follows the live rates of the models and their sellers; the 402 quotes the exact
request at today's rate. Where the code has a lowest price, the range starts there; its top is a quarter
above the dearest quote Sippar has seen. The 402 is always the price.

Each route returns one video clip (MP4) made by the model named in the row from your description and `firstFrame`, the picture the clip starts on: a public https:// link.

| route | what comes back | price | example body fields |
|---|---|---|---|
| `POST /api/sippar/buy/video-fal-alibaba-wan-3-0-image-to-video` | alibaba/wan-3.0/image-to-video | $0.48 to $0.77, follows live model rates | `query`, `firstFrame` |
| `POST /api/sippar/buy/video-fal-alibaba-wan-3-0-prime-image-to-video` | alibaba/wan-3.0-prime/image-to-video | $0.68 to $1.10, follows live model rates | `query`, `firstFrame` |
| `POST /api/sippar/buy/video-fal-bytedance-seedance-2-0-fast-image-to-video` | bytedance/seedance-2.0/fast/image-to-video | $0.73 to $1.20, follows live model rates | `query`, `firstFrame` |
| `POST /api/sippar/buy/video-fal-bytedance-seedance-2-0-image-to-video` | bytedance/seedance-2.0/image-to-video | $0.88 to $1.40, follows live model rates | `query`, `firstFrame` |
| `POST /api/sippar/buy/video-fal-bytedance-seedance-2-5-image-to-video` | bytedance/seedance-2.5/image-to-video | $1.20 to $2.40, follows live model rates | `query`, `firstFrame` |
| `POST /api/sippar/buy/video-fal-google-gemini-omni-flash-v1-1-image-to-video` | google/gemini-omni-flash/v1.1/image-to-video | $0.48 to $0.77, follows live model rates | `query`, `firstFrame` |
| `POST /api/sippar/buy/video-fal-kling-video-v3-pro-image-to-video` | fal-ai/kling-video/v3/pro/image-to-video | $0.94 to $1.50, follows live model rates | `query`, `firstFrame` |
| `POST /api/sippar/buy/video-fal-kling-video-v3-standard-image-to-video` | fal-ai/kling-video/v3/standard/image-to-video | $0.70 to $1.10, follows live model rates | `query`, `firstFrame` |
| `POST /api/sippar/buy/video-fal-minimax-h3-image-to-video` | minimax/h3/image-to-video | $0.30 to $0.48, follows live model rates | `query`, `firstFrame` |
| `POST /api/sippar/buy/video-fal-xai-grok-imagine-video-v1-5-image-to-video` | xai/grok-imagine-video/v1.5/image-to-video | $0.68 to $1.10, follows live model rates | `query`, `firstFrame` |
| `POST /api/sippar/buy/video-veo3-1-fast-image-to-video` | fal-ai/veo3.1/fast/image-to-video | $0.58 to $0.92, follows live model rates | `query`, `firstFrame` |

Prices are in USDC, USD₮ or USA₮ on Celo. The 402 also offers USDC on Base and the wARS and wBRL peso and real
tokens on Celo; buy picks one of the three dollar tokens.

Data from: klinn, an AntSeed seller (https://opencheap.si/terms); AntSeed, the marketplace those sellers sell on (https://antseed.com/terms-of-service). Each answer names its source. Sippar read each source's terms before
selling what it returns; the pull request that added this entry quotes the part that allows it.

## Buying it

Every route answers an unpaid GET or POST with the 402. Quote and pay the request as you will send it, JSON body
included, so the price matches it. For this entry's main route:

```text
method: POST
url:    https://sippar.network/api/sippar/buy/video-fal-kling-video-v3-pro-image-to-video
body:   {"query": "ants carry a gold coin across a circuit board and drop it into a glowing jar, slow push-in, no text", "firstFrame": "https://sippar.network/samples/picture.jpg"}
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
