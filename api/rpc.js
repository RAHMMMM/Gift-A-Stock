// Solana JSON RPC proxy. Keeps the RPC key out of the browser and only
// forwards the calls the app actually makes. Falls back to public nodes
// when the main one is rate limited or down.
const ALLOWED = new Set([
  'getAccountInfo', 'getMultipleAccounts', 'getBalance', 'getLatestBlockhash',
  'getMinimumBalanceForRentExemption', 'getTokenAccountBalance', 'getTokenAccountsByOwner',
  'getSignatureStatuses', 'sendTransaction', 'simulateTransaction', 'getSlot', 'getBlockHeight',
  'getTokenLargestAccounts'
])

const UPSTREAMS = [
  process.env.SOLANA_RPC_URL,
  'https://api.mainnet-beta.solana.com',
  'https://solana-rpc.publicnode.com'
].filter(Boolean)

export default async function handler (req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' })

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body
  const calls = Array.isArray(body) ? body : [body]
  if (!calls.length || calls.length > 20 || calls.some(c => !ALLOWED.has(c?.method))) {
    return res.status(400).json({ error: 'method not allowed' })
  }

  let last = { status: 502, text: JSON.stringify({ error: 'rpc unreachable' }) }
  for (const url of UPSTREAMS) {
    try {
      const r = await fetch(url, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body)
      })
      const text = await r.text()
      last = { status: r.status, text }
      // only move on when the node itself refused or failed, never on a
      // normal rpc error like a failed simulation
      const refused = r.status !== 200 || /"code":\s*(429|-32602|-32005)/.test(text)
      if (!refused) break
    } catch {}
  }
  res.status(last.status).setHeader('content-type', 'application/json')
  res.send(last.text)
}
