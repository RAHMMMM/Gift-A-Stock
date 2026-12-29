import { STOCKS, THEMES, IDEAS, ICON } from './config.js'
import { rpc, prices, change24h, bySymbol, connect, wallet, quoteBuy, wrapWithSol, wrapFromWallet, heldShares, newGiftKey } from './solana.js'
import { $, $$, esc, usd, qty, card, reveal, errorToast, pack } from './ui.js'
import { gifts } from './store.js'
import { showShare } from './share.js'

const form = { sym: 'NVDA', amount: 25, theme: 'ny', pay: 'sol' }
let refresh = null

// slider is log scaled so $1 to $1000 feels even
const fromSlider = v => Math.max(1, Math.round(Math.pow(1000, v / 100)))
const toSlider = v => Math.round(Math.log(Math.max(1, v)) / Math.log(1000) * 100)

export function home () {
  const ideas = IDEAS.map(i => `<span>${i[0]} of <b>${i[1]}</b> ${esc(i[2])}</span><i class="dia"></i>`).join('')

  $('#app').innerHTML = `
  <section class="hero wrap">
    <div class="hl">
      <div class="pill rv"><i></i>Live on Solana</div>
      <h1 class="rv d1">Give someone a piece of <span class="it" id="rot">NVIDIA.</span></h1>
      <p class="lede rv d2">Wrap a real stock token in a link and send it to someone you love. They tap, and <b>it's theirs.</b> No app, no sign up.</p>
      <div class="cta rv d3"><a class="btn p" href="#make">${ICON.gift}Wrap a stock</a><a class="btn g" href="#how">How it works</a></div>
      <div class="trust rv d3"><span>Real xStocks on Solana</span><span>Pay with SOL</span><span>Nobody holds it but the link</span></div>
    </div>
    <div class="stack" id="stack">
      <div class="orb"></div>
      ${card('TSLA', 50, 'Emily', 'Happy birthday, legend', true, 'bday', 'c1')}
      ${card('AAPL', 100, 'Dad', 'Proud of you', true, 'gg', 'c2')}
      ${card('NVDA', 25, 'Santa', THEMES.ny.ph, true, 'ny', 'c3')}
      <div class="chip3 a">${ICON.gift}Gift claimed <b>+0.18 NVDA</b></div>
    </div>
  </section>
  <div class="wrap"><div class="stats rv" data-count="1">
    <div><b data-to="${STOCKS.length}">0</b><span class="sl">Real stocks to gift</span></div>
    <div><b>$0</b><span class="sl">For them to claim</span></div>
    <div><b>1</b><span class="sl">Link is all they need</span></div>
    <div><b class="it">Zero</b><span class="sl">Custody. The link holds it</span></div>
  </div></div>
  <section><div class="ideas"><div class="tr">${ideas}${ideas}</div></div></section>

  <section class="wrap" id="make" style="padding-top:20px"><div class="kick rv">Wrap a stock</div><h2 class="rv">Pick a stock. <span class="it">Pick a price.</span></h2>
    <div class="mk">
      <div class="panel form spot rv">
        <div class="step"><b>1</b>Stock</div>
        <div class="chips" id="chips">${STOCKS.map(s => `<button data-s="${s.s}" style="--c:${s.c}"><b>${s.s}</b><small></small></button>`).join('')}</div>
        <div class="spark" id="spark"></div>
        <div class="step"><b>2</b>Gift value</div>
        <div class="amtrow"><div class="amtbig"><small>$</small><span id="amt">25</span></div><div class="amtsh" id="conv"></div></div>
        <input type="range" id="slider" min="0" max="100" step="1">
        <div class="presets" id="pre">${[5, 10, 25, 50, 100, 250].map(v => `<button data-v="${v}">$${v}</button>`).join('')}</div>
        <div class="step"><b>3</b>Pay with</div>
        <div class="seg sm" id="pay">
          <button data-p="sol">${ICON.sol}<b>SOL</b><span>We swap it into the stock for you</span></button>
          <button data-p="held">${ICON.wallet}<b>xStock I hold</b><span>Send shares already in your wallet</span></button>
        </div>
        <div class="step"><b>4</b>Occasion</div>
        <div class="themes" id="themes">${Object.entries(THEMES).map(([k, t]) => `<button data-k="${k}"><i style="background:${t.sw};--r:${t.r}"></i>${t.n}</button>`).join('')}</div>
        <div class="step"><b>5</b>Make it personal</div>
        <div class="row2"><label class="lbl">From<input id="from" maxlength="24" placeholder="Your name"></label><label class="lbl">Message<input id="msg" maxlength="90"></label></div>
        <button class="btn p wide" id="wrap">${ICON.gift}Wrap it</button>
        <div class="fine" id="fine"></div>
      </div>
      <div class="prev rv d1"><div class="lbl">Live preview</div><div class="prevcard" id="prev"></div><div class="note">This is exactly what they'll unwrap</div></div>
    </div>
  </section>

  <section class="wrap" id="how"><div class="kick rv">How it works</div><h2 class="rv">Three taps. <span class="it">One very good gift.</span></h2>
    <div class="steps">
      <div class="panel spot rv"><span>01</span><div class="ic">${ICON.gift}</div><h3>Wrap</h3><p>Pick NVIDIA, Tesla, the S&amp;P 500 or 10 more. Pay in SOL and it is swapped through Jupiter straight into a fresh gift wallet.</p></div>
      <div class="panel spot rv d1"><span>02</span><div class="ic">${ICON.link}</div><h3>Send</h3><p>Send the link privately to one person. Whoever opens it can claim it, so treat it like cash.</p></div>
      <div class="panel spot rv d2"><span>03</span><div class="ic">${ICON.spark}</div><h3>Unwrap</h3><p>They tap and claim it straight into any Solana wallet, fees already paid. Unclaimed? Take it back from My gifts.</p></div>
    </div></section>

  <section class="wrap faq"><div class="kick rv">Good to know</div>
    <details class="rv"><summary>Is it a real stock?</summary><p>It's an xStock: a Solana token by Backed that tracks the share price and is backed 1:1 by the real share. It's a tracker certificate, not a share with voting rights, and it isn't available to US persons or in restricted countries. The issuer keeps admin powers over the token, as regulated tokens do.</p></details>
    <details class="rv"><summary>Who holds the gift before it's claimed?</summary><p>The link does. Each gift gets its own fresh Solana wallet whose key lives only inside the link (after the #, which never reaches any server). We never hold anything.</p></details>
    <details class="rv"><summary>What does it cost?</summary><p>The swap goes through Jupiter at market price. On top, about 0.004 SOL goes into the gift so claiming is free, and most of it lands with your friend when they claim.</p></details>
    <details class="rv"><summary>What if they never claim it?</summary><p>Open My gifts on the device you wrapped it on and tap Take back. Or open your own link and claim it to yourself.</p></details>
    <details class="rv"><summary>Group drops?</summary><p>Coming back soon on Solana.</p></details>
  </section>
  <section class="wrap"><div class="big-cta rv"><div class="kick" style="justify-content:center">New year, new portfolio</div><h2>Skip the socks.<br><span class="it">Gift the stock.</span></h2><a class="btn p" href="#make">${ICON.gift}Wrap a stock</a></div></section>`

  bind()
  rotateHero()
  reveal()
}

