# Gift a Stock

Give someone a real piece of NVIDIA, Tesla or Apple, as a link.

Gift a Stock wraps a Robinhood Stock Token in a link. The recipient taps it, unwraps the card and claims the stock into any wallet. No app, no signup, no wallet address needed.

Live: https://giftastock.xyz
Whitepaper: https://giftastock.xyz/whitepaper

## How a gift works

1. The sender picks one of 13 Stock Tokens (NVDA, TSLA, AAPL, SPY, QQQ, MSFT, GOOGL, AMZN, META, COIN, MSTR, PLTR, AMD) and an amount.
2. The app creates a brand new wallet in the sender's browser. This is the gift wallet.
3. The sender's wallet moves the Stock Tokens plus a few cents of ETH into the gift wallet. The ETH pays the claim fee, so claiming is free.
4. The gift wallet's private key is put only in the gift link, after the `#`. Browsers never send that part of a link to a server, so the key never reaches Gift a Stock.
5. Whoever opens the link can move the stock from the gift wallet into their own wallet.
6. Until it is claimed, the sender can take the gift back from My gifts on the device they wrapped it on. Gifts do not expire.

Gift a Stock never holds a gift. There is no app fee.

## Security model

* Each gift lives in its own fresh wallet, created client side.
* The key exists only in the link fragment (`#...`), which is never sent in HTTP requests.
* No private keys, seed phrases or API keys are stored in this repository.
* Chain reads go through the public Robinhood Chain RPC (`rpc.mainnet.chain.robinhood.com`) via a small proxy route.
* Treat a gift link like cash: anyone who opens it can claim it.

## Verify it yourself

You do not have to trust us. In the formatted bundle you can see the whole gift flow:

* [Line 18448](https://github.com/RAHMMMM/Gift-A-Stock/blob/main/source/app.formatted.js#L18448): a brand new wallet is created in your browser for each gift.
* [Line 18464](https://github.com/RAHMMMM/Gift-A-Stock/blob/main/source/app.formatted.js#L18464): the gift link is built with that wallet's key after the `#`, so it never goes to a server.
* [Line 18482](https://github.com/RAHMMMM/Gift-A-Stock/blob/main/source/app.formatted.js#L18482): your Stock Tokens are moved into the gift wallet.
* [Line 18486](https://github.com/RAHMMMM/Gift-A-Stock/blob/main/source/app.formatted.js#L18486): a few cents of ETH are added so the recipient claims for free.
* [Line 18120](https://github.com/RAHMMMM/Gift-A-Stock/blob/main/source/app.formatted.js#L18120): when a link is opened, the key is read from the `#` part of the address only.

## Repository layout

```
public/
  index.html        app shell
  app.js            app bundle as deployed (compiled)
  s.css, drop.css   styles
  whitepaper.html   whitepaper
  icon.svg          logo
source/
  app.formatted.js  the same bundle, formatted so it is easier to read
vercel.json         routes
```

## Status

This first public release contains the site exactly as it runs in production, including the compiled app bundle. The readable app source (wrap, claim, take back) and the API routes are being cleaned up and will be added here in the next update.

## Chain

Robinhood Chain mainnet. Stock Tokens are ERC-20 tokens issued by Robinhood Assets (Jersey) Limited.

## Disclaimer

Gift a Stock is independent software and is not affiliated with Robinhood. Stock Tokens are tokenized debt securities that track share prices; they are not shares and carry no voting rights. Not available to US persons or in restricted jurisdictions. Not financial advice.
