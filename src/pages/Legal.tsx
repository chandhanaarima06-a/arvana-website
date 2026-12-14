import { useEffect, useState, type ReactNode } from 'react'
import { COOKIE_KEY } from '../App'
import { CONTACT } from '../site'

const UPDATED = '14 December 2026'

function Doc({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <main className="wrap page-narrow legal">
      <h1 className="page-title">{title}</h1>
      <p className="muted">Last updated: {UPDATED}</p>
      <p className="page-intro">{intro}</p>
      {children}
    </main>
  )
}

const Mail = () => <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>

export function PrivacyPolicy() {
  return (
    <Doc title="Privacy Policy" intro="This policy explains what personal data Arvana collects through this website and on WhatsApp, why we collect it, who we share it with and the choices you have. We follow India's Digital Personal Data Protection Act, 2023.">
      <h2>Who we are</h2>
      <p>Arvana ("we", "us") provides websites, search optimisation, advertising and WhatsApp automation for clinics in India. For any privacy question or request, email <Mail /> or WhatsApp {CONTACT.phoneDisplay}.</p>

      <h2>What we collect</h2>
      <ul>
        <li><b>Demo form:</b> your name, clinic name, clinic type, city, WhatsApp number, email, the services you're interested in and any message you write.</li>
        <li><b>When you message us:</b> your WhatsApp number or email, your name as shown in the app, and what you write to us.</li>
        <li><b>Basic technical data:</b> when you visit, our hosting provider automatically records standard information such as your IP address, browser type and the pages requested, to deliver the site and keep it secure.</li>
        <li><b>Your choices on this site:</b> your cookie choice and whether you've seen the demo popup, stored in your own browser. See the <a href="/cookie-policy/">Cookie Policy</a>.</li>
      </ul>
      <p>We don't ask for health or medical information on this website. Please don't send patient details through the demo form.</p>

      <h2>Why we use it</h2>
      <ul>
        <li>To reply to your enquiry and arrange the demo you asked for.</li>
        <li>To prepare for the demo and send you a quote, if you ask for one.</li>
        <li>To keep the website working and secure.</li>
      </ul>
      <p>We use your data only with your consent, which you give by ticking the box on the form or by messaging us. We don't sell your data, and we don't use it for anything unrelated to your enquiry.</p>

      <h2>Who we share it with</h2>
      <p>We share data only with the services we need to run this website and reply to you:</p>
      <ul>
        <li><b>FormSubmit</b> (formsubmit.co), which delivers the demo form to our email inbox.</li>
        <li><b>Google</b>, for our Gmail inbox and for the fonts used on this site, which your browser loads from Google's servers.</li>
        <li><b>Vercel</b>, which hosts this website.</li>
        <li><b>Meta</b> (WhatsApp and Instagram), when you choose to message us there.</li>
      </ul>
      <p>These providers may process data outside India. We may also disclose data if the law requires it.</p>

      <h2>How long we keep it</h2>
      <p>We keep enquiry details for as long as we need them to respond and, if you become a client, for as long as we work together. After that we delete them, unless the law requires us to keep them longer. You can ask us to delete your data at any time.</p>

      <h2>Your rights</h2>
      <p>You can ask us to:</p>
      <ul>
        <li>tell you what personal data we hold about you and how we use it;</li>
        <li>correct or update it;</li>
        <li>delete it;</li>
        <li>stop using it, by withdrawing your consent.</li>
      </ul>
      <p>Email <Mail /> with your request. We reply as soon as we can. If you're not satisfied with our response, you can complain to the Data Protection Board of India.</p>

      <h2>Patient data we handle for clinics</h2>
      <p>When we run WhatsApp automation or a CRM for a clinic, the patient data in those systems belongs to that clinic. We process it only on the clinic's instructions, under our agreement with that clinic. Patients with questions about their data should contact their clinic first.</p>

      <h2>Children</h2>
      <p>This website is meant for clinic owners and staff. We don't knowingly collect data from anyone under 18.</p>

      <h2>Security</h2>
      <p>The website is served over HTTPS, and we limit access to enquiry data to the people who need it. No system is perfectly secure, so please don't send sensitive information through the form.</p>

      <h2>Changes to this policy</h2>
      <p>If we change this policy, we'll update it here and change the date at the top.</p>
    </Doc>
  )
}

