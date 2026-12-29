import {
  Connection, PublicKey, Keypair, SystemProgram, ComputeBudgetProgram,
  TransactionInstruction, TransactionMessage, VersionedTransaction, AddressLookupTableAccount
} from '@solana/web3.js'
import {
  TOKEN_2022_PROGRAM_ID, getMint, getAccountLenForMint, getScaledUiAmountConfig,
  getAssociatedTokenAddressSync, createAssociatedTokenAccountIdempotentInstruction,
  createTransferCheckedWithTransferHookInstruction, createCloseAccountInstruction
} from '@solana/spl-token'
import bs58 from 'bs58'
import {
  STOCKS, DECIMALS, SOL_MINT, JUP, MAX_IMPACT_PCT, SLIPPAGE_BPS,
  CLAIM_FEE_BUFFER, CLAIM_CU_LIMIT, CLAIM_CU_PRICE, EXCLUDE_DEXES
} from './config.js'

export const rpc = new Connection(location.origin + '/api/rpc', { commitment: 'confirmed' })
const T22 = TOKEN_2022_PROGRAM_ID
const sleep = ms => new Promise(r => setTimeout(r, ms))

export const bySymbol = s => STOCKS.find(x => x.s === s)
export const byMint = m => STOCKS.find(x => x.mint === m)

// ---------- prices ----------

export const prices = {} // symbol -> usd, plus SOL
export const change24h = {}

export async function loadPrices () {
  const ids = [SOL_MINT, ...STOCKS.map(s => s.mint)].join(',')
  const res = await jup(`/price/v3?ids=${ids}`)
  for (const [mint, p] of Object.entries(res || {})) {
    if (!p || !p.usdPrice) continue
    const key = mint === SOL_MINT ? 'SOL' : byMint(mint)?.s
    if (!key) continue
    prices[key] = p.usdPrice
    if (p.priceChange24h != null) change24h[key] = p.priceChange24h
  }
  return prices
}

async function jup (path, body) {
  const opts = body
    ? { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) }
    : {}
  let r
  try {
    r = await fetch(JUP + path, opts)
  } catch {
    // some in-app browsers block cross origin calls, go through our proxy
    r = await fetch('/api/jup?p=' + encodeURIComponent(path), opts)
  }
  const j = await r.json().catch(() => null)
  if (!r.ok) throw new Error(j?.error || `Jupiter error ${r.status}`)
  return j
}

// ---------- mint info (rent + ui multiplier) ----------

const mintCache = {}
export async function mintInfo (mint) {
  if (mintCache[mint]) return mintCache[mint]
  const m = await getMint(rpc, new PublicKey(mint), 'confirmed', T22)
  const scaled = getScaledUiAmountConfig(m)
  let mult = scaled ? scaled.multiplier : 1
  if (scaled && Number(scaled.newMultiplierEffectiveTimestamp) <= Date.now() / 1000) mult = scaled.newMultiplier || mult
  const ataLen = getAccountLenForMint(m)
  const ataRent = await rpc.getMinimumBalanceForRentExemption(ataLen)
  mintCache[mint] = { mint: m, mult, ataRent }
  return mintCache[mint]
}

export const rawToShares = (raw, mult) => Number(raw) / 10 ** DECIMALS * mult
export const sharesToRaw = (shares, mult) => BigInt(Math.floor(shares / mult * 10 ** DECIMALS))

// ---------- wallet ----------

export const wallet = { provider: null, pubkey: null }

function findProvider () {
  return window.phantom?.solana || window.solflare || window.backpack?.solana || window.solana || null
}

export async function connect () {
  const p = findProvider()
  if (!p) {
    const err = new Error('no wallet')
    err.noWallet = true
    throw err
  }
  const res = await p.connect()
  const pk = res?.publicKey || p.publicKey
  wallet.provider = p
  wallet.pubkey = new PublicKey(pk.toString())
  dispatchEvent(new CustomEvent('wallet', { detail: wallet.pubkey }))
  return wallet.pubkey
}

async function sendWithWallet (tx) {
  const p = wallet.provider
  if (p.signAndSendTransaction) {
    const res = await p.signAndSendTransaction(tx, { skipPreflight: false, maxRetries: 3 })
    return typeof res === 'string' ? res : res.signature
  }
  const signed = await p.signTransaction(tx)
  return rpc.sendRawTransaction(signed.serialize(), { maxRetries: 3 })
}

export async function waitFor (sig, label = 'Transaction') {
  for (let i = 0; i < 60; i++) {
    const { value } = await rpc.getSignatureStatuses([sig])
    const st = value[0]
    if (st?.err) throw new Error(`${label} failed on chain`)
    if (st && (st.confirmationStatus === 'confirmed' || st.confirmationStatus === 'finalized')) return st
    await sleep(1500)
  }
  throw new Error(`${label} is taking long, check Solscan`)
}

