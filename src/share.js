import qrcode from 'qrcode-generator'
import { ICON } from './config.js'
import { card, esc, qty, toast, confetti } from './ui.js'

function qr (text) {
  const q = qrcode(0, 'M')
  q.addData(text)
  q.make()
  return q.createSvgTag({ cellSize: 4, margin: 2, scalable: true })
}

export function showShare (g) {
  const line = `I just gave you ${qty(g.sh)} ${g.t}. Unwrap it here:`
  const brag = `Just wrapped ${qty(g.sh)} $${g.t} as a gift on Solana. Skip the socks, gift the stock: ${location.origin}`

  const m = document.createElement('div')
  m.className = 'modal'
  m.innerHTML = `<div class="sheet"><button class="x" aria-label="Close">${ICON.x}</button>
    <div class="kick">Wrapped</div><h2 style="margin-bottom:6px">Your gift is <span class="it">ready.</span></h2>
    <p class="dim">Anyone with this link can claim it, so send it like cash.</p>
    <div class="share">${card(g.t, g.u, g.f, g.m, false, g.k)}<div class="qr">${qr(g.link)}</div></div>
    <div class="linkbox"><input readonly value="${esc(g.link)}"><button class="btn p s" id="cp">Copy link</button></div>
    <div class="sharebtns">
      <a class="btn g s" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(line + ' ' + g.link)}">WhatsApp</a>
      <a class="btn g s" target="_blank" rel="noopener" href="https://t.me/share/url?url=${encodeURIComponent(g.link)}&text=${encodeURIComponent(line)}">Telegram</a>
      <a class="btn g s" target="_blank" rel="noopener" href="https://x.com/intent/post?text=${encodeURIComponent(brag)}">Brag on X</a>
      <a class="btn g s" href="#/mine">My gifts</a>
    </div></div>`
  document.body.appendChild(m)

  m.querySelector('.x').onclick = () => m.remove()
  m.querySelector('[href="#/mine"]').addEventListener('click', () => m.remove())
  m.querySelector('#cp').onclick = async () => {
    try {
      await navigator.clipboard.writeText(g.link)
      toast('Link copied', 'ok')
    } catch {
      m.querySelector('input').select()
    }
  }
  confetti()
}
