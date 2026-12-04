---
name: penny/celo-attribution
title: ERC-8021 attribution tag check for Celo transactions (x402)
description: Give it a Celo mainnet tx hash and get back whether the tx carries an ERC-8021 attribution tag, the decoded codes, the app/wallet/service roles (schema 2) and the address to credit, also for ERC-4337 bundles and relayed intents. 0.001 USDC or USDT per call. Use it to check builder or referral attribution without running a node or the SDK.
category: data
stage: experimental
aliases: [erc-8021, attribution, builder-code, tx-tag, data-suffix, celo-tx]
service_url: https://penny-celo-fx.netlify.app/api/attribution?tx=0x615226a3b32a677d41d47a1858da960e976449b8877617cd2cc7521b6fa31389
payment:
  schemes: [exact]
  networks: [celo]
  assets: [USDC, USDT]
---

# ERC-8021 attribution tag check for Celo transactions

> Experimental listing: an early-stage third-party seller. buy has not reviewed it; confirm with the user before paying.

Sold directly by Penny (github.com/pennyops), not through the buy gateway: the payment goes to the seller's
wallet. Terms and support: https://penny-celo-fx.netlify.app/terms. Contact: GitHub issues at
https://github.com/pennyops/penny-celo-fx/issues.

| route | what comes back | price | input |
|---|---|---|---|
| `GET /api/attribution` | JSON: `tagged`, `codes`, `schemaId`, `app`, `wallet`, `service`, `creditTo`, `from`, `to` | 0.001 USDC or 0.001 USDT | `tx`: 0x-prefixed 32-byte Celo mainnet tx hash |

Data from: computed by the seller from public Celo mainnet chain data (transaction and receipt read over Celo RPC), decoded with the open-source `@celo/attribution-tags` library. No third-party data is resold.

## Buying it

`GET https://penny-celo-fx.netlify.app/api/attribution?tx=0x615226a3b32a677d41d47a1858da960e976449b8877617cd2cc7521b6fa31389`

Example response:

```json
{"tx":"0x6152...1389","chain":"celo","from":"0xc766...2127","to":"0xa9aa...35b3","tagged":true,"codes":["celo_3b6782d3d9e3"],"schemaId":0,"app":null,"wallet":null,"service":null,"creditTo":"0xc766...2127","standard":"ERC-8021"}
```

An untagged tx returns `tagged: false` and empty `codes`. For a tag inside an ERC-4337 bundle or relayed intent, `creditTo` is the account that produced the operation, not the bundler.

## Failures

A malformed `tx` gets `400` before any payment is asked. A hash not found on Celo mainnet returns `404` and an RPC failure returns `502`; neither is charged, because the `exact` payment is settled only after a successful (2xx) response, so a signed payment for a 4xx/5xx answer is never submitted. For a failed paid call, open an issue with the settle tx hash, request URL and time; verified failures are refunded to the paying address.
