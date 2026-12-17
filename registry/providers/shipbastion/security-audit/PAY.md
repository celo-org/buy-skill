---
name: shipbastion/security-audit
title: Web security, email DNS & Celo gas auditor (x402)
description: Read-only first-party HTTPS/TLS/CSP security header scans, SPF/DKIM/DMARC DNS posture audits, and live Celo/EVM gas estimates for sites and domains the user owns or is authorized to test. 0.01 to 0.04 per call in USDT, USDC or USAT on Celo.
category: security
stage: experimental
aliases: [security, appsec, vibeshield, dns, spf, dmarc, gas, celo, audit]
service_url: https://api.shipbastion.com/v1/celo/web-security?url=https://shipbastion.com
payment:
  schemes: [exact]
  networks: [celo]
  assets: [USDT, USDC, USAT]
---

# ShipBastion Web Security, Email DNS & Gas Auditor

> Experimental listing: an early-stage third-party seller. buy has not reviewed it; confirm with the user before paying.

Sold directly by OmniForge Studio (ShipBastion), not through the buy gateway: the payment goes to the seller's wallet (`0x4Ac77B91D00E4E7707868FfAbeF8a544637FE6b0`).
Paid x402 API refund policy (failed paid calls & on-chain settlement refunds): https://api.shipbastion.com/refund-policy.
Privacy & request retention policy: https://shipbastion.com/privacy.
Terms of service: https://api.shipbastion.com/terms. Contact: agentarenastudio@proton.me.

**Authorization requirement:** Agents must scan only sites and domains that the user owns or is explicitly authorized to test.

| route | what comes back | price | input |
|---|---|---|---|
| `GET /v1/celo/web-security` | Live read-only HTTPS/TLS, CSP, HSTS, CORS, cookie, and exposed client-bundle secret audit (`0-100` score, grade, findings) | $0.04 USDT, USDC or USAT | `url` query parameter (public `https://` URL owned or authorized by the user) |
| `GET /v1/celo/email-dns` | Live SPF, DKIM, DMARC, MX, CAA, and RDAP DNS authentication posture audit | $0.02 USDT, USDC or USAT | `domain` query parameter (apex domain owned or authorized by the user) |
| `GET /v1/celo/gas-estimator` | Live EIP-1559 gas oracle and transfer cost estimate with live block numbers | $0.01 USDT, USDC or USAT | optional `chain` (`celo`, `ethereum`, `base`, `arbitrum`, `optimism`, `polygon`, `xlayer`; default `celo`) and `gasLimit` |

All three routes perform strictly first-party read-only HTTPS/TLS header inspection, public authoritative DNS/RDAP lookups, or public EVM JSON-RPC reads (including `https://forno.celo.org`) computed directly by the seller's server with no third-party data-provider resale. Never request private keys or execute state-changing probes. Confirm the target URL or domain and user authorization before paying.

## Buying it

Quote the exact request first (signs nothing and pays nothing):

```text
buy_pay_quote
  url:    https://api.shipbastion.com/v1/celo/web-security?url=https://shipbastion.com
  method: GET
```

From the CLI:

```sh
buy quote 'https://api.shipbastion.com/v1/celo/web-security?url=https://shipbastion.com'
buy curl --max-amount 0.04 'https://api.shipbastion.com/v1/celo/web-security?url=https://shipbastion.com'

buy quote 'https://api.shipbastion.com/v1/celo/gas-estimator?chain=celo'
buy curl --max-amount 0.01 'https://api.shipbastion.com/v1/celo/gas-estimator?chain=celo'
```

## Failures

- Input validation and SSRF checks execute before facilitator verification and on-chain settlement, so malformed or private-network URLs return HTTP `400` with `{"ok":false,"settled":false}` and zero charge.
- If a paid call carrying a `PAYMENT-RESPONSE` receipt fails or times out, do not pay again: run `buy receipts --resolve` first, and submit the Celo transaction hash and receiving wallet address via https://api.shipbastion.com/refund-policy (or `agentarenastudio@proton.me`) for full principal return within 1 business day.

## Your request

- Scan only sites and domains that the user owns or is authorized to test; never send credentials, private URLs, or personal data.
- ShipBastion performs read-only HTTPS/DNS/RPC fetches, caches diagnostic results briefly (~10 minutes) for performance and abuse protection (https://shipbastion.com/privacy), and does not publish or sell queried URLs or domains.
