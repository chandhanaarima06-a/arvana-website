import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { Menu, X } from 'lucide-react'
import DemoForm from './components/DemoForm'
import { CLINICS, CONTACT, SERVICES, waLink } from './site'
import Home from './pages/Home'
import ServicePage from './pages/Service'
import Playbook from './pages/Playbook'
import Faq from './pages/Faq'
import About from './pages/About'
import { CookiePolicy, PricingPolicy, PrivacyPolicy, Terms } from './pages/Legal'

export const COOKIE_KEY = 'arvana-cookies'
const DEMO_EVENT = 'arvana:demo'
export const openDemo = () => dispatchEvent(new Event(DEMO_EVENT))

/** A link to the demo page that opens the demo popup instead, unless the visitor opens it in a new tab. */
export function DemoButton({ children = 'Book a free demo', className = 'btn btn-primary' }: { children?: ReactNode; className?: string }) {
  const click = (e: MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return
    e.preventDefault()
    openDemo()
  }
  return <a href="/book-demo/" className={className} onClick={click}>{children}</a>
}

export const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.7 11.7 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" /></svg>
)
export const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
)

const Logo = () => <a href="/" className="logo" aria-label="Arvana home">arvana<span className="logo-dot" /></a>

const NAV = [
  ...SERVICES.map(s => ({ href: `/services/${s.page}/`, label: s.short })),
  { href: '/faq/', label: 'FAQs' },
]

function Header({ page }: { page: string }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <div className="topbar">
        <p>Free demo for hair, dental and skin clinics: watch our WhatsApp agent reply to and book an enquiry.</p>
        <DemoButton className="topbar-link">Book a free demo</DemoButton>
      </div>
      <header className="header">
        <div className="wrap header-inner">
          <Logo />
          <nav className={`nav ${open ? 'is-open' : ''}`} aria-label="Main">
            {NAV.map(n => <a key={n.href} href={n.href} aria-current={n.href.includes(`/${page}/`) ? 'page' : undefined}>{n.label}</a>)}
            <a href={CONTACT.instagram} target="_blank" rel="noopener" className="nav-insta"><InstagramIcon /> {CONTACT.instagramHandle}</a>
          </nav>
          <div className="header-cta">
            <DemoButton className="btn btn-primary btn-sm">Book a free demo</DemoButton>
            <button className="menu-btn" aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(o => !o)}>
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>
    </>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-cta">
        <h2>Ready to stop losing enquiries?</h2>
        <div className="form-actions">
          <DemoButton />
          <a className="btn btn-wa" href={waLink()} target="_blank" rel="noopener"><WhatsAppIcon /> Chat on WhatsApp</a>
        </div>
      </div>
      <nav className="wrap footer-grid" aria-label="Footer">
        <div>
          <h3>Services</h3>
          {SERVICES.map(s => <a key={s.page} href={`/services/${s.page}/`}>{s.short}</a>)}
        </div>
        <div>
          <h3>Features</h3>
          {SERVICES.flatMap(s => s.sections.map((x, i) => x.feature && <a key={x.feature} href={`/services/${s.page}/#s${i}`}>{x.feature}</a>))}
        </div>
        <div>
          <h3>Playbooks</h3>
          {CLINICS.map(c => <a key={c.page} href={`/playbooks/${c.page}/`}>{c.name}</a>)}
        </div>
        <div>
          <h3>Resources</h3>
          <a href="/faq/">FAQs</a>
          <a href="/services/clinic-website/#sample">Sample website</a>
          <a href="/services/seo-geo-aeo/#sample">Sample dashboard</a>
          <a href="/services/whatsapp-ai-agent/#sample">Sample WhatsApp chat</a>
          <a href="/book-demo/">Book a free demo</a>
        </div>
        <div>
          <h3>Company</h3>
          <a href="/about/">About us</a>
          <a href="/pricing-policy/">Pricing Policy</a>
          <a href="/pricing-policy/#refunds">Refund Policy</a>
          <a href="/terms/">Terms of Use</a>
          <a href="/privacy-policy/">Privacy Policy</a>
          <a href="/cookie-policy/">Cookie Policy</a>
          <a href="/cookie-policy/#settings">Cookie settings</a>
        </div>
      </nav>
      <div className="wrap footer-contact">
        <Logo />
        <a href={waLink()} target="_blank" rel="noopener">WhatsApp {CONTACT.phoneDisplay}</a>
        <a href={`tel:+${CONTACT.phoneIntl}`}>Call us</a>
        <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        <a href={CONTACT.instagram} target="_blank" rel="noopener">Instagram {CONTACT.instagramHandle}</a>
      </div>
      <p className="wrap footer-base" suppressHydrationWarning>© {new Date().getFullYear()} Arvana. All rights reserved.</p>
    </footer>
  )
}

