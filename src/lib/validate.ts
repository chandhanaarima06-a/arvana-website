export type Lead = {
  clinic: string; clinicType: string; city: string; needs: string[]
  name: string; whatsapp: string; email: string; message: string; consent: boolean
}
export type Errors = Partial<Record<keyof Lead, string>>

export const STEP1: (keyof Lead)[] = ['clinic', 'clinicType', 'city', 'needs']

// Accepts "98765 43210", "+91 98765-43210", "098765 43210"; returns the 10 digits or null.
export function indianMobile(raw: string): string | null {
  const digits = raw.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '')
  return /^[6-9]\d{9}$/.test(digits) ? digits : null
}

export function validate(l: Lead): Errors {
  const e: Errors = {}
  if (l.clinic.trim().length < 2) e.clinic = 'Enter your clinic name.'
  if (!l.clinicType) e.clinicType = 'Choose your clinic type.'
  if (l.city.trim().length < 2) e.city = 'Enter your city.'
  if (!l.needs.length) e.needs = 'Pick at least one option, or "Not sure yet".'
  if (l.name.trim().length < 2) e.name = 'Enter your name.'
  if (!indianMobile(l.whatsapp)) e.whatsapp = 'Enter a 10-digit Indian mobile number, like 98765 43210.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(l.email.trim())) e.email = 'Enter an email like name@clinic.com.'
  if (!l.consent) e.consent = 'Tick this box so we can contact you about your demo.'
  return e
}
