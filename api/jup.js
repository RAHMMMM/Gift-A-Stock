// fallback for browsers that can't call Jupiter directly
const BASE = 'https://lite-api.jup.ag'
const PATHS = /^\/(price\/v3|swap\/v1\/quote|swap\/v1\/swap-instructions)(\?|$)/

export default async function handler (req, res) {
  const path = String(req.query.p || '')
  if (!PATHS.test(path)) return res.status(400).json({ error: 'bad path' })

  const init = { method: req.method === 'POST' ? 'POST' : 'GET', headers: {} }
  if (init.method === 'POST') {
    init.headers['content-type'] = 'application/json'
    init.body = typeof req.body === 'string' ? req.body : JSON.stringify(req.body)
  }
  try {
    const r = await fetch(BASE + path, init)
    res.status(r.status).setHeader('content-type', 'application/json')
    res.send(await r.text())
  } catch {
    res.status(502).json({ error: 'jupiter unreachable' })
  }
}
