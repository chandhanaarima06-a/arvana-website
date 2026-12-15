// Self-check: node src/lib/send.check.ts
import assert from 'node:assert/strict'
import { resendUnsent, sendLead } from './send.ts'

const store = new Map<string, string>()
const KEY = 'arvana-demo-unsent'
Object.assign(globalThis, { localStorage: { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => store.set(k, v), removeItem: (k: string) => store.delete(k) } })
let calls = 0
const answer = (...replies: (object | Error)[]) => { calls = 0; globalThis.fetch = (async () => { const r = replies[Math.min(calls++, replies.length - 1)]; if (r instanceof Error) throw r; return Response.json(r) }) as typeof fetch }

answer(new Error('offline'), { success: 'true' })
await sendLead('https://x.test', { Name: 'Asha' }, [0, 0])
assert.equal(calls, 2) // tried again after a failure
assert.equal(store.has(KEY), false) // forgotten once delivered

answer(new Error('offline'))
await assert.rejects(sendLead('https://x.test', { Name: 'Asha' }, [0, 0]))
assert.equal(calls, 3)
assert.equal(JSON.parse(store.get(KEY)!).body.Name, 'Asha') // kept for the next visit

answer({ success: 'true' })
await resendUnsent()
assert.equal(calls, 0) // too soon
store.set(KEY, JSON.stringify({ ...JSON.parse(store.get(KEY)!), at: Date.now() - 700_000 }))
await resendUnsent()
assert.equal(calls, 1)
assert.equal(store.has(KEY), false)
console.log('send: all checks passed')
