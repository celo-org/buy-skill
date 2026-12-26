---
name: txguard/web3-security-oracle
title: EVM, Celo and Solana pre-sign security, governance, yield and DEX checks (x402)
description: Pre-transaction security, contract governance, Aave V3 yield and Uniswap V3 quote checks for agents across Celo, EVM chains and Solana, 0.01 to 0.05 USDC or USDT per call on Celo. Covers token honeypot and LP scans, EVM eth_call simulation, proxy and Safe/timelock forensics, wallet approval exposure, Solana wire tx audit, calldata and EIP-712 checks, and 8-chain address validation.
category: finance
stage: experimental
aliases: [security, rug-check, honeypot, tx-simulation, governance, aave-yield, approvals, dex-quote, solana-audit, calldata, eip-712, celo, base, defi]
service_url: https://x402-web3-fin-gateway.vercel.app/api/v1/scan-token-risk
payment:
  schemes: [exact]
  networks: [celo]
  assets: [USDC, USDT]
---

# EVM, Celo and Solana pre-sign security, governance, yield and DEX checks

> Experimental listing: an early-stage third-party seller. buy has not reviewed it; confirm with the user before paying.

Sold directly by Shulang Chen ([@2848823170](https://github.com/2848823170)), not through
the buy gateway: the payment goes to the seller's wallet. Terms and support:
`https://x402-web3-fin-gateway.vercel.app/terms`. Contact: `chenshulang0223@gmail.com`.
Machine-readable route list and OpenAPI spec, free:
`https://x402-web3-fin-gateway.vercel.app/api/catalog`.

| route | what comes back | price | input |
|---|---|---|---|
| `GET` or `POST /api/v1/scan-token-risk` | live token honeypot, proxy, mint/freeze authority and DEX reserve scan | 0.01 USDC or USD₮ | `tokenAddress` (`0x...` or Solana Base58), optional `chain` (`auto`, `celo`, `base` or `solana`) |
| `GET` or `POST /api/v1/validate-address` | checksum, curve and network check across EVM, Celo, Solana, Bitcoin, Tron, TON, XRPL, Cosmos and Stacks | 0.01 USDC or USD₮ | `address`, optional `chain` and `expectedNetwork` |
| `GET` or `POST /api/v1/audit-calldata` | decoded EVM selector, recursive Multicall/Safe inner calls, unlimited approval and zero-minOut flags | 0.01 USDC or USD₮ | `data` (`0x...`), optional `to`, `value`, `chainId` and `sender` |
| `POST /api/v1/audit-eip712` | EIP-712 Permit, Permit2 and Seaport typed-data domain, spender and expiry risk audit | 0.01 USDC or USD₮ | JSON body with `typedData` (`domain`, `types`, `primaryType`, `message`) |
| `GET` or `POST /api/v1/inspect-contract-governance` | EIP-1967/UUPS/ZeppelinOS/Beacon/EIP-1167 proxy resolution and EOA vs Gnosis Safe `M-of-N` vs Timelock authority check | 0.04 USDC or USD₮ | `contractAddress` (`0x...`), optional `chain` (`celo`, `base`, `ethereum`, `arbitrum`, `optimism`, `polygon`) |
| `GET` or `POST /api/v1/defi-stable-yields` | live on-chain Aave V3 `USDC`/`USDT` supply & borrow APY %, utilization and idle withdrawable liquidity | 0.04 USDC or USD₮ | optional `chains` (default includes `celo`, `base`, `arbitrum`, `optimism`, `polygon`), `assets`, `minLiquidityUsd` |
| `GET` or `POST /api/v1/scan-wallet-approvals` | live native + ERC-20 amounts and unlimited router/Permit2 `allowance` exposure with `approve(spender,0)` revoke calldata | 0.04 USDC or USD₮ | `walletAddress` (`0x...`), optional `chain` (`celo`, `base`, `ethereum`, `arbitrum`) and `customSpenders` |
| `GET` or `POST /api/v1/simulate-evm-tx` | live `eth_call` revert decoder, `eth_estimateGas`, EOA calldata trap check and sender ERC-20 blast radius | 0.05 USDC or USD₮ | `to` (`0x...`), optional `from`, `value`, `data` and `chain` (`celo`, `base`, `ethereum`, `arbitrum`, `optimism`, `polygon`) |
| `GET` or `POST /api/v1/dex-quote-impact` | live Uniswap V3 `QuoterV2` multi-tier (`1bp`/`5bp`/`30bp`/`100bp`) quote, pure price impact bps and sandwich-safe `minAmountOut` | 0.05 USDC or USD₮ | `tokenIn`, `tokenOut`, `amountIn`, optional `chain` (`celo`, `base`, `arbitrum`, `ethereum`) and `slippageBps` |
| `GET` or `POST /api/v1/audit-solana-tx` | deterministic Solana Legacy & `v0` wire transaction decoder flagging `SystemProgram::Assign`, `SetAuthority` hijacks, `Approve` delegates and durable nonces | 0.05 USDC or USD₮ | `transaction` (Base64, Base58 or Hex), optional `encoding` and `expectedSigner` |

All routes accept **USDC** and **USD₮ (`USDT`)** on Celo (plus USDC on Base, Arbitrum,
Optimism, Polygon, Avalanche and Solana). Every paid route validates its arguments before
calling the facilitator's `/settle`: a missing or malformed parameter answers `400` with
`settled: false` and nothing is charged. Free fixed sample outputs are at
`GET /api/v1/<route>/sample`.

Data from: our own open-source static, cryptographic and bytecode/ABI analysis engine
([`2848823170/x402-web3-fin-gateway`](https://github.com/2848823170/x402-web3-fin-gateway),
MIT) plus live on-chain JSON-RPC contract reads (never resold raw) on Celo (`42220` via
`https://forno.celo.org`, [Forno docs](https://docs.celo.org/network/node/forno), and
`https://celo-rpc.publicnode.com`), Base (`8453` via `https://mainnet.base.org`,
[Base terms](https://docs.base.org/terms-of-service)), Arbitrum (`42161` via
`https://arb1.arbitrum.io/rpc`, [Arbitrum terms](https://arbitrum.io/tos)), Optimism (`10` via
`https://mainnet.optimism.io`, [Optimism policy](https://www.optimism.io/data-privacy-policy)),
Polygon & Ethereum (`137` & `1` via PublicNode, [PublicNode terms](https://publicnode.com/terms)),
and Solana (`https://api.mainnet-beta.solana.com`, [Solana terms](https://solana.com/tos)). No
CoinGecko or restricted third-party market feeds are called. Request bodies are evaluated in
memory and not stored.

## Automated risk signals, not financial advice

Outputs are technical bytecode, liquidity, yield and calldata signals for software and
agent workflows, not investment or legal advice. A low risk score does not guarantee a
token or contract is safe: confirm the price and any downstream trade or approval with the
user first.

## Buying it

Quote the exact route you plan to call. Both `GET` query parameters and `POST` JSON bodies
are accepted across the query/audit routes.

```text
buy_pay_quote
  url:    https://x402-web3-fin-gateway.vercel.app/api/v1/defi-stable-yields
  method: POST
```

Then `buy_curl` with the same URL and `maxAmount` from the quote (pass `token: "USDT"` or
`--token USDT` to pay in USD₮ instead of USDC). From the CLI:

```sh
buy quote 'https://x402-web3-fin-gateway.vercel.app/api/v1/scan-token-risk?tokenAddress=0xcebA9300f2b948710d2653dD7B07f33A8B32118C&chain=celo'
buy curl --max-amount 0.01 'https://x402-web3-fin-gateway.vercel.app/api/v1/scan-token-risk?tokenAddress=0xcebA9300f2b948710d2653dD7B07f33A8B32118C&chain=celo'
```

Or query Celo + cross-chain Aave V3 yields / Uniswap V3 Celo slippage quotes via `POST` JSON:

```sh
buy curl --max-amount 0.04 -X POST -H 'content-type: application/json' \
  -d '{"chains":["celo","base","arbitrum"],"assets":["USDC","USDT"]}' \
  'https://x402-web3-fin-gateway.vercel.app/api/v1/defi-stable-yields'
```

## What comes back

Each route returns `status: "ok"`, `tool`, a concise `summary` object (`safeToSign` /
`safeToTrade`, `riskLevel`, `riskScore` or best APY / `expectedAmountOut` / `minAmountOut`,
and `latencyMs` on most routes — every live RPC route except deterministic offline wire
decoding on `/api/v1/audit-solana-tx`), the full forensic payload (`scan`, `result`,
`inspection`, `oracle`, `report`, `quote` or `audit`), and `payment` (`transaction`,
`network`, `asset`, `amountAtomic`).

## Failures

A response with a payment receipt header (`PAYMENT-RESPONSE` or `X-PAYMENT-RESPONSE`) was
paid for, whatever its status. Never retry a timeout or `5xx` automatically: run
`buy receipts --resolve` first, and contact `chenshulang0223@gmail.com` with the settlement
transaction hash if a paid call failed to deliver its response.
