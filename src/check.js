// #/check: dry runs the real wrap and claim transactions against mainnet with
// simulateTransaction (no signatures, nothing is sent). Handy before a release.
import { PublicKey, Keypair } from '@solana/web3.js'
import { STOCKS } from './config.js'
import { rpc, prices, loadPrices, quoteBuy, buildWrapWithSol, buildClaim, readGift } from './solana.js'
import { $, esc } from './ui.js'

// wallets that normally hold plenty of SOL, used as a pretend sender
const SOL_HOLDERS = [
  '5tzFkiKscXHK5ZXCGbXZxdw7gTjjD1mBwuoFbhUvuAi9',
  '9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM',
  'H8sMJSCQxfKiFTCfDR3DUMLPwcRbM61LGFJ8N4dK3WjS'
]

export async function checkPage () {
  $('#app').innerHTML = '<section class="wrap"><div class="kick">Self check</div><h2>Dry run on <span class="it">mainnet.</span></h2><pre id="out" class="panel" style="white-space:pre-wrap;font:12px var(--m);line-height:1.6"></pre></section>'
  const out = $('#out')
  const log = (ok, msg) => { out.innerHTML += `${ok === null ? '   ' : ok ? 'OK ' : 'NO '} ${esc(msg)}\n` }
  const sim = async tx => {
    const r = await rpc.simulateTransaction(tx, { sigVerify: false, replaceRecentBlockhash: true, commitment: 'confirmed' })
    return r.value
  }

  try {
    await loadPrices()
    log(!!prices.SOL, `prices: SOL ${prices.SOL}, ${STOCKS.filter(s => prices[s.s]).length}/${STOCKS.length} stocks`)

    let sender
    for (const a of SOL_HOLDERS) {
      if (await rpc.getBalance(new PublicKey(a)) > 2e9) { sender = new PublicKey(a); break }
    }
    log(!!sender, 'pretend sender ' + sender)

    for (const stock of STOCKS) {
      try {
        const exclude = new URLSearchParams(location.search).get('x')?.split(',').filter(Boolean)
        const quote = await quoteBuy(stock, 10, exclude || undefined)
        const gift = Keypair.generate().publicKey
        const tx = await buildWrapWithSol(sender, stock, quote, gift)
        const r = await sim(tx)
        log(!r.err, `wrap $10 ${stock.s} via ${quote.venues.join(' > ')}: ${quote.shares.toFixed(5)} shares, impact ${quote.impact.toFixed(2)}% ${r.err ? JSON.stringify(r.err) : ''}`)
      } catch (e) {
        log(false, `wrap $10 ${stock.s}: ${e.message}`)
      }
    }

    // claim: pretend a real holder of the token is the gift wallet
    const nv = STOCKS[0]
    const given = new URLSearchParams(location.search).get('holder')
    let holder = given ? new PublicKey(given) : null
    const big = holder ? { value: [] } : await rpc.getTokenLargestAccounts(new PublicKey(nv.mint))
    for (const acc of big.value.slice(0, 8)) {
      const info = await rpc.getParsedAccountInfo(acc.address)
      const owner = new PublicKey(info.value.data.parsed.info.owner)
      if (PublicKey.isOnCurve(owner.toBytes())) { holder = owner; break }
    }
    log(!!holder, 'pretend gift wallet ' + holder)
    const full = await readGift(holder)
    // a real gift holds one stock, so only move the NVDA
    const state = { ...full, items: full.items.filter(i => i.stock.s === nv.s), empties: [] }
    log(state.items.length > 0, 'read gift: ' + state.items.map(i => i.shares + ' ' + i.stock.s).join(', ') + ', ' + state.lamports + ' lamports')
    const to = Keypair.generate().publicKey
    const tx = await buildClaim(holder, state, to)
    const r = await sim(tx)
    log(!r.err, `claim to a fresh wallet: ${r.unitsConsumed} CU ${r.err ? JSON.stringify(r.err) + ' ' + (r.logs || []).slice(-4).join(' | ') : ''}`)
  } catch (e) {
    log(false, e.message)
  }
  log(null, 'done')
}