async function buildTx (payer, ixs, luts = []) {
  const { blockhash } = await rpc.getLatestBlockhash('confirmed')
  const msg = new TransactionMessage({ payerKey: payer, recentBlockhash: blockhash, instructions: ixs })
  return new VersionedTransaction(msg.compileToV0Message(luts))
}

// ---------- gift keys ----------

export function newGiftKey () {
  const kp = Keypair.generate()
  return { kp, seed: bs58.encode(kp.secretKey.slice(0, 32)) }
}

export function giftFromSeed (seed) {
  const bytes = bs58.decode(seed)
  if (bytes.length !== 32) throw new Error('bad key')
  return Keypair.fromSeed(bytes)
}

// sol the gift wallet needs so whoever claims pays nothing
async function claimFunding (mint) {
  const { ataRent } = await mintInfo(mint)
  return ataRent + CLAIM_FEE_BUFFER
}

// ---------- wrap: pay with SOL ----------

export async function quoteBuy (stock, usd, exclude = EXCLUDE_DEXES) {
  const sol = prices.SOL
  if (!sol) throw new Error('SOL price not loaded yet')
  const lamports = Math.round(usd / sol * 1e9)
  const { mult } = await mintInfo(stock.mint)

  // direct SOL > stock routes are preferred: multi hop routes into a fresh
  // gift account failed in dry runs, so they are only a fallback
  let best = null
  for (const direct of [true, false]) {
    let q
    try {
      q = await jup(`/swap/v1/quote?inputMint=${SOL_MINT}&outputMint=${stock.mint}&amount=${lamports}&slippageBps=${SLIPPAGE_BPS}` +
        `&restrictIntermediateTokens=true${direct ? '&onlyDirectRoutes=true' : ''}` +
        (exclude.length ? '&excludeDexes=' + encodeURIComponent(exclude.join(',')) : ''))
    } catch {
      continue
    }
    if (!q?.outAmount) continue
    const shares = rawToShares(q.outAmount, mult)
    const worth = shares * (prices[stock.s] || 0)
    const impact = Math.max(Number(q.priceImpactPct || 0) * 100, prices[stock.s] ? (1 - worth / usd) * 100 : 0)
    const venues = (q.routePlan || []).map(r => r.swapInfo?.label).filter(Boolean)
    best = { q, lamports, shares, impact, venues }
    if (impact <= MAX_IMPACT_PCT) break
  }

  if (!best) throw new Error('No route for ' + stock.s + ' right now')
  if (best.impact > MAX_IMPACT_PCT) {
    throw new Error(`${stock.s} is too thin right now (${best.impact.toFixed(1)}% price impact). Try a smaller gift or another stock.`)
  }
  return best
}

export async function wrapWithSol (stock, quote, gift) {
  const tx = await buildWrapWithSol(wallet.pubkey, stock, quote, gift.publicKey)
  const sig = await sendWithWallet(tx)
  await waitFor(sig, 'Wrapping ' + stock.s)
  return sig
}

export async function buildWrapWithSol (user, stock, quote, giftPk) {
  const mint = new PublicKey(stock.mint)
  const giftAta = getAssociatedTokenAddressSync(mint, giftPk, false, T22)

  const ixs = await jup('/swap/v1/swap-instructions', {
    quoteResponse: quote.q,
    userPublicKey: user.toBase58(),
    destinationTokenAccount: giftAta.toBase58(),
    wrapAndUnwrapSol: true,
    dynamicComputeUnitLimit: true,
    prioritizationFeeLamports: { priorityLevelWithMaxLamports: { maxLamports: 300000, priorityLevel: 'high' } }
  })
  if (ixs.error) throw new Error(ixs.error)

  const funding = await claimFunding(stock.mint)
  const list = [
    ...(ixs.computeBudgetInstructions || []).map(toIx),
    createAssociatedTokenAccountIdempotentInstruction(user, giftAta, giftPk, mint, T22),
    SystemProgram.transfer({ fromPubkey: user, toPubkey: giftPk, lamports: funding }),
    ...(ixs.setupInstructions || []).map(toIx),
    toIx(ixs.swapInstruction),
    ...(ixs.cleanupInstruction ? [toIx(ixs.cleanupInstruction)] : [])
  ]
  const luts = await loadLuts(ixs.addressLookupTableAddresses || [])
  return buildTx(user, list, luts)
}

// ---------- wrap: send xStock already in the wallet ----------

export async function heldShares (stock, owner = wallet.pubkey) {
  const ata = getAssociatedTokenAddressSync(new PublicKey(stock.mint), owner, false, T22)
  try {
    const b = await rpc.getTokenAccountBalance(ata)
    return { raw: BigInt(b.value.amount), shares: Number(b.value.uiAmountString || 0) }
  } catch {
    return { raw: 0n, shares: 0 }
  }
}