function bind () {
  const slider = $('#slider')
  const pick = (sel, attr, key, cast = String) => {
    $(sel).onclick = e => {
      const b = e.target.closest('button')
      if (!b) return
      form[key] = cast(b.dataset[attr])
      paint()
    }
  }
  pick('#chips', 's', 'sym')
  pick('#pre', 'v', 'amount', Number)
  pick('#themes', 'k', 'theme')
  pick('#pay', 'p', 'pay')
  slider.oninput = () => { form.amount = fromSlider(+slider.value); paint() }
  $('#from').oninput = paint
  $('#msg').oninput = paint
  $('#wrap').onclick = wrap

  const prev = $('.prev')
  prev.addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return
    const r = prev.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    $('#prev').style.transform = `rotateY(${x * 18}deg) rotateX(${-y * 18}deg)`
  })
  prev.addEventListener('pointerleave', () => { $('#prev').style.transform = '' })

  refresh = paint
  paint()
}

function paint () {
  if (!$('#chips')) return
  const slider = $('#slider')
  const st = bySymbol(form.sym)
  const p = prices[form.sym]

  $$('#chips button').forEach(b => {
    b.classList.toggle('on', b.dataset.s === form.sym)
    b.querySelector('small').textContent = prices[b.dataset.s] ? usd(prices[b.dataset.s]) : ''
  })
  $$('#pre button').forEach(b => b.classList.toggle('on', +b.dataset.v === form.amount))
  $$('#themes button').forEach(b => b.classList.toggle('on', b.dataset.k === form.theme))
  $$('#pay button').forEach(b => b.classList.toggle('on', b.dataset.p === form.pay))

  slider.value = toSlider(form.amount)
  slider.style.setProperty('--p', slider.value + '%')
  $('#amt').textContent = form.amount
  $('#msg').placeholder = THEMES[form.theme].ph

  $('#conv').innerHTML = p
    ? `= <b>${qty(form.amount / p)} ${form.sym}</b><br>at ${usd(p)} a share`
    : '<span class="ldots">Loading price</span>'

  const ch = change24h[form.sym]
  $('#spark').innerHTML = `<div style="flex:1"><b style="font:500 15px var(--b)">${esc(st.n)}</b><div class="fine">${esc(st.s)}x<i class="sep"></i>xStock on Solana</div></div>` +
    `<div class="sp-info"><b>${p ? usd(p) : '...'}</b>${ch != null ? `<span class="${ch >= 0 ? 'up' : 'dn'}"><i class="tri ${ch >= 0 ? 'u' : 'd'}"></i>${Math.abs(ch).toFixed(2)}%</span> today` : 'live'}</div>`

  const sol = prices.SOL
  $('#fine').textContent = form.pay === 'sol'
    ? `You pay about ${sol ? (form.amount / sol).toFixed(3) : '...'} SOL. It's swapped into ${form.sym}x through Jupiter right into the gift, plus about 0.004 SOL so your friend claims for free.`
    : `You send ${form.sym}x you already hold, plus about 0.004 SOL so your friend claims for free.`

  $('#prev').innerHTML = card(form.sym, form.amount, $('#from').value, $('#msg').value || THEMES[form.theme].ph, true, form.theme)
}

