import { Buffer } from 'buffer'
globalThis.Buffer = globalThis.Buffer || Buffer

import { $, intro, snow, unpack, usd, errorToast, short } from './ui.js'
import { STOCKS } from './config.js'
import { loadPrices, prices, connect } from './solana.js'
import { home, repaintHome, tiltStack } from './home.js'
import { claimPage, legacyPage } from './claim.js'
import { minePage } from './mine.js'
import { checkPage } from './check.js'

function route () {
  const h = location.hash.slice(1)
  if (h === 'make' || h === 'how') {
    if (!$('#make')) home()
    return $('#' + h)?.scrollIntoView({ behavior: 'smooth' })
  }
  scrollTo(0, 0)

  const gift = h.match(/^\/s\/([1-9A-HJ-NP-Za-km-z]{32,44})(?:\/([\w-]*))?/)
  if (gift) return claimPage(gift[1], unpack(gift[2] || ''))
  if (/^\/(g|d)\/[0-9a-fA-F]{64}/.test(h)) return legacyPage()
  if (h.startsWith('/mine')) return minePage()
  if (h === '/check') return checkPage()
  home()
}

function ticker () {
  const items = STOCKS.filter(s => prices[s.s]).map(s => `<span><b>${s.s}</b>${usd(prices[s.s])}</span>`).join('')
  if (items) $('#tick').innerHTML = `<div class="tr">${items}${items}</div>`
}

// hover glow on panels
addEventListener('pointermove', e => {
  const el = e.target.closest?.('.spot')
  if (!el) return
  const r = el.getBoundingClientRect()
  el.style.setProperty('--mx', e.clientX - r.left + 'px')
  el.style.setProperty('--my', e.clientY - r.top + 'px')
})

addEventListener('wallet', e => {
  $('#wbtn').textContent = short(e.detail.toBase58())
  $('#wbtn').classList.add('on')
})
$('#wbtn').onclick = () => connect().catch(errorToast)

addEventListener('hashchange', route)
intro()
snow()
tiltStack()
route()

const refreshPrices = () => loadPrices().then(() => { ticker(); repaintHome() }).catch(() => {})
refreshPrices()
setInterval(refreshPrices, 60000)
