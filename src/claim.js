import { STOCKS, THEMES, ICON, EXPLORER } from './config.js'
import { prices, bySymbol, giftFromSeed, readGift, claim, connect, isAddress } from './solana.js'
import { $, $$, esc, usd, qty, short, sleep, card, countUp, confetti, errorToast, toast } from './ui.js'

const broken = () => {
  $('#app').innerHTML = '<section class="wrap center" style="padding-top:120px"><h2>This link looks broken.</h2><a class="btn p" href="#/">Go home</a></section>'
}

export function claimPage (seed, meta) {
  let gift
  try {
    gift = giftFromSeed(seed)
  } catch {
    return broken()
  }
  const st = bySymbol(meta.t) || STOCKS[0]
  const th = THEMES[meta.k] || THEMES.ny

  $('#app').innerHTML = `<section class="wrap claim" style="--c:${st.c}">
    <div class="rays" id="rays"></div>
    <div class="kick" style="justify-content:center">${meta.f ? esc(th.occ) + ' from ' + esc(meta.f) : 'Someone sent you a gift'}</div>
    <h1 class="ch">You got <span class="it">a stock.</span></h1>
    ${meta.m ? `<p class="cmsg">\u201C${esc(meta.m)}\u201D</p>` : ''}
    <div class="boxw" id="boxw"><div class="box" id="box"><div class="lid"></div><div class="base"></div><div class="bow"></div></div><div class="tap">Tap to unwrap</div></div>
    <div id="reveal" class="reveal"></div></section>`

  let state = null
  const load = () => readGift(gift.publicKey).then(s => { state = s }).catch(() => setTimeout(load, 1500))
  load()

  $('#boxw').onclick = async () => {
    const box = $('#box')
    if (box.classList.contains('open')) return
    try { navigator.vibrate?.([30, 40, 60]) } catch {}
    box.classList.add('open')
    $('.tap')?.remove()
    confetti()
    $('#rays').classList.add('on')
    while (!state) await sleep(200)
    setTimeout(() => {
      $('#boxw').style.display = 'none'
      showReveal(gift, state, meta)
    }, 650)
  }
}

function showReveal (gift, state, meta) {
  const el = $('#reveal')
  if (!state.items.length) {
    el.innerHTML = `<div class="panel center"><h3>Already unwrapped</h3><p class="dim">This gift has been claimed. Want to send one?</p><a class="btn p" href="#/">${ICON.gift}Wrap a stock</a></div>`
    el.classList.add('in')
    return
  }

  const first = state.items[0]
  const price = prices[first.stock.s]
  const value = price ? first.shares * price : meta.u || 0
  const extra = state.items.slice(1).map(i => qty(i.shares) + ' ' + i.stock.s).join(', ')

  el.innerHTML = `${card(first.stock.s, value, meta.f, '', true, meta.k)}
    ${extra ? `<p class="dim center">+ ${extra}</p>` : ''}
    <div class="panel claimbox">
      <div class="lbl">Send it to your wallet</div>
      <button class="btn p wide" id="cw">Connect wallet &amp; claim</button>
      <div class="or">or paste any Solana address</div>
      <div class="linkbox"><input id="to" placeholder="Solana address" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="btn g s" id="ct">Claim</button></div>
      <p class="fine">No wallet yet? Get <a href="https://phantom.com" target="_blank" rel="noopener">Phantom</a> or <a href="https://solflare.com" target="_blank" rel="noopener">Solflare</a>, copy your address, come back to this link. Claiming is free.</p>
    </div>`
  el.classList.add('in')
  countUp($('.gsh', el), first.shares, v => qty(Math.max(v, 1e-9)), 1300)
  countUp($('.gv', el), value, v => usd(v), 1300)

  $('#cw').onclick = async () => {
    try {
      const to = await connect()
      await doClaim(gift, state, to)
    } catch (e) {
      errorToast(e)
    }
  }
  $('#ct').onclick = async () => {
    const to = isAddress($('#to').value.trim())
    if (!to) return toast('That is not a valid Solana address', 'bad')
    try {
      await doClaim(gift, state, to)
    } catch (e) {
      errorToast(e)
    }
  }
}

async function doClaim (gift, state, to) {
  const btns = $$('#cw,#ct')
  btns.forEach(b => { b.disabled = true })
  const cw = $('#cw')
  if (cw) cw.innerHTML = '<span class="ldots">Claiming</span>'
  try {
    const fresh = await readGift(gift.publicKey)
    if (!fresh.items.length) throw new Error('This gift was just claimed')
    const sig = await claim(gift, fresh, to)
    const what = fresh.items.map(i => qty(i.shares) + ' ' + i.stock.s).join(' + ')
    $('#reveal').innerHTML = `<div class="panel center done"><div class="big">${ICON.check}</div><h2>It's <span class="it">yours.</span></h2>
      <p class="dim">${what} is now in <b>${short(to.toBase58())}</b> on Solana.</p>
      <div class="cta" style="justify-content:center"><a class="btn g" target="_blank" rel="noopener" href="${EXPLORER}/tx/${sig}">View on Solscan</a><a class="btn p" href="#/">${ICON.gift}Send one back</a></div></div>`
    confetti()
    setTimeout(confetti, 500)
  } finally {
    btns.forEach(b => { b.disabled = false })
    if (cw && document.contains(cw)) cw.textContent = 'Connect wallet & claim'
  }
}

// links made on the Robinhood Chain version
export function legacyPage () {
  const target = 'https://giftastock-robinhood.vercel.app/' + location.hash
  $('#app').innerHTML = `<section class="wrap center" style="padding-top:120px"><h2>This gift lives on <span class="it">Robinhood Chain.</span></h2>
    <p class="dim">It was wrapped before we moved to Solana. It still works on the original site.</p>
    <a class="btn p" href="${esc(target)}">${ICON.gift}Open it there</a></section>`
}
