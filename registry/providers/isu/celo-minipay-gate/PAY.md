---
name: isu/celo-minipay-gate
title: Deterministic Celo and MiniPay pre-deploy scanner (x402)
description: Scans submitted source files for six Celo and MiniPay payment bugs before deploy, including raw fee currency token addresses, mixed stablecoin decimals, missing CIP-64 gas headroom, pay all balance checks that ignore gas, MiniPay two step approve flows, and missing verification config. Returns a deterministic JSON report with a verdict, findings, evidence and fixes. 0.01 USDC, USDT or USAT per scan on Celo mainnet. Use before shipping a Celo or MiniPay payment app.
category: security
stage: experimental
aliases: [celo, minipay, pre-deploy, scanner, fee-currency, cip-64, stablecoin, security]
service_url: https://celo-minipay-gate.intergalacticunlimited.com/scan
service_method: POST
payment:
  schemes: [exact]
  networks: [celo]
  assets: [USDC, USDT, USAT]
---

# Deterministic Celo and MiniPay pre-deploy scanner

> Experimental listing: an early-stage third-party seller. buy has not reviewed it; confirm with the user before paying.

Sold directly by Intergalactic Services Unlimited (Michael York), not through the buy gateway: the payment goes to the seller's wallet. Terms and support: https://github.com/MikeysMolecules/celo-minipay-gate/issues. Contact: info@intergalacticunlimited.com.

| route | what comes back | price | input |
|---|---|---|---|
| `POST /scan` | deterministic JSON scan report with verdict, summary and findings | 0.01 USDC, USDT or USAT | JSON body with `files`, an array of `path` and `content` |
| `GET /` | free human and agent docs | free | none |
| `GET /health` | free service metadata | free | none |
| `GET /preview` | free sample scan output | free | none |
| `GET /openapi.json` | free OpenAPI 3.1 specification | free | none |

The paid scan checks submitted files for these Celo and MiniPay failure modes:

1. Raw 6 decimal USDC, USDT or USAT token addresses passed into `feeCurrency` instead of FeeCurrencyDirectory adapters.
2. Mixed 6 decimal and 18 decimal stablecoin math.
3. Missing +50,000 gas headroom on CIP-64 fee currency transactions.
4. Pay all or `balance >= amount` flows that fail when gas is reserved from the same stablecoin.
5. MiniPay two step `approve()` plus contract call incompatibility.
6. Missing Celoscan, Blockscout or Sourcify verification config in Celo deployment configs.

Data from: the seller's own deterministic rules applied to the files the caller submits. No upstream data provider is used.

The submitted source travels to a third party. Send only code the user agreed to share, and strip credentials and secrets first.

## Buying it

`POST /scan` answers the 402 to a POST with no body. The paid scan itself needs a JSON body. Quote the exact request you will send:

```text
buy_pay_quote
  url:    https://celo-minipay-gate.intergalacticunlimited.com/scan
  method: POST
  body:   "{\"files\":[{\"path\":\"src/pay.ts\",\"content\":\"const amount = parseEther(usdcInput);\"}]}"
```

Then `buy_curl` with the same URL, method and body, and `maxAmount` from the quote. From the CLI:

```sh
buy quote -X POST -H 'content-type: application/json' \
  --data '{"files":[{"path":"src/pay.ts","content":"const amount = parseEther(usdcInput);"}]}' \
  https://celo-minipay-gate.intergalacticunlimited.com/scan

buy curl --max-amount 0.01 -X POST -H 'content-type: application/json' \
  --data '{"files":[{"path":"src/pay.ts","content":"const amount = parseEther(usdcInput);"}]}' \
  https://celo-minipay-gate.intergalacticunlimited.com/scan
```

Pass `--token USDT` or `--token USAT` to pay in USDT or USAT instead of USDC.

Source and docs: https://github.com/MikeysMolecules/celo-minipay-gate

## What comes back

JSON with `tool`, `version`, `verdict`, `summary` (`files_scanned`, `blockers`, `reviews`, `suppressed`, `total_findings`), `elapsed_ms`, and `findings` (`rule`, `severity`, `title`, `file`, `line`, `evidence`, `fix`). A free sample of that report is at `GET /preview`.

## Failures

A response with a payment receipt header (`PAYMENT-RESPONSE` or `X-PAYMENT-RESPONSE`) was paid for, whatever its status. Never retry a timeout or `5xx` automatically: run `buy receipts --resolve` first. A `400`, `413` or `402` whose body has `paymentSettled: false` was not charged; fix the request and send it again. A `402` with `payment_settlement_failed` after a timeout may have settled: run `buy receipts --resolve` before paying again. A payload over 256 KiB returns `413`. `GET /scan` returns `405`. If a paid call failed to deliver its report, open an issue at https://github.com/MikeysMolecules/celo-minipay-gate/issues with the settlement transaction hash.
