// xStocks on Solana. Every mint below is an official xStock issued by Backed
// (creator S7vYFFWH6BjJyEsdrPQpqpYTqLTrPRK6KW3VwsJuRaS), Token-2022, 8 decimals.
export const STOCKS = [
  { s: 'NVDA', n: 'NVIDIA', mint: 'Xsc9qvGR1efVDFGLrVsmkzv3qi45LTBjeUKSPmx9qEh', c: '#76B900' },
  { s: 'TSLA', n: 'Tesla', mint: 'XsDoVfqeBukxuZHWhdvWHBhgEHjGNst4MLodqsJHzoB', c: '#E31937' },
  { s: 'AAPL', n: 'Apple', mint: 'XsbEhLAtcf6HdfpFZ5xEMdqW8nfAvcsP5bdudRLJzJp', c: '#A2AAAD' },
  { s: 'SPY', n: 'S&P 500 ETF', mint: 'XsoCS1TfEyfFhfvj8EtZ528L3CaKBDBRqRapnBbDF2W', c: '#4F7BFF' },
  { s: 'QQQ', n: 'Nasdaq 100 ETF', mint: 'Xs8S1uUs1zvS2p7iwtsG3b6fkhpvmwz4GYU3gWAmWHZ', c: '#8B5CF6' },
  { s: 'MSFT', n: 'Microsoft', mint: 'XspzcW1PRtgf6Wj92HCiZdjzKCyFekVD8P5Ueh3dRMX', c: '#00A4EF' },
  { s: 'GOOGL', n: 'Alphabet', mint: 'XsCPL9dNWBMvFtTmwcCA5v3xWPSMEBCszbQdiLLq6aN', c: '#FBBC05' },
  { s: 'AMZN', n: 'Amazon', mint: 'Xs3eBt7uRfJX8QUs4suhyU8p2M6DoUDrJyWBa8LLZsg', c: '#FF9900' },
  { s: 'META', n: 'Meta', mint: 'Xsa62P5mvPszXL1krVUnU5ar38bBSVcWAB6fmPCo5Zu', c: '#0866FF' },
  { s: 'COIN', n: 'Coinbase', mint: 'Xs7ZdzSHLU9ftNJsii5fCeJhoRWSC32SQGzGQtePxNu', c: '#1652F0' },
  { s: 'MSTR', n: 'Strategy', mint: 'XsP7xzNPvEHS1m6qfanPUGjNmdnmsLKEoNAnHjdxxyZ', c: '#F7931A' },
  { s: 'PLTR', n: 'Palantir', mint: 'XsoBhf2ufR8fTyNSjqfU71DYGaE6Z3SUGAidpzriAA4', c: '#C9D1D9' },
  { s: 'AMD', n: 'AMD', mint: 'XsXcJ6GZ9kVnjqGsjBnktRcuwMBmvKWh8S93RefZ1rF', c: '#ED1C24' }
]

export const DECIMALS = 8
export const SOL_MINT = 'So11111111111111111111111111111111111111112'
export const JUP = 'https://lite-api.jup.ag'
export const GECKO = 'https://api.geckoterminal.com/api/v2/networks/solana'
export const EXPLORER = 'https://solscan.io'

// swaps that would move the price more than this are refused
export const MAX_IMPACT_PCT = 3
export const SLIPPAGE_BPS = 100

// venues that reject swaps routed into a third party token account
export const EXCLUDE_DEXES = []

// what each gift wallet gets on top of the stock, so the claim is free:
// rent for the receiver's token account plus a little for fees
export const CLAIM_FEE_BUFFER = 60_000 // lamports
export const CLAIM_CU_LIMIT = 120_000
export const CLAIM_CU_PRICE = 50_000 // micro lamports per CU

export const THEMES = {
  ny: { n: 'New Year', occ: 'Happy New Year', sw: 'linear-gradient(135deg,#FFFDF5,#E7E1CF)', r: '#E02424', ph: 'New year, new portfolio. Hold this till 2030.' },
  bday: { n: 'Birthday', occ: 'Happy Birthday', sw: 'linear-gradient(135deg,#FFF0F6,#FFA8CB)', r: '#7C3AED', ph: 'Happy birthday. Watch it grow.' },
  gg: { n: 'Congrats', occ: 'Congrats', sw: 'linear-gradient(135deg,#2A2416,#0A0905)', r: '#FFD36A', ph: 'You earned this.' },
  hey: { n: 'Just because', occ: 'Just because', sw: 'linear-gradient(135deg,#F1FFC4,#B8F02A)', r: '#0B3D1A', ph: 'Saw this and thought of you' }
}

export const IDEAS = [
  ['$10', 'NVDA', 'for your little brother'],
  ['$25', 'TSLA', 'for the friend who won\u2019t stop talking about Elon'],
  ['$50', 'SPY', 'for your niece\u2019s first portfolio'],
  ['$5', 'COIN', 'for the group chat degen'],
  ['$100', 'AAPL', 'for mum, instead of another candle'],
  ['$20', 'MSTR', 'for the Bitcoin maxi'],
  ['$15', 'META', 'for the one always on Instagram'],
  ['$30', 'QQQ', 'for your future self']
]

export const ICON = {
  gift: '<svg class="ico" viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v8h14v-8M12 8v12M12 8c-1.5-3.5-6-4-6-1.2C6 8 9 8 12 8zm0 0c1.5-3.5 6-4 6-1.2C18 8 15 8 12 8z"/></svg>',
  link: '<svg class="ico" viewBox="0 0 24 24"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',
  spark: '<svg class="ico" viewBox="0 0 24 24"><path d="M12 3c.6 4.8 2.4 6.6 7.2 7.2v.6C14.4 11.4 12.6 13.2 12 18h-.6c-.6-4.8-2.4-6.6-7.2-7.2v-.6c4.8-.6 6.6-2.4 7.2-7.2z"/><path d="M19 17v4M17 19h4"/></svg>',
  check: '<svg class="ico" viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  x: '<svg class="ico" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  sol: '<svg class="ico" viewBox="0 0 24 24"><path d="M6 7h13l-2 2.5H4zM4 14.5h13L19 17H6zM6 10.75h13l-2 2.5H4z"/></svg>',
  wallet: '<svg class="ico" viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="13" rx="3"/><path d="M16 12.5h2M3 9h15"/></svg>'
}
