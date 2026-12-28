---
name: sidecoo/verify402
title: Batch x402 endpoint preflight and Celo ERC-8004 agent audit (x402)
description: Live batch pre-payment verification for up to 5 x402 seller URLs (Celo eip155:42220 or Base eip155:8453) and/or 5 Celo ERC-8004 agent IDs in one call, 0.001 USDC on Celo. Probes GET/POST 402 quotes live, checks non-payable responses, network match, Node.js 16 KB header overflow, x402 v2 bazaar output examples, Celo USDT EIP-712 domain, replay timeout, silent empty_200/non_json_200 failures, and optional vet402 delivery history. Deterministic, no model.
category: agent-infrastructure
stage: experimental
aliases: [x402, preflight, celo, erc-8004, audit, verification, bazaar, silent-failure, sidecoo, verify402]
service_url: https://verify402.sidecoo.com/api/v1/deep-audit
service_method: POST
payment:
  schemes: [exact]
  networks: [celo]
  assets: [USDC]
---

# Batch x402 endpoint preflight and Celo ERC-8004 agent audit

> Experimental listing: an early-stage third-party seller. buy has not reviewed it; confirm with the user before paying.

Sold directly by Sidecoo (operator: Bao-Wen Chen, [@boowenchen](https://github.com/boowenchen)),
not through the buy gateway: the payment goes to the seller's wallet. Terms and support:
`https://verify402.sidecoo.com/terms`. Contact: `hackou.com@gmail.com` or
`https://github.com/boowenchen/sidecoo-celo-verify402/issues`. Failed audits are not settled or
charged (`verify -> execute -> settle`).

| route | what comes back | price | input |
|---|---|---|---|
| `POST /api/v1/deep-audit` | Batch preflight verdict (`ALLOW` / `WARN` / `BLOCK`), risk flags, live 402 header size, bazaar output declaration, Celo USDT EIP-712 domain check, `vet402` delivery timestamp, and/or Celo ERC-8004 `tokenURI` + Self Agent ID audit for up to 5 URLs and 5 agent IDs | 0.001 USDC | JSON body with non-empty `urls` (max 5 public HTTPS URLs) and/or `agentIds` (max 5 Celo ERC-8004 integer IDs), optional `network` (`eip155:42220` or `eip155:8453`) |

Note: Single-target checks (`GET /api/v1/preflight?url=...`, `GET /api/v1/agent/<id>`, and
`POST /mcp`) are free without payment. Use `POST /api/v1/deep-audit` when batching multiple URLs
or ERC-8004 agents in one paid call (or free up to 60/hr with Self Agent ID headers).

Data from: Live unpaid HTTP GET/POST probes performed at request time, public Celo Mainnet
JSON-RPC reads (`ERC-8004` Identity Registry, `SelfAgentRegistry`, `Verify402Registry`), and
optional delivery timestamps from [vet402.com](https://vet402.com/) (cached up to 10 minutes).

## Buying it

Quote the POST route first (an empty POST returns the 402 offer):

```sh
buy quote -X POST https://verify402.sidecoo.com/api/v1/deep-audit
```

Then send the JSON body with `buy curl`:

```sh
buy curl --max-amount 0.001 -X POST \
  -H 'Content-Type: application/json' \
  -d '{"urls":["https://agentguard-brief.onrender.com/market-brief"],"agentIds":[10364]}' \
  https://verify402.sidecoo.com/api/v1/deep-audit
```

URLs passed in `urls[]` are probed read-only without signing or paying them. Private/loopback
hosts are blocked.

## Failures

- `HTTP 400`: Invalid JSON or empty `urls[]` and `agentIds[]` — returned before `/verify` and `/settle` (not charged).
- `HTTP 500` (`X-Verify402-Auth-Tier: x402-not-settled`): Internal audit error before `/settle` — not charged.
- `HTTP 503` (`X-Verify402-Auth-Tier: x402-settlement-unknown`): Facilitator `/settle` timed out — do not resend a new payment automatically; run `buy receipts --resolve` or check Celo on-chain status first.
- For billing disputes or refunds (include Celo TX hash and timestamp), open an issue at `https://github.com/boowenchen/sidecoo-celo-verify402/issues` or email `hackou.com@gmail.com`.
