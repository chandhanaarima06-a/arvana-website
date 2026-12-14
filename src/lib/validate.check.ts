// Self-check: node src/lib/validate.check.ts
import assert from 'node:assert/strict'
import { indianMobile, validate } from './validate.ts'

assert.equal(indianMobile('98765 43210'), '9876543210')
assert.equal(indianMobile('+91 98765-43210'), '9876543210')
assert.equal(indianMobile('098765 43210'), '9876543210')
assert.equal(indianMobile('12345 67890'), null)
assert.equal(indianMobile('98765'), null)
const ok = { clinic: 'Smile Dental', clinicType: 'Dental clinic', city: 'Chennai', needs: ['Website'], name: 'Asha', whatsapp: '9876543210', email: 'a@b.in', message: '', consent: true }
assert.deepEqual(validate(ok), {})
assert.deepEqual(Object.keys(validate({ ...ok, email: 'nope', consent: false, needs: [] })).sort(), ['consent', 'email', 'needs'])
console.log('validate: all checks passed')
