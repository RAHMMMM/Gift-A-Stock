# Gift a Stock

Send someone a real stock as a link. They open it and claim it to any Solana wallet.

Live: https://giftastock.xyz

## How it works

Every gift is its own throwaway Solana wallet. The key only exists in the link, after the `#`, so it never reaches a server.

Wrapping is one transaction signed by the sender:

1. open the gift wallet's token account for the stock
2. send it about 0.004 SOL so the claim costs the receiver nothing
3. swap SOL for the stock on Jupiter, straight into the gift's token account

Claiming is one transaction signed by the gift key:

1. open the receiver's token account (paid by the gift)
2. move every share
3. close the gift's token account
4. sweep every remaining lamport to the receiver, leaving the gift wallet at zero

Take back runs the same claim, pointed at the sender.

Stocks are [xStocks](https://xstocks.com) by Backed: Token-2022, 8 decimals. The mints are in [`src/config.js`](src/config.js).

## Where to look

| File | What |
| --- | --- |
| [`src/solana.js`](src/solana.js) | quotes, wrap and claim transactions, wallet |
| [`src/home.js`](src/home.js) | landing page and the wrap form |
| [`src/claim.js`](src/claim.js) | unwrap and claim page |
| [`src/mine.js`](src/mine.js) | gifts made on this device, take back |
| [`src/check.js`](src/check.js) | `/#/check`, dry runs wrap and claim on mainnet |
| [`api/rpc.js`](api/rpc.js) | RPC proxy with a method allowlist |

## Verify it yourself

Open `https://giftastock.xyz/#/check`. It builds a real $10 wrap for every stock and a real claim, then runs them through `simulateTransaction` on mainnet. Nothing is signed or sent.

## Run it

```
npm install
npm run build
npx vercel dev
```

Set `SOLANA_RPC_URL` to your own RPC. Without it the proxy uses public nodes.

## Notes

Only direct SOL to stock routes are used. Multi hop routes into a fresh token account failed in testing.

The old Robinhood Chain version is on the `robinhood` branch and still runs at giftastock-robinhood.vercel.app. Old `#/g/...` links are sent there.

Not affiliated with Backed, xStocks or Jupiter. xStocks are not available to US persons. Not financial advice.
