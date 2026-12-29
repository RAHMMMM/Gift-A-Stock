import { STOCKS, ICON } from './config.js'
import { bySymbol, giftFromSeed, readGift, claim } from './solana.js'
import { PublicKey } from '@solana/web3.js'
import { $, esc, usd, qty, toast, errorToast } from './ui.js'
import { gifts } from './store.js'

export function minePage () {
  const list = gifts.all()
  $('#app').innerHTML = `<section class="wrap"><div class="kick">My gifts</div><h2>Gifts you <span class="it">wrapped.</span></h2>
    <p class="dim" style="margin:-14px 0 22px">Saved on this device only. Keep your links safe.</p>
    <div id="list" class="list">${list.length ? '' : `<div class="panel center"><p class="dim">No gifts yet on this device.</p><a class="btn p" href="#/">${ICON.gift}Wrap a stock</a></div>`}</div></section>`

  const box = $('#list')
  for (const g of list) {
    const st = bySymbol(g.t) || STOCKS[0]
    const row = document.createElement('div')
    row.className = 'panel grow spot'
    row.innerHTML = `<div class="mono" style="--c:${st.c}">${esc(st.s[0])}</div>
      <div><b>${qty(g.sh)} ${esc(g.t)}</b> <span class="dim"><i class="sep"></i>${usd(g.u)}<i class="sep"></i>${new Date(g.at).toLocaleDateString()}${g.f ? '<i class="sep"></i>from ' + esc(g.f) : ''}</span></div>
      <div class="st dim ldots">Checking</div><div class="acts"></div>`
    box.appendChild(row)
    check(g, row)
  }
}

async function check (g, row) {
  const status = row.querySelector('.st')
  const acts = row.querySelector('.acts')
  let state
  try {
    state = await readGift(new PublicKey(g.addr))
  } catch {
    status.textContent = 'Could not load'
    return
  }
  status.classList.remove('ldots')
  if (!state.items.length) {
    status.innerHTML = g.funded || state.empties.length
      ? `<span class="okc">${ICON.check} Claimed</span>`
      : 'Never funded'
    return
  }
  status.textContent = 'Waiting to be claimed'
  acts.innerHTML = '<button class="btn g s" data-copy>Copy link</button><button class="btn g s" data-back>Take back</button>'
  acts.querySelector('[data-copy]').onclick = () => navigator.clipboard.writeText(g.link).then(() => toast('Link copied', 'ok'))
  acts.querySelector('[data-back]').onclick = async e => {
    const b = e.currentTarget
    b.disabled = true
    b.innerHTML = '<span class="ldots">Taking back</span>'
    try {
      const seed = g.link.match(/#\/s\/([1-9A-HJ-NP-Za-km-z]+)/)[1]
      await claim(giftFromSeed(seed), await readGift(new PublicKey(g.addr)), new PublicKey(g.sender))
      toast('Gift returned to your wallet', 'ok')
      minePage()
    } catch (err) {
      errorToast(err)
      b.disabled = false
      b.textContent = 'Take back'
    }
  }
}
