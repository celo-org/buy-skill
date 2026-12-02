---
name: sippar/voices
title: Sippar Studio, text read aloud (x402)
description: Text read aloud by the voice model you pick, among them ElevenLabs, Gemini, MiniMax, Kokoro, Qwen3, Inworld and Chatterbox. Send the text and a voice. A long text is read in order and also returned as one joined audio file. Priced per character, and the 402 quotes the exact text.
category: media
stage: experimental
aliases: [sippar, voice, tts, text-to-speech, elevenlabs, kokoro, minimax, gemini]
service_url: https://sippar.network/api/sippar/sell/voice-kokoro
payment:
  schemes: [exact]
  networks: [celo]
  assets: [USDC, USDT, USAT]
---

# Sippar Studio, text read aloud

> Experimental listing: an early-stage third-party seller. buy has not reviewed it; confirm with the user before paying.

Sold directly by Sippar (sippar.network), not through the buy gateway: the payment goes to the seller's wallet.
Terms and support: https://sippar.network/api/sippar/sell/terms. Contact: the address on that page.
Every route's full options and an example request are in the free catalogue, `GET https://sippar.network/api/sippar/sell/catalog`.

From $0.03 to $0.03 a call. Each price is one default call, and the 402 quotes the exact request.

Each route returns the text read aloud (audio) by the model named in the row.

| route | what comes back | price | example body fields |
|---|---|---|---|
| `POST /api/sippar/sell/voice-chatterbox-hd` | Chatterbox HD | $0.03 | `query` |
| `POST /api/sippar/sell/voice-elevenlabs-turbo-v2-5` | ElevenLabs Turbo v2.5 | $0.03 | `query` |
| `POST /api/sippar/sell/voice-gemini-3-1-flash` | Gemini 3.1 Flash TTS | $0.03 | `query` |
| `POST /api/sippar/sell/voice-gradium-v1` | Gradium TTS | $0.03 | `query` |
| `POST /api/sippar/sell/voice-inworld-1-5-max` | Inworld TTS-1.5 Max | $0.03 | `query` |
| `POST /api/sippar/sell/voice-kokoro` | Kokoro | $0.03 | `query` |
| `POST /api/sippar/sell/voice-minimax-speech-02-hd` | MiniMax Speech-02 HD | $0.03 | `query` |
| `POST /api/sippar/sell/voice-qwen3-0-6b` | Qwen 3 TTS 0.6B | $0.03 | `query` |
| `POST /api/sippar/sell/voice-qwen3-1-7b` | Qwen 3 TTS 1.7B | $0.03 | `query` |
| `POST /api/sippar/sell/voice-xai-v1` | xAI TTS v1 | $0.03 | `query` |

Prices are in USDC, USD₮ or USA₮ on Celo. The 402 also offers USDC on Base and the wARS and wBRL peso and real
tokens on Celo; buy picks one of the three dollar tokens.

Data from: AntSeed (https://antseed.com/terms-of-service). Each answer names its source; the terms of each source named here allow
reselling what it returns.

## Buying it

Every route answers an unpaid GET or POST with the 402. Quote and pay the request as you will send it, JSON body
included, so the price matches it. For this entry's main route:

```text
method: POST
url:    https://sippar.network/api/sippar/sell/voice-kokoro
body:   {"query": "Hello from Sippar. This voice was bought on AntSeed and paid per character."}
```

## Failures

- A slow product, such as a video clip, answers in a minute or two. Keep the request open until it answers.
- If a paid call fails, times out or answers with an error, do not pay again. Tell the user, and reach Sippar
  through the terms page with the payment's transaction reference (`buy receipts` lists it). A call that failed
  before Sippar spent anything leaves the payment unused, and Sippar reconciles it.
