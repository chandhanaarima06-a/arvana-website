// The email service can take a minute to answer, so the visitor never waits for it.
// A request stays in this browser until the service confirms it, and is tried again on the next visit.
const KEY = 'arvana-demo-unsent'
const MAX_TRIES = 4
type Unsent = { url: string; body: Record<string, string>; at: number; tries: number }

const load = (): Unsent | null => { try { return JSON.parse(localStorage.getItem(KEY) || 'null') } catch { return null } }
const save = (u: Unsent | null) => { try { u ? localStorage.setItem(KEY, JSON.stringify(u)) : localStorage.removeItem(KEY) } catch { /* storage is blocked: the request is still sent */ } }

async function deliver(u: Unsent, waits: number[]): Promise<void> {
  u.tries++
  save(u)
  try {
    // Form encoding needs no extra permission round trip (which alone took 25 to 40 seconds); keepalive lets it finish if the page is closed.
    const res = await fetch(u.url, { method: 'POST', headers: { Accept: 'application/json' }, body: new URLSearchParams(u.body), keepalive: true })
    const data = await res.json().catch(() => ({}))
    if (!res.ok || String(data.success) !== 'true') throw new Error(data.message || `The form service answered with error ${res.status}.`)
    save(null)
  } catch (err) {
    if (!waits.length || u.tries >= MAX_TRIES) throw err
    await new Promise(r => setTimeout(r, waits[0]))
    return deliver(u, waits.slice(1))
  }
}

export const sendLead = (url: string, body: Record<string, string>, waits = [3000, 10000]) => deliver({ url, body, at: Date.now(), tries: 0 }, waits)

/** Runs once per page load. Waits two minutes after the first try, so it doesn't double up with one still on its way. */
export function resendUnsent() {
  const u = load()
  if (!u) return
  const age = Date.now() - u.at
  if (u.tries >= MAX_TRIES || age > 7 * 864e5) return save(null)
  if (age > 120_000) return deliver(u, []).catch(() => {})
}
