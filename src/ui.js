import { STOCKS, THEMES, ICON } from './config.js'
import { prices, bySymbol } from './solana.js'

export const $ = (q, el = document) => el.querySelector(q)
export const $$ = (q, el = document) => [...el.querySelectorAll(q)]

export const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
export const usd = n => '$' + (n >= 100 ? n.toFixed(0) : n.toFixed(2))
export const qty = n => n >= 1 ? n.toFixed(3).replace(/\.?0+$/, '') : n.toPrecision(3)
export const short = a => a ? a.slice(0, 4) + '...' + a.slice(-4) : ''
export const sleep = ms => new Promise(r => setTimeout(r, ms))

export function toast (html, kind = '') {
  const t = document.createElement('div')
  t.className = 'toast ' + kind
  t.innerHTML = html
  $('#toasts').appendChild(t)
  setTimeout(() => t.classList.add('out'), 5200)
  setTimeout(() => t.remove(), 5800)
}

export function errorToast (e) {
  if (e?.noWallet) {
    return toast('No Solana wallet found. Open this page in <b>Phantom</b> or <b>Solflare</b>.', 'bad')
  }
  const msg = String(e?.message || e)
  if (/user rejected|rejected the request|declined/i.test(msg)) return toast('Cancelled in your wallet', 'bad')
  toast(esc(msg), 'bad')
}

// base64url json, used for the gift details after the key in the link
export const pack = o => btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
export function unpack (s) {
  try {
    return JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g, '+').replace(/_/g, '/')))))
  } catch {
    return {}
  }
}

export function card (sym, value, from, msg, big, theme = 'ny', extra = '') {
  const st = bySymbol(sym) || STOCKS[0]
  const p = prices[sym]
  const th = THEMES[theme] || THEMES.ny
  return `<div class="gcard t-${theme} ${big ? 'big' : ''} ${extra}" style="--c:${st.c}">
    <div class="gtop"><span class="glogo">${esc(st.s[0])}</span><span class="gsym">${esc(st.s)}</span><span class="gocc">${esc(th.occ)}</span></div>
    <div class="gamt"><span class="gsh">${p ? qty(value / p) : '0.00'}</span> <small>shares of ${esc(st.n)}</small></div>
    <div class="gusd">\u2248 <span class="gv">${usd(value)}</span> today</div>
    ${msg ? `<div class="gmsg">\u201C${esc(msg)}\u201D</div>` : ''}
    <div class="gfrom">${from ? 'From ' + esc(from) : 'A gift for you'}</div>
    <div class="ribbon"></div></div>`
}

export function countUp (el, to, fmt, ms = 1200) {
  if (!el) return
  const t0 = performance.now()
  const step = now => {
    const k = Math.min(1, (now - t0) / ms)
    el.textContent = fmt(to * (1 - Math.pow(1 - k, 3)))
    if (k < 1) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

let io
export function reveal () {
  io?.disconnect()
  io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return
    e.target.classList.add('in')
    io.unobserve(e.target)
    if (e.target.dataset.count) {
      $$('[data-to]', e.target).forEach(n => countUp(n, +n.dataset.to, v => Math.round(v), 1400))
    }
  }), { threshold: 0.15 })
  $$('.rv').forEach(el => io.observe(el))
}

export function confetti () {
  const c = document.createElement('canvas')
  c.className = 'confetti'
  document.body.appendChild(c)
  const dpr = Math.min(2, devicePixelRatio || 1)
  const ctx = c.getContext('2d')
  const w = innerWidth
  const h = innerHeight
  c.width = w * dpr
  c.height = h * dpr
  c.style.width = w + 'px'
  c.style.height = h + 'px'
  ctx.scale(dpr, dpr)
  const colors = ['#C6FF3A', '#FF3B3B', '#FFD36A', '#F4F1E8', '#5EE7A0']
  const bits = Array.from({ length: 180 }, () => ({
    x: w / 2, y: h * 0.45,
    vx: (Math.random() - 0.5) * 18, vy: -Math.random() * 18 - 4,
    r: Math.random() * 6.28, s: 4 + Math.random() * 7,
    c: colors[(Math.random() * 5) | 0]
  }))
  let frame = 0
  const draw = () => {
    ctx.clearRect(0, 0, w, h)
    for (const b of bits) {
      b.vy += 0.42; b.vx *= 0.99; b.x += b.vx; b.y += b.vy; b.r += 0.2
      ctx.save()
      ctx.translate(b.x, b.y)
      ctx.rotate(b.r)
      ctx.fillStyle = b.c
      ctx.fillRect(-b.s / 2, -b.s / 4, b.s, b.s / 2)
      ctx.restore()
    }
    if (++frame < 160) requestAnimationFrame(draw)
    else c.remove()
  }
  draw()
}

export function snow () {
  const c = $('#snow')
  const ctx = c.getContext('2d')
  let w, h
  const size = () => { w = c.width = innerWidth; h = c.height = innerHeight }
  size()
  addEventListener('resize', size)
  const flakes = Array.from({ length: 70 }, () => ({
    x: Math.random(), y: Math.random(), r: 0.6 + Math.random() * 1.8, v: 0.2 + Math.random() * 0.6, p: Math.random() * 6
  }))
  const tick = t => {
    ctx.clearRect(0, 0, w, h)
    ctx.globalAlpha = 0.5
    ctx.fillStyle = '#F4F1E8'
    for (const f of flakes) {
      f.y += f.v / h * 2
      if (f.y > 1) f.y = 0
      ctx.beginPath()
      ctx.arc((f.x + Math.sin(t / 2000 + f.p) * 0.01) * w, f.y * h, f.r, 0, 6.28)
      ctx.fill()
    }
    requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}

export function intro () {
  const el = $('#intro')
  if (!el) return
  const done = () => { document.documentElement.classList.add('nointro'); el.remove() }
  if (document.documentElement.classList.contains('nointro')) return el.remove()
  el.addEventListener('click', () => { el.classList.add('skip'); setTimeout(done, 520) }, { once: true })
  setTimeout(done, 3600)
}

export { ICON }
