# OrbitPay — invoices humans & AI agents can pay on Stellar

Freelancers and small shops create an invoice; a human or an AI agent pays it in XLM with the invoice memo; OrbitPay verifies amount + memo on Horizon and issues a public receipt with the tx hash.

Built for Stellar Hacks: Full Orbit. **Testnet only in this demo — no real funds.** AI-assisted build, disclosed honestly.

## Run
```bash
npm install
npm test
npm run demo   # funds 2 testnet accounts via Friendbot, pays a 2.5 XLM invoice, verifies receipt
npm start      # HTTP API on :3000 — POST /invoices {destination, amountXlm, description}
```
> Behind a proxy: `NODE_USE_ENV_PROXY=1 npm run demo`

## Verified testnet payment
- Invoice `OP-B38B1M6F`, 2.5 XLM
- Tx: `eebfff001abb0cfabb5e12ded1da6ed0c540784842f4c98b778a5eeed2e20c41`
- Explorer: https://stellar.expert/explorer/testnet/tx/eebfff001abb0cfabb5e12ded1da6ed0c540784842f4c98b778a5eeed2e20c41
- Receipt verified: memo, amount, destination, successful=true (see demo-output.txt)

## How it works
1. `createInvoice` validates destination, mints memo `OP-XXXXXXXX`, builds a SEP-7 `web+stellar:pay` URI (QR-ready).
2. Payer/agent signs a native XLM payment with that memo.
3. `verifyPayment` checks Horizon: payment op to destination, amount ≥ invoice, memo match.

## Limitations
In-memory invoice store, native XLM only, testnet demo keys are ephemeral. Not audited; do not use on mainnet as-is.
