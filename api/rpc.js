// Solana JSON RPC proxy. Keeps the RPC key out of the browser and only
// forwards the calls the app actually makes.
const ALLOWED = new Set([
  'getAccountInfo', 'getMultipleAccounts', 'getBalance', 'getLatestBlockhash',
  'getMinimumBalanceForRentExemption', 'getTokenAccountBalance', 'getTokenAccountsByOwner',
  'getSignatureStatuses', 'sendTransaction', 'simulateTransaction', 'getSlot', 'getBlockHeight',
  'getTokenLargestAccounts'
])

const UPSTREAM = process.env.SOLANA_RPC_URL || 'https://api.mainnet-beta.solana.com'

export default async function handler (req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' })

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body
  const calls = Array.isArray(body) ? body : [body]
  if (!calls.length || calls.length > 20 || calls.some(c => !ALLOWED.has(c?.method))) {
    return res.status(400).json({ error: 'method not allowed' })
  }

  try {
    const r = await fetch(UPSTREAM, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body)
    })
    res.status(r.status).setHeader('content-type', 'application/json')
    res.send(await r.text())
  } catch (e) {
    res.status(502).json({ error: 'rpc unreachable' })
  }
}
