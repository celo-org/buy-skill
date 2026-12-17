---
name: shipbastion/corridor-fx
title: Celo & multi-chain EVM proxy and owner control-plane audit (x402)
description: Read-only EVM EIP-1967 proxy slot, implementation/admin, and owner() control-plane upgrade-risk audit over public JSON-RPC. 0.02 per call in USDC, USDT or USAT on Celo (also offers gasless Permit2 wBRL and wARS on Celo).
category: finance
stage: experimental
aliases: [celo, audit, proxy, eip-1967, governance, security, corridor]
service_url: https://api.shipbastion.com/v1/celo/corridor/security-audit-local?chain=celo&address=0xa9AA0a64769cBed4d3B1Ceb4Df01CdE915C235b3
payment:
  schemes: [exact]
  networks: [celo]
  assets: [USDC, USDT, USAT]
---

# ShipBastion Celo & EVM Proxy Control-Plane Audit

> Experimental listing: an early-stage third-party seller. buy has not reviewed it; confirm with the user before paying.

Sold directly by OmniForge Studio (ShipBastion), not through the buy gateway: the payment goes to the seller's wallet (`0x4Ac77B91D00E4E7707868FfAbeF8a544637FE6b0`).
Paid x402 API refund policy (failed paid calls & on-chain settlement refunds): https://api.shipbastion.com/refund-policy.
Privacy & request retention policy: https://shipbastion.com/privacy.
Terms of service: https://api.shipbastion.com/terms. Contact: agentarenastudio@proton.me.
Open-source implementation: https://github.com/zColdWater/shipbastion-celo-corridor.

| route | what comes back | price | input |
|---|---|---|---|
| `GET /v1/celo/corridor/security-audit-local` | Read-only EVM bytecode size, EIP-1967 implementation/admin proxy slots, `owner()` control-plane posture, and upgrade-risk score | $0.02 USDC, USDT or USAT | `address` (`0x` 40-hex EVM address, required) and optional `chain` (`celo`, `base`, `ethereum`, `arbitrum`; default `celo`) |

The 402 response also offers `wBRL` and `wARS` (Permit2 on Celo); `buy` automatically selects USDC, USD₮ or USA₮ on Celo.

All checks are strictly read-only public EVM JSON-RPC inspections (`eth_getCode`, `eth_getStorageAt`, `eth_call` against `https://forno.celo.org`, `https://mainnet.base.org`, `https://ethereum-rpc.publicnode.com`, `https://arb1.arbitrum.io/rpc`) executed directly by the seller's server with no third-party data resale. Outputs are automated informational diagnostics, not a formal human audit or financial/legal advice; confirm contract addresses with the user before paying.

## Buying it

Quote the exact URL, including query parameters, before paying (signs nothing and pays nothing). Missing or invalid `address` values return HTTP `400` before facilitator settlement with zero charge, so always include `address`.

```text
buy_pay_quote
  url:    https://api.shipbastion.com/v1/celo/corridor/security-audit-local?chain=celo&address=0xa9AA0a64769cBed4d3B1Ceb4Df01CdE915C235b3
  method: GET
```

From the CLI:

```sh
buy quote 'https://api.shipbastion.com/v1/celo/corridor/security-audit-local?chain=celo&address=0xa9AA0a64769cBed4d3B1Ceb4Df01CdE915C235b3'
buy curl --max-amount 0.02 'https://api.shipbastion.com/v1/celo/corridor/security-audit-local?chain=celo&address=0xa9AA0a64769cBed4d3B1Ceb4Df01CdE915C235b3'
```

## Failures

- Input validation runs before facilitator verification and on-chain settlement, so malformed parameters (`address` or unsupported `chain`) return HTTP `400` with `{"ok":false,"settled":false}` and zero charge. Upstream RPC failures before settlement abort with HTTP `500` and `settled: false`.
- If a paid call carrying a `PAYMENT-RESPONSE` receipt fails or times out, do not pay again: run `buy receipts --resolve` first, and submit the Celo transaction hash and receiving wallet address via https://api.shipbastion.com/refund-policy (or `agentarenastudio@proton.me`) for full principal return within 1 business day.

## Your request

- ShipBastion queries only public EVM JSON-RPC state for the public contract `address` sent in the request, caches read-only RPC responses briefly (~10 minutes) for performance and rate-limit protection (https://shipbastion.com/privacy), and does not resell or publish caller request logs. Do not include personal data or secrets in query parameters.
