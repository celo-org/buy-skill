---
name: sippar/social
title: Sippar Context, public social media posts (x402)
description: Public social media data, paid per call: LinkedIn posts and company pages, Facebook posts, groups and Ad Library ads, Instagram, Threads and TikTok accounts and posts, and Mastodon, Lemmy and Discourse. People's posts come as details (link, author, date, counts) with a one-line summary, not their text. Each answer names its source.
category: social
stage: experimental
aliases: [sippar, social, linkedin, facebook, instagram, threads, tiktok, mastodon, lemmy, discourse]
service_url: https://sippar.network/api/sippar/buy/linkedin-social
payment:
  schemes: [exact]
  networks: [celo]
  assets: [USDC, USDT, USAT]
---

# Sippar Context, public social media posts

> Experimental listing: an early-stage third-party seller. buy has not reviewed it; confirm with the user before paying.

Sold directly by Sippar (sippar.network), not through the buy gateway: the payment goes to the seller's wallet.
Operator: Elad Mintzer, sole proprietor, Berlin (https://sippar.network/legal.html), elad@sippar.network.
Terms and support: https://sippar.network/api/sippar/sell/terms.
Every route's full options and an example request are in the free catalogue, `GET https://sippar.network/api/sippar/buy/catalog`.

From $0.02 to $0.44 a call.
Several routes are priced by the kind of data asked (`by`): each such row gives its cheapest and dearest
kind, and the 402 quotes the exact request.

| route | what comes back | price | example body fields |
|---|---|---|---|
| `POST /api/sippar/buy/community-forums` | A Mastodon account, hashtag or trends, Lemmy posts for a keyword, or a Discourse forum's topics | $0.02 (most kinds) to $0.44 (`by` mastodon-trends) | `query`, `by` |
| `POST /api/sippar/buy/facebook-social` | Facebook posts for a keyword, public groups and their posts, a page's posts, comments, events, or Meta Ad Library ads | $0.03 (Ad Library ads) to $0.28 (`by` events) | `query` |
| `POST /api/sippar/buy/instagram-social` | An Instagram account's posts, reels or public facts, posts for a hashtag, or a post's comments | $0.02 (`by` profile) to $0.06 (reels, hashtag or comments) | `query` |
| `POST /api/sippar/buy/linkedin-social` | Public LinkedIn posts for a search, or a company's posts, facts, headcount or ads | $0.03 (ten posts) to $0.15 (`"posts": "50"`) | `query` |
| `POST /api/sippar/buy/threads-social` | A Threads account's latest posts or public facts, posts for a keyword, or a post's replies | $0.02 (profile or replies) to $0.10 (posts or search) | `query` |
| `POST /api/sippar/buy/tiktok-social` | A TikTok profile's latest videos, one video, videos for a keyword, hashtag or sound, or comments | $0.02 (`by` video) to $0.11 (`by` sound) | `query` |

Prices are in USDC, USD₮ or USA₮ on Celo. The 402 also offers USDC on Base and the wARS and wBRL peso and real
tokens on Celo; buy picks one of the three dollar tokens.

Data from: Super Seeder, an Antseed seller (https://super-seeder.com/terms/); Apify (https://docs.apify.com/legal/general-terms-and-conditions); Antseed, the marketplace those sellers sell on (https://antseed.com/terms-of-service); Social Fetch (https://socialfetch.dev/terms); OpenStreetMap, through its public Nominatim server, for the map position on a listing row (data © OpenStreetMap contributors, ODbL, https://www.openstreetmap.org/copyright; usage policy https://operations.osmfoundation.org/policies/nominatim/). Each answer names its source. Sippar is responsible for the right to sell
what it returns.

Antseed serves one thing here: the one-line "In short" summary on post, comment and group rows, written by the model deepseek-v4-flash, bought on Antseed only from a seller named above whose own terms allow it. Each call is served by Apify or Social Fetch, and each answer names which one.

## Buying it

Every route answers an unpaid GET or POST with the 402. Quote and pay the request as you will send it, JSON body
included, so the price matches it. For this entry's main route:

```text
method: POST
url:    https://sippar.network/api/sippar/buy/linkedin-social
body:   {"query": "stablecoin payments"}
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
- These routes return public posts and public account facts. Instagram, Threads, TikTok and Mastodon take an account's
  handle or link and return its posts or public facts (name, bio, counts); every route's post rows carry the author's
  name and profile link. People's posts come as details only (link, author, date, counts) with a one-line summary
  Sippar writes, not their text; open the link to read a post. No route returns contact details, emails or
  follower lists, none searches for people, LinkedIn person profiles are not offered, and none takes a picture or clip.
- Before paying, confirm with the user that they want this account's or this search's public data, and use it only
  as the platform's own public view allows.
