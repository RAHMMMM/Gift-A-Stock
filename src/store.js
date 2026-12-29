// gifts you wrapped, kept on this device only
const KEY = 'gas_sol_gifts'

function read () {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]')
  } catch {
    return []
  }
}

function write (list) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list))
  } catch {}
}

export const gifts = {
  all: read,
  add (g) {
    write([g, ...read()])
  },
  update (addr, patch) {
    write(read().map(g => g.addr === addr ? { ...g, ...patch } : g))
  }
}
