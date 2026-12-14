import { useId, useState, type FormEvent, type ReactNode } from 'react'
import { CLINIC_TYPES, CONTACT, NEEDS, waLink } from '../site'
import { STEP1, indianMobile, validate, type Errors, type Lead } from '../lib/validate'

// FormSubmit forwards each submission to the inbox below. The first submission triggers a one-time activation email.
const ENDPOINT = `https://formsubmit.co/ajax/${CONTACT.email}`

const EMPTY: Lead = { clinic: '', clinicType: '', city: '', needs: [], name: '', whatsapp: '', email: '', message: '', consent: false }

type Status = { kind: 'idle' | 'sending' | 'sent' | 'error'; text?: string }

export default function DemoForm({ onDone }: { onDone?: () => void }) {
  const id = useId()
  const [lead, setLead] = useState<Lead>(EMPTY)
  const [step, setStep] = useState<1 | 2>(1)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const [honey, setHoney] = useState('')

  const set = <K extends keyof Lead>(key: K, value: Lead[K]) => {
    setLead(l => ({ ...l, [key]: value }))
    setErrors(e => ({ ...e, [key]: undefined }))
  }
  const toggleNeed = (need: string) => set('needs', lead.needs.includes(need) ? lead.needs.filter(n => n !== need) : [...lead.needs, need])

  const focusFirstError = (errs: Errors) => {
    const first = Object.keys(errs)[0]
    if (first) document.getElementById(`${id}-${first}`)?.focus()
  }

  const next = () => {
    const all = validate(lead)
    const errs = Object.fromEntries(STEP1.filter(k => all[k]).map(k => [k, all[k]])) as Errors
    setErrors(errs)
    if (Object.keys(errs).length) return focusFirstError(errs)
    setStep(2)
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (step === 1) return next()
    const errs = validate(lead)
    setErrors(errs)
    if (Object.keys(errs).length) {
      if (STEP1.some(k => errs[k])) setStep(1)
      return focusFirstError(errs)
    }
    if (honey) return setStatus({ kind: 'sent' }) // bots fill the hidden field; pretend success and send nothing
    setStatus({ kind: 'sending' })
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `New demo request: ${lead.clinic} (${lead.city})`,
          _template: 'table',
          _replyto: lead.email.trim(),
          Name: lead.name.trim(),
          Clinic: lead.clinic.trim(),
          'Clinic type': lead.clinicType,
          City: lead.city.trim(),
          WhatsApp: `+91 ${indianMobile(lead.whatsapp)}`,
          Email: lead.email.trim(),
          'Interested in': lead.needs.join(', '),
          Message: lead.message.trim() || '-',
          Page: location.pathname,
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || String(data.success) !== 'true') throw new Error(data.message || `The form service answered with error ${res.status}.`)
      setStatus({ kind: 'sent' })
      sessionStorage.setItem('arvana-demo-sent', '1')
    } catch (err) {
      setStatus({ kind: 'error', text: err instanceof Error ? err.message : 'Your request could not be sent.' })
    }
  }

  if (status.kind === 'sent') {
    return (
      <div className="form-done" role="status">
        <h3>Thanks{lead.name ? `, ${lead.name.trim().split(' ')[0]}` : ''}. Your demo request is in.</h3>
        <p>We'll message you on WhatsApp to fix a time. If you'd rather not wait, start the chat now.</p>
        <div className="form-actions">
          <a className="btn btn-wa" href={waLink(`Hi Arvana, I just requested a demo for ${lead.clinic || 'my clinic'}.`)} target="_blank" rel="noopener">Continue on WhatsApp</a>
          {onDone && <button type="button" className="btn btn-ghost" onClick={onDone}>Close</button>}
        </div>
      </div>
    )
  }

  const field = (key: keyof Lead, label: string, help: string, input: ReactNode) => (
    <div className={`field ${errors[key] ? 'has-error' : ''}`}>
      <label htmlFor={`${id}-${key}`}>{label}</label>
      {input}
      <p className="help" id={`${id}-${key}-help`}>{errors[key] ?? help}</p>
    </div>
  )
  const aria = (key: keyof Lead) => ({ id: `${id}-${key}`, 'aria-describedby': `${id}-${key}-help`, 'aria-invalid': !!errors[key] })

  return (
    <form className="demo-form" onSubmit={submit} noValidate>
      <ol className="form-steps" aria-label="Form progress">
        <li className={step === 1 ? 'is-on' : 'is-done'} aria-current={step === 1 ? 'step' : undefined}>About your clinic</li>
        <li className={step === 2 ? 'is-on' : ''} aria-current={step === 2 ? 'step' : undefined}>How to reach you</li>
      </ol>

      <input type="text" name="_honey" value={honey} onChange={e => setHoney(e.target.value)} tabIndex={-1} autoComplete="off" className="honey" aria-hidden="true" />

      {step === 1 ? (
        <div className="form-grid">
          {field('clinic', 'Clinic name', 'Helps us prepare for your clinic before the call.',
            <input {...aria('clinic')} value={lead.clinic} onChange={e => set('clinic', e.target.value)} autoComplete="organization" placeholder="e.g. Smile Dental Care" />)}
          {field('clinicType', 'Clinic type', 'We show you the questions your patients usually ask.',
            <select {...aria('clinicType')} value={lead.clinicType} onChange={e => set('clinicType', e.target.value)}>
              <option value="">Choose one</option>
              {CLINIC_TYPES.map(t => <option key={t}>{t}</option>)}
            </select>)}
          {field('city', 'City', 'Local search and ads depend on where your clinic is.',
            <input {...aria('city')} value={lead.city} onChange={e => set('city', e.target.value)} autoComplete="address-level2" placeholder="e.g. Chennai" />)}
          <fieldset className={`field field-wide ${errors.needs ? 'has-error' : ''}`} aria-describedby={`${id}-needs-help`}>
            <legend id={`${id}-needs`} tabIndex={-1}>What would you like help with?</legend>
            <div className="chips">
              {NEEDS.map(n => (
                <label key={n} className={`chip ${lead.needs.includes(n) ? 'is-on' : ''}`}>
                  <input type="checkbox" checked={lead.needs.includes(n)} onChange={() => toggleNeed(n)} />{n}
                </label>
              ))}
            </div>
            <p className="help" id={`${id}-needs-help`}>{errors.needs ?? 'Pick everything that applies. Not sure? Choose "Not sure yet" and we\'ll suggest where to start.'}</p>
          </fieldset>
        </div>
      ) : (
        <div className="form-grid">
          {field('name', 'Your name', 'So we know who to ask for.',
            <input {...aria('name')} value={lead.name} onChange={e => set('name', e.target.value)} autoComplete="name" placeholder="e.g. Dr. Asha" />)}
          {field('whatsapp', 'WhatsApp number', 'We\'ll message you here to fix the demo time.',
            <div className="prefix"><span>+91</span><input {...aria('whatsapp')} value={lead.whatsapp} onChange={e => set('whatsapp', e.target.value)} type="tel" inputMode="tel" autoComplete="tel-national" placeholder="98765 43210" /></div>)}
          {field('email', 'Email', 'For the demo invite and a short summary afterwards.',
            <input {...aria('email')} value={lead.email} onChange={e => set('email', e.target.value)} type="email" autoComplete="email" placeholder="name@clinic.com" />)}
          <div className="field field-wide">
            <label htmlFor={`${id}-message`}>Anything else? <span className="optional">(optional)</span></label>
            <textarea id={`${id}-message`} aria-describedby={`${id}-message-help`} rows={3} value={lead.message} onChange={e => set('message', e.target.value)} />
            <p className="help" id={`${id}-message-help`}>For example, how many enquiries you get a day, or what isn't working today.</p>
          </div>
          <div className={`field field-wide consent ${errors.consent ? 'has-error' : ''}`}>
            <label className="check">
              <input {...aria('consent')} type="checkbox" checked={lead.consent} onChange={e => set('consent', e.target.checked)} />
              <span>Arvana can contact me on WhatsApp, phone or email about this demo. I've read the <a href="/privacy-policy/" target="_blank">Privacy Policy</a>.</span>
            </label>
            {errors.consent && <p className="help" id={`${id}-consent-help`}>{errors.consent}</p>}
          </div>
        </div>
      )}

      {status.kind === 'error' && (
        <p className="form-error" role="alert">
          {status.text} Please try again, or <a href={waLink()} target="_blank" rel="noopener">book on WhatsApp</a> instead.
        </p>
      )}

      <div className="form-actions">
        {step === 2 && <button type="button" className="btn btn-ghost" onClick={() => setStep(1)}>Back</button>}
        <button type="submit" className="btn btn-primary" disabled={status.kind === 'sending'}>
          {step === 1 ? 'Next: your details' : status.kind === 'sending' ? 'Sending…' : 'Book my free demo'}
        </button>
      </div>
    </form>
  )
}