export const repaintHome = () => {
  refresh && $('#chips') && refresh()
  updateStack()
}

function updateStack () {
  $$('#stack .gcard').forEach(c => {
    const sym = c.querySelector('.gsym').textContent
    const v = parseFloat(c.querySelector('.gv').textContent.slice(1))
    if (prices[sym]) c.querySelector('.gsh').textContent = qty(v / prices[sym])
  })
}

let rotTimer
function rotateHero () {
  clearInterval(rotTimer)
  const names = [['NVIDIA.', 'NVDA'], ['Tesla.', 'TSLA'], ['Apple.', 'AAPL'], ['the S&P 500.', 'SPY'], ['Microsoft.', 'MSFT'], ['Amazon.', 'AMZN'], ['Coinbase.', 'COIN']]
  let i = 0
  rotTimer = setInterval(() => {
    const el = $('#rot')
    if (!el) return clearInterval(rotTimer)
    el.classList.add('out')
    setTimeout(() => {
      i = (i + 1) % names.length
      el.textContent = names[i][0]
      el.classList.remove('out')
      const c3 = $('#stack .c3')
      if (!c3) return
      const tmp = document.createElement('div')
      tmp.innerHTML = card(names[i][1], 25, 'Santa', THEMES.ny.ph, true, 'ny', 'c3 flip')
      c3.replaceWith(tmp.firstElementChild)
    }, 350)
  }, 2600)
}

let stackTilt = false
export function tiltStack () {
  if (stackTilt) return
  stackTilt = true
  addEventListener('pointermove', e => {
    const s = $('#stack')
    if (!s || e.pointerType === 'touch') return
    const x = e.clientX / innerWidth - 0.5
    const y = e.clientY / innerHeight - 0.5
    s.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 8}deg)`
  })
}

async function wrap () {
  const btn = $('#wrap')
  const st = bySymbol(form.sym)
  const price = prices[form.sym]
  const label = btn.innerHTML
  try {
    if (!price) throw new Error('Price not loaded yet, try again in a second')
    if (!(form.amount >= 1)) throw new Error('Minimum gift is $1')
    await connect()
    btn.disabled = true

    const { kp, seed } = newGiftKey()
    const from = $('#from').value.trim()
    const msg = $('#msg').value.trim() || THEMES[form.theme].ph

    let shares
    let quote
    if (form.pay === 'sol') {
      btn.innerHTML = '<span class="ldots">Finding the best price</span>'
      quote = await quoteBuy(st, form.amount)
      shares = quote.shares
      const bal = await rpc.getBalance(wallet.pubkey)
      const need = quote.lamports + 6_000_000
      if (bal < need) throw new Error(`You need about ${(need / 1e9).toFixed(3)} SOL, your wallet has ${(bal / 1e9).toFixed(3)}`)
    } else {
      shares = form.amount / price
      const have = await heldShares(st)
      if (have.shares < shares) throw new Error(`You need ${qty(shares)} ${st.s}x but your wallet has ${qty(have.shares)}. Pick "SOL" to buy it in one go.`)
    }

    const params = new URLSearchParams({ t: form.sym, u: String(form.amount), k: form.theme })
    if (from) params.set('f', from)
    const link = `${location.origin}/g?${params}#/s/${seed}/${pack({ t: form.sym, u: form.amount, f: from, m: msg, k: form.theme })}`
    const gift = { link, addr: kp.publicKey.toBase58(), t: form.sym, u: form.amount, sh: shares, f: from, m: msg, k: form.theme, sender: wallet.pubkey.toBase58(), at: Date.now(), funded: false }

    // save before signing so the key is never lost if the tab closes mid way
    gifts.add(gift)

    btn.innerHTML = '<span class="ldots">Confirm in your wallet</span>'
    const sig = form.pay === 'sol'
      ? await wrapWithSol(st, quote, kp)
      : await wrapFromWallet(st, shares, kp)

    gifts.update(gift.addr, { funded: true, sig })
    showShare(gift)
  } catch (e) {
    errorToast(e)
  } finally {
    btn.disabled = false
    btn.innerHTML = label
  }
}