function DemoModal({ page }: { page: string }) {
  const ref = useRef<HTMLDialogElement>(null)
  const [key, setKey] = useState(0)

  useEffect(() => {
    const open = () => { setKey(k => k + 1); ref.current?.showModal(); sessionStorage.setItem('arvana-popup-seen', '1') }
    addEventListener(DEMO_EVENT, open)
    // Offer the demo once per visit, only after three minutes on the page. Not on legal pages or the demo page itself.
    const quiet = ['privacy-policy', 'cookie-policy', 'pricing-policy', 'terms', 'book-demo'].includes(page)
    const timer = quiet || sessionStorage.getItem('arvana-popup-seen') || sessionStorage.getItem('arvana-demo-sent')
      ? 0
      : setTimeout(() => { if (!document.querySelector('dialog[open]')) open() }, 3 * 60 * 1000)
    return () => { removeEventListener(DEMO_EVENT, open); clearTimeout(timer) }
  }, [page])

  const close = () => ref.current?.close()
  return (
    <dialog ref={ref} className="modal" aria-labelledby="demo-title" onClick={e => { if (e.target === ref.current) close() }}>
      <div className="modal-body">
        <button className="modal-close" onClick={close} aria-label="Close"><X size={22} /></button>
        <h2 id="demo-title">Book a free demo</h2>
        <p className="modal-lead">Two short steps. We'll message you on WhatsApp to fix a time that suits your clinic.</p>
        <DemoForm key={key} onDone={close} />
      </div>
    </dialog>
  )
}

function CookieBanner() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    setShow(!localStorage.getItem(COOKIE_KEY))
    const hide = () => setShow(false)
    addEventListener('arvana:cookies', hide)
    return () => removeEventListener('arvana:cookies', hide)
  }, [])
  if (!show) return null
  const choose = (analytics: boolean) => {
    localStorage.setItem(COOKIE_KEY, JSON.stringify({ analytics, savedAt: new Date().toISOString() }))
    setShow(false)
  }
  return (
    <div className="cookie-banner" role="region" aria-label="Cookie choices">
      <p>We only store what the site needs to work, like this choice. We don't use tracking or ad cookies today. <a href="/cookie-policy/">Read the Cookie Policy</a></p>
      <div className="cookie-actions">
        <a href="/cookie-policy/#settings" className="btn btn-ghost btn-sm">Cookie settings</a>
        <button className="btn btn-ghost btn-sm" onClick={() => choose(false)}>Essential only</button>
        <button className="btn btn-primary btn-sm" onClick={() => choose(true)}>Accept all</button>
      </div>
    </div>
  )
}

function BookDemo() {
  return (
    <main className="wrap page-narrow">
      <h1 className="page-title">Book a free demo</h1>
      <p className="page-intro">Tell us about your clinic in two short steps. We'll message you on WhatsApp to fix a time, then show you the WhatsApp agent answering and booking an enquiry, and where your clinic is losing patients today.</p>
      <div className="panel"><DemoForm /></div>
      <p className="muted">Prefer to talk now? <a href={waLink()} target="_blank" rel="noopener">Message us on WhatsApp</a> or call <a href={`tel:+${CONTACT.phoneIntl}`}>{CONTACT.phoneDisplay}</a>.</p>
    </main>
  )
}

export default function App({ page }: { page: string }) {
  const service = SERVICES.find(s => s.page === page)
  const clinic = CLINICS.find(c => c.page === page)
  // The font moves the text a little after the browser has jumped to #section, so jump again once it is ready.
  useEffect(() => { if (location.hash) document.fonts.ready.then(() => document.getElementById(location.hash.slice(1))?.scrollIntoView()) }, [])
  const body =
    page === 'home' ? <Home /> :
    service ? <ServicePage service={service} /> :
    clinic ? <Playbook clinic={clinic} /> :
    page === 'faq' ? <Faq /> :
    page === 'about' ? <About /> :
    page === 'privacy-policy' ? <PrivacyPolicy /> :
    page === 'cookie-policy' ? <CookiePolicy /> :
    page === 'pricing-policy' ? <PricingPolicy /> :
    page === 'terms' ? <Terms /> :
    <BookDemo />
  return (
    <>
      <a className="skip" href="#content">Skip to content</a>
      <Header page={page} />
      <div id="content">{body}</div>
      <Footer />
      <a className="wa-float" href={waLink()} target="_blank" rel="noopener" aria-label="Chat with Arvana on WhatsApp"><WhatsAppIcon /></a>
      <div className="mobile-bar">
        <a className="btn btn-wa" href={waLink()} target="_blank" rel="noopener"><WhatsAppIcon /> WhatsApp</a>
        <DemoButton>Book free demo</DemoButton>
      </div>
      <DemoModal page={page} />
      <CookieBanner />
    </>
  )
}
