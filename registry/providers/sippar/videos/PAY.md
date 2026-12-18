---
name: sippar/videos
title: Sippar Studio, video clips from several models (x402)
description: One short video clip per call from the model you pick, Flux 3 Max, Grok Imagine 1.5 Lite, Seedance 2.0 Mini or Wan 3.0 Prime, made from a description alone, plus a walkthrough video of a public web page. Priced per clip at the chosen length and resolution, and the 402 quotes the exact clip. A clip takes a minute or two. To start from your own picture or clip, see sippar/videos-from-pictures-and-clips.
category: media
stage: experimental
aliases: [sippar, video, clip, flux, grok-imagine, seedance, wan, website-video, walkthrough]
service_url: https://sippar.network/api/sippar/buy/video-grok-imagine-1-5-lite-text-to-video
payment:
  schemes: [exact]
  networks: [celo]
  assets: [USDC, USDT, USAT]
---

# Sippar Studio, video clips from several models

> Experimental listing: an early-stage third-party seller. buy has not reviewed it; confirm with the user before paying.

Sold directly by Sippar (sippar.network), not through the buy gateway: the payment goes to the seller's wallet.
Operator: Elad Mintzer, sole proprietor, Berlin (https://sippar.network/legal.html), elad@sippar.network.
Terms and support: https://sippar.network/api/sippar/sell/terms.
Every route's full options and an example request are in the free catalogue, `GET https://sippar.network/api/sippar/buy/catalog`.

From $0.02 to $2.69 a call.
A clip is priced by its length and resolution: each row gives the price of its cheapest clip and of its
dearest one, at today's rates, and the 402 quotes the exact clip.

Each model route returns one video clip (MP4) made by the model named in the row from a description alone.

| route | what comes back | price | example body fields |
|---|---|---|---|
| `POST /api/sippar/buy/video-flux-3-max-text-to-video` | flux-3-max-text-to-video | $0.82 (5 s at 720p) to $2.69 (10 s at 1080p) | `query` |
| `POST /api/sippar/buy/video-grok-imagine-1-5-lite-text-to-video` | grok-imagine-1-5-lite-text-to-video | $0.02 (1 s at 480p) to $1.12 (10 s at 1080p) | `query` |
| `POST /api/sippar/buy/video-seedance-2-0-mini-text-to-video-basic` | seedance-2-0-mini-text-to-video-basic | $0.13 (4 s at 480p) to $0.94 (15 s at 720p) | `query` |
| `POST /api/sippar/buy/video-wan-3-0-prime-text-to-video` | wan-3-0-prime-text-to-video | $0.08 (2 s at 480p) to $1.23 (15 s at 720p) | `query` |
| `POST /api/sippar/buy/website-video` | A video of a website | $0.09 | `url` |

Prices are in USDC, USD₮ or USA₮ on Celo. The 402 also offers USDC on Base and the wARS and wBRL peso and real
tokens on Celo; buy picks one of the three dollar tokens.

Data from: AiSpace, which runs each model it sells on Venice and is paid per call over x402 (https://aispace.bot/legal/terms); Browserbase (https://www.browserbase.com/legal/terms-of-service); Venice (https://venice.ai/legal/tos). Each answer names its source. Sippar is responsible for the right to sell
what it returns.

## Buying it

Every route answers an unpaid GET or POST with the 402. Quote and pay the request as you will send it, JSON body
included, so the price matches it. For this entry's main route:

```text
method: POST
url:    https://sippar.network/api/sippar/buy/video-grok-imagine-1-5-lite-text-to-video
body:   {"query": "ants carry a gold coin across a circuit board and drop it into a glowing jar, slow push-in, no text"}
```

## Failures

- A slow product, such as a video clip, can take minutes. Send `Prefer: respond-async` with the paid call to get
  a free `statusUrl` at once; GET it, unpaid, until `status` is `ready` or `failed`, `Retry-After` seconds apart.
- If a paid call fails, times out or answers with an error, do not pay again. Tell the user, and reach Sippar
  through the terms page with the payment's transaction reference (`buy receipts` lists it). A call that failed
  before Sippar spent anything leaves the payment unused, and Sippar reconciles it.
- A model's video clip has one more try: after a failure Sippar was charged for, the same payment is still good once.
  Present it again; the answer says whether it is still good.

## Your request

- Sippar keeps no log of request text. A delivered answer is held 15 minutes so it can be collected again
  without paying twice, then dropped. Send only text the user agreed to share, without personal data or secrets.
- A route that takes a `url` reads that page. Send only public pages the user is allowed to share.
- No route here takes a picture or a clip. Sippar checks every description before a clip is made and every clip a
  model makes before it is delivered, and refuses what breaks these rules: no real person's likeness without their
  consent, no public figures, and never sexual content involving minors.
