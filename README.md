# Gift a Stock

Send someone a Robinhood Stock Token as a link. They open it and claim it to their wallet. No signup, no address needed.

https://giftastock.xyz

## How it works

When you wrap a gift the app makes a new wallet in your browser and sends the stock tokens into it, plus a little ETH so the claim costs the receiver nothing.

The private key of that wallet goes in the link after the `#`. Browsers don't send the part after `#` to the server, so we never see it. Whoever has the link can claim.

If nobody claims it you can take it back from My gifts (same device). Gifts don't expire.

No fees on our side. You only pay gas.

## Where to look

`source/app.formatted.js` is the deployed bundle run through prettier. The interesting bits:

- [L18448](https://github.com/RAHMMMM/Gift-A-Stock/blob/main/source/app.formatted.js#L18448) new gift wallet
- [L18464](https://github.com/RAHMMMM/Gift-A-Stock/blob/main/source/app.formatted.js#L18464) link with the key in the hash
- [L18482](https://github.com/RAHMMMM/Gift-A-Stock/blob/main/source/app.formatted.js#L18482) token transfer into the gift wallet
- [L18486](https://github.com/RAHMMMM/Gift-A-Stock/blob/main/source/app.formatted.js#L18486) ETH top up for the claim
- [L18120](https://github.com/RAHMMMM/Gift-A-Stock/blob/main/source/app.formatted.js#L18120) reading the key back from the hash

Unminified source and the api routes are coming in a later push.

## Files

```
public/      what's served on giftastock.xyz
source/      formatted copy of public/app.js
vercel.json  routes
```

## Stocks

NVDA TSLA AAPL SPY QQQ MSFT GOOGL AMZN META COIN MSTR PLTR AMD

Robinhood Chain mainnet, RPC `rpc.mainnet.chain.robinhood.com`.

## Notes

Not affiliated with Robinhood. Stock Tokens are debt securities issued by Robinhood Assets (Jersey) Limited, they track the share price but aren't shares. Not available to US persons. Not financial advice.