export async function wrapFromWallet (stock, shares, gift) {
  const user = wallet.pubkey
  const mint = new PublicKey(stock.mint)
  const { mult } = await mintInfo(stock.mint)
  const raw = sharesToRaw(shares, mult)
  const have = await heldShares(stock)
  if (have.raw < raw) throw new Error(`You need ${shares.toFixed(4)} ${stock.s}x but hold ${have.shares.toFixed(4)}`)

  const from = getAssociatedTokenAddressSync(mint, user, false, T22)
  const giftAta = getAssociatedTokenAddressSync(mint, gift.publicKey, false, T22)
  const funding = await claimFunding(stock.mint)
  const list = [
    ComputeBudgetProgram.setComputeUnitLimit({ units: 100000 }),
    ComputeBudgetProgram.setComputeUnitPrice({ microLamports: 100000 }),
    createAssociatedTokenAccountIdempotentInstruction(user, giftAta, gift.publicKey, mint, T22),
    await createTransferCheckedWithTransferHookInstruction(rpc, from, mint, giftAta, user, raw, DECIMALS, [], 'confirmed', T22),
    SystemProgram.transfer({ fromPubkey: user, toPubkey: gift.publicKey, lamports: funding })
  ]
  const sig = await sendWithWallet(await buildTx(user, list))
  await waitFor(sig, 'Wrapping ' + stock.s)
  return sig
}

// ---------- reading a gift ----------

export async function readGift (giftPk) {
  const [tokens, lamports] = await Promise.all([
    rpc.getParsedTokenAccountsByOwner(giftPk, { programId: T22 }),
    rpc.getBalance(giftPk)
  ])
  const items = []
  for (const { pubkey, account } of tokens.value) {
    const info = account.data.parsed.info
    const stock = byMint(info.mint)
    if (!stock) continue
    // the RPC already applies the scaled ui multiplier to uiAmountString
    const raw = BigInt(info.tokenAmount.amount)
    items.push({ stock, ata: pubkey, raw, shares: Number(info.tokenAmount.uiAmountString || 0) })
  }
  return { items: items.filter(i => i.raw > 0n), empties: items.filter(i => i.raw === 0n), lamports }
}

// ---------- claim (also used for take back) ----------
// one transaction, paid by the gift wallet itself:
// open the receiver's token account, move every share, close the gift's
// token account and send every last lamport to the receiver.

export async function claim (gift, state, to) {
  const tx = await buildClaim(gift.publicKey, state, to)
  tx.sign([gift])
  const sig = await rpc.sendRawTransaction(tx.serialize(), { maxRetries: 3 })
  await waitFor(sig, 'Claim')
  return sig
}

export async function buildClaim (payer, state, to) {
  const ixs = [
    ComputeBudgetProgram.setComputeUnitLimit({ units: CLAIM_CU_LIMIT }),
    ComputeBudgetProgram.setComputeUnitPrice({ microLamports: CLAIM_CU_PRICE })
  ]
  let rentSpent = 0
  let rentBack = 0

  for (const it of [...state.items, ...state.empties]) {
    const mint = new PublicKey(it.stock.mint)
    if (it.raw > 0n) {
      const dest = getAssociatedTokenAddressSync(mint, to, true, T22)
      const exists = await rpc.getAccountInfo(dest)
      if (!exists) rentSpent += (await mintInfo(it.stock.mint)).ataRent
      ixs.push(createAssociatedTokenAccountIdempotentInstruction(payer, dest, to, mint, T22))
      ixs.push(await createTransferCheckedWithTransferHookInstruction(rpc, it.ata, mint, dest, payer, it.raw, DECIMALS, [], 'confirmed', T22))
    }
    const acc = await rpc.getAccountInfo(it.ata)
    rentBack += acc ? acc.lamports : 0
    ixs.push(createCloseAccountInstruction(it.ata, payer, payer, [], T22))
  }

  const fee = 5000 + Math.ceil(CLAIM_CU_PRICE * CLAIM_CU_LIMIT / 1e6)
  const sweep = state.lamports + rentBack - rentSpent - fee
  if (sweep < 0) throw new Error('This gift is short on SOL for the claim. Add 0.003 SOL to it from any wallet and try again.')
  if (sweep > 0) ixs.push(SystemProgram.transfer({ fromPubkey: payer, toPubkey: to, lamports: sweep }))

  return buildTx(payer, ixs)
}

// ---------- helpers ----------

function toIx (i) {
  return new TransactionInstruction({
    programId: new PublicKey(i.programId),
    keys: i.accounts.map(a => ({ pubkey: new PublicKey(a.pubkey), isSigner: a.isSigner, isWritable: a.isWritable })),
    data: Buffer.from(i.data, 'base64')
  })
}

async function loadLuts (addrs) {
  if (!addrs.length) return []
  const infos = await rpc.getMultipleAccountsInfo(addrs.map(a => new PublicKey(a)))
  return infos.map((info, i) => info && new AddressLookupTableAccount({
    key: new PublicKey(addrs[i]),
    state: AddressLookupTableAccount.deserialize(info.data)
  })).filter(Boolean)
}

export function isAddress (s) {
  try {
    const pk = new PublicKey(s)
    return PublicKey.isOnCurve(pk.toBytes()) ? pk : null
  } catch {
    return null
  }
}
