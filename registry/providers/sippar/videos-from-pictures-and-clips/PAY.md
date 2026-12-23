---
name: sippar/videos-from-pictures-and-clips
title: Sippar Studio, video from your picture or clip (x402)
description: One short video clip per call from the model you pick, starting on your own picture: Flux 3 Max, Grok Imagine 1.5 Lite, Kling v3, Seedance 2.0 Fast, Seedance 2.5 or Wan 3.0 Prime. Or send your own clip and Kling v4 Flash or Wan 2.7 remakes it as you describe. Priced per clip at the chosen length and resolution, or by your clip's length; the 402 quotes the exact request. A clip from a picture takes a minute or two, a remade clip a few minutes.
category: media
stage: experimental
aliases: [sippar, video, image-to-video, video-to-video, clip, flux, seedance, grok-imagine, wan, kling]
service_url: https://sippar.network/api/sippar/buy/video-seedance-2-0-fast-image-to-video-basic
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

From $0.03 to $2.69 a call.
A clip is priced by its length and resolution: each row gives the price of its cheapest clip and of its
dearest one, at today's rates, and the 402 quotes the exact clip.

Each route returns one video clip (MP4) made by the model named in the row from your description and `firstFrame`, the picture the clip starts on: a public https:// link. The two clip-to-clip routes take `video` instead, your own clip, and remake it at its length: 3 to 10 s for Kling v4 Flash, 2 to 10 s for Wan 2.7.

| route | what comes back | price | example body fields |
|---|---|---|---|
| `POST /api/sippar/buy/video-flux-3-max-image-to-video` | flux-3-max-image-to-video | $0.82 (5 s at 720p) to $2.69 (10 s at 1080p) | `query`, `firstFrame` |
| `POST /api/sippar/buy/video-grok-imagine-1-5-lite-image-to-video` | grok-imagine-1-5-lite-image-to-video | $0.03 (1 s at 480p) to $1.12 (10 s at 1080p) | `query`, `firstFrame` |
| `POST /api/sippar/buy/video-kling-v3-pro-image-to-video` | kling-v3-pro-image-to-video | $0.25 (3 s, no sound) to $1.22 (10 s with sound) | `query`, `firstFrame` |
| `POST /api/sippar/buy/video-kling-v3-standard-image-to-video` | kling-v3-standard-image-to-video | $0.18 (3 s, no sound) to $1.33 (15 s with sound) | `query`, `firstFrame` |
| `POST /api/sippar/buy/video-kling-v4-flash-video-to-video` | kling-v4-flash-video-to-video | $0.30 (a 3 s clip) to $1.03 (a 10 s clip) | `query`, `video` |
| `POST /api/sippar/buy/video-seedance-2-0-fast-image-to-video-basic` | seedance-2-0-fast-image-to-video-basic | $0.19 (4 s at 480p) to $1.44 (15 s at 720p) | `query`, `firstFrame` |
| `POST /api/sippar/buy/video-seedance-2-5-image-to-video-basic` | seedance-2-5-image-to-video-basic | $0.32 (4 s at 480p) to $2.65 (15 s at 720p) | `query`, `firstFrame` |
| `POST /api/sippar/buy/video-wan-2-7-video-to-video` | wan-2-7-video-to-video | $0.28 (a 2 s clip) to $1.40 (a 10 s clip) | `query`, `video` |
| `POST /api/sippar/buy/video-wan-3-0-prime-image-to-video` | wan-3-0-prime-image-to-video | $0.08 (2 s at 480p) to $1.23 (15 s at 720p) | `query`, `firstFrame` |

Prices are in USDC, USD₮ or USA₮ on Celo. The 402 also offers USDC on Base and the wARS and wBRL peso and real
tokens on Celo; buy picks one of the three dollar tokens.

Data from: AiSpace, which runs each model it sells on Venice and is paid per call over x402 (https://aispace.bot/legal/terms); Venice (https://venice.ai/legal/tos). Each answer names its source. Sippar is responsible for the right to sell
what it returns.

## Buying it

Every route answers an unpaid GET or POST with the 402. Quote and pay the request as you will send it, JSON body
included, so the price matches it. For this entry's main route:

```text
method: POST
url:    https://sippar.network/api/sippar/buy/video-seedance-2-0-fast-image-to-video-basic
body:   {"query": "ants carry a gold coin across a circuit board and drop it into a glowing jar, slow push-in, no text", "firstFrame": "https://sippar.network/samples/picture.jpg"}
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
- A picture or clip you send must be the user's or one they may use. No real person's likeness without their consent,
  nothing taken from the media or showing public figures, and never sexual content involving minors. Pictures and
  clips of children are not accepted: Sippar's automated age check estimates the age of each visible face and refuses
  a picture or clip in which a face reads as possibly under 18. When a picture or clip shows a real person, say who it
  is in `people`: `me`, `ai-made` or `agreed` (everyone shown is an adult who agreed). Ask the user which applies, and
  never choose for them: Sippar records the answer with the purchase.
- Every picture and clip, sent inline (`data:`) or as a link, has its age check before payment, and a refusal there
  charges nothing. One that cannot be read or checked is refused before payment too. A link is read again when the
  clip is made; if its file changed and is refused then, the model is not paid and the same payment stays good.
- Sippar checks every description, picture and clip before anything is made and every clip a model makes before it is
  delivered, and refuses what breaks these rules.