type Choice = { analytics: boolean; savedAt?: string }
const read = (): Choice | null => { try { return JSON.parse(localStorage.getItem(COOKIE_KEY) || 'null') } catch { return null } }

function CookieSettings() {
  const [choice, setChoice] = useState<Choice | null>(null)
  const [analytics, setAnalytics] = useState(false)
  const [saved, setSaved] = useState(false)
  useEffect(() => { const c = read(); setChoice(c); setAnalytics(!!c?.analytics) }, [])
  const save = () => {
    const c = { analytics, savedAt: new Date().toISOString() }
    localStorage.setItem(COOKIE_KEY, JSON.stringify(c))
    setChoice(c); setSaved(true)
    dispatchEvent(new Event('arvana:cookies'))
  }
  return (
    <div className="panel cookie-settings" id="settings">
      <h2>Cookie settings</h2>
      <div className="setting">
        <div><b>Essential</b><p>Remembers your cookie choice and whether you've seen the demo popup. The site needs these to work, so they're always on.</p></div>
        <span className="pill">Always on</span>
      </div>
      <div className="setting">
        <div>
          <b><label htmlFor="analytics">Analytics and ad measurement</label></b>
          <p>Not used on this site today. If we add tools that measure visits or ads, they'll stay off unless you turn this on.</p>
        </div>
        <input id="analytics" type="checkbox" role="switch" className="switch" checked={analytics} onChange={e => { setAnalytics(e.target.checked); setSaved(false) }} />
      </div>
      <div className="form-actions">
        <button className="btn btn-primary" onClick={save}>Save my choice</button>
        <p className="muted" role="status">{saved ? 'Saved.' : choice?.savedAt ? `Last saved ${new Date(choice.savedAt).toLocaleDateString('en-IN')}.` : 'No choice saved yet.'}</p>
      </div>
    </div>
  )
}

export function CookiePolicy() {
  return (
    <Doc title="Cookie Policy" intro="Cookies and similar browser storage are small pieces of data a website saves on your device. This page explains what this site stores, and lets you change your choice at any time.">
      <CookieSettings />
      <h2>What we store today</h2>
      <ul>
        <li><b>Your cookie choice</b> (in your browser's local storage), so we don't ask you again on every page.</li>
        <li><b>Whether you've seen the demo popup or sent the form</b> (in session storage, cleared when you close the tab), so the popup doesn't keep appearing.</li>
      </ul>
      <p>We don't use advertising or tracking cookies on this website today.</p>

      <h2>Third-party services</h2>
      <ul>
        <li><b>Google Fonts:</b> your browser downloads our fonts from Google, which receives your IP address as part of that request.</li>
        <li><b>WhatsApp and Instagram:</b> if you tap a WhatsApp or Instagram link, you leave this site, and Meta's own cookie and privacy policies apply.</li>
        <li><b>FormSubmit:</b> when you send the demo form, your details go to FormSubmit to be delivered to our inbox.</li>
      </ul>

      <h2>If we add analytics later</h2>
      <p>If we add tools such as website analytics or an ad pixel, we'll update this page, and they'll only run if you've allowed them in the settings above.</p>

      <h2>Clearing stored data</h2>
      <p>You can clear this site's stored data at any time in your browser settings. The cookie banner will then ask for your choice again.</p>

      <h2>Contact</h2>
      <p>Questions? Email <Mail />. See also our <a href="/privacy-policy/">Privacy Policy</a>.</p>
    </Doc>
  )
}
