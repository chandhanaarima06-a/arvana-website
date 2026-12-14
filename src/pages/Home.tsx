import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { CalendarCheck, CreditCard, MapPin } from 'lucide-react'
const FunnelScene = lazy(() => import('../components/FunnelScene'))
const StoryScene = lazy(() => import('../components/StoryScene'))
import DemoForm from '../components/DemoForm'
import { DemoButton, WhatsAppIcon } from '../App'
import { CLINICS, FAQS, SERVICES, STEPS, waLink } from '../site'

type Msg = { from: 'patient' | 'agent'; text: string; card?: 'map' | 'pay' | 'booked' }

// A sample conversation for a made-up clinic, labelled as a sample on the page.
const CHAT: Msg[] = [
  { from: 'patient', text: 'Hi, do you have a slot tomorrow for teeth cleaning?' },
  { from: 'agent', text: 'Hi! Yes, tomorrow we have 11:00 am and 4:30 pm free. Which suits you?' },
  { from: 'patient', text: '4:30 please' },
  { from: 'agent', text: 'Done. Your cleaning is booked for tomorrow, 4:30 pm.', card: 'booked' },
  { from: 'patient', text: 'Can you send the location?' },
  { from: 'agent', text: 'Here you go.', card: 'map' },
  { from: 'patient', text: 'How do I pay?' },
  { from: 'agent', text: 'You can pay securely here.', card: 'pay' },
  { from: 'patient', text: 'Can we move it to Saturday instead?' },
  { from: 'agent', text: 'Sure. Saturday has 10:00 am and 2:00 pm free. Which one?' },
]

const CARDS = {
  booked: [CalendarCheck, 'Appointment confirmed', 'Reminder will be sent before your visit'],
  map: [MapPin, 'Clinic location', 'Open in Google Maps'],
  pay: [CreditCard, 'Payment link', 'Tap to pay'],
} as const

function ChatDemo() {
  const box = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(0)
  const [run, setRun] = useState(0)

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return setShown(CHAT.length)
    const el = box.current!
    let timer = 0
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      io.disconnect()
      let i = 0
      const tick = () => { setShown(++i); if (i < CHAT.length) timer = setTimeout(tick, CHAT[i].from === 'agent' ? 1100 : 1500) }
      timer = setTimeout(tick, 400)
    }, { threshold: 0.4 })
    io.observe(el)
    return () => { io.disconnect(); clearTimeout(timer) }
  }, [run])

  useEffect(() => { const log = box.current?.querySelector('.chat-log'); log?.scrollTo({ top: log.scrollHeight, behavior: 'smooth' }) }, [shown])

  const typing = shown < CHAT.length && shown > 0 && CHAT[shown]?.from === 'agent'
  return (
    <div className="phone" ref={box}>
      <div className="phone-top">
        <span className="phone-avatar">S</span>
        <div><strong>Sample Dental Clinic</strong><small>{typing ? 'typing…' : 'online'}</small></div>
      </div>
      <div className="chat-log" aria-live="polite">
        {CHAT.slice(0, shown).map((m, i) => {
          const card = m.card && CARDS[m.card]
          const Icon = card?.[0]
          return (
            <div key={i} className={`bubble bubble-${m.from}`}>
              {m.text}
              {card && Icon && <span className="bubble-card"><Icon size={18} /><span><b>{card[1]}</b><small>{card[2]}</small></span></span>}
            </div>
          )
        })}
        {typing && <div className="bubble bubble-agent bubble-typing" aria-label="Agent is typing"><i /><i /><i /></div>}
      </div>
      <div className="phone-foot">
        <span>Sample conversation, not a real patient</span>
        {shown >= CHAT.length && <button className="replay" onClick={() => { setShown(0); setRun(r => r + 1) }}>Replay</button>}
      </div>
    </div>
  )
}

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <p className="hero-kicker">For hair, dental and skin clinics</p>
            <h1>Every enquiry answered. More patients in the chair.</h1>
            <p className="hero-lead">
              Arvana gets your clinic found on Google and AI search, brings enquiries in with Instagram and Google ads, and answers every one on WhatsApp in seconds. Our AI agent books the appointment and makes sure the patient shows up.
            </p>
            <div className="form-actions">
              <DemoButton />
              <a className="btn btn-wa" href={waLink()} target="_blank" rel="noopener"><WhatsAppIcon /> Chat on WhatsApp</a>
            </div>
          </div>
          <div className="hero-visual">
            <Suspense fallback={null}><FunnelScene labels={SERVICES.map(s => s.short)} /></Suspense>
          </div>
        </div>
        <ol className="wrap hero-path" aria-label="What we track for your clinic">
          <li>Enquiry</li><li>First reply in seconds</li><li>Booking</li><li>Show-up</li>
        </ol>
      </section>

      <section className="section section-story">
        <div className="wrap">
          <div className="section-head">
            <h2>From missed enquiries to a full chair</h2>
            <p>A 30-second animated story of one clinic's evening, before and after Arvana.</p>
          </div>
          <Suspense fallback={<div className="story-stage story-loading" />}><StoryScene /></Suspense>
        </div>
      </section>

      <section className="section" id="funnel">
        <div className="wrap">
          <div className="section-head">
            <h2>One funnel, run end to end</h2>
            <p>Ads from one agency, a website from another, and a busy reception desk answering WhatsApp in between: that's where enquiries slip through. Arvana connects all four stages, so an ad click becomes a confirmed visit without anyone chasing it.</p>
          </div>
          <ol className="bands">
            {SERVICES.map((s, i) => (
              <li key={s.page} className="band" style={{ ['--i' as string]: i }}>
                <a href={`/services/${s.page}/`}>
                  <span className="band-step">{i + 1}</span>
                  <span className="band-text">
                    <span className="band-title">{s.short}</span>
                    <span className="band-name">{s.name}</span>
                    <span className="band-summary">{s.summary}</span>
                  </span>
                  <span className="band-more">Read the full explanation</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-tint">
        <div className="wrap split">
          <div>
            <h2>Your clinic's WhatsApp, answered in seconds</h2>
            <p>The agent answers exactly what the patient asks: one question, one clear reply. When the patient is ready, it books.</p>
            <ul className="ticks">
              <li>Shares free slots and books appointments</li>
              <li>Reschedules when the patient asks</li>
              <li>Sends your brochure, payment link or maps pin when asked</li>
              <li>Reminds patients before the visit</li>
              <li>Alerts the doctor about new bookings</li>
              <li>Asks for a Google review after the visit</li>
              <li>Follows up with patients who went quiet</li>
            </ul>
            <a className="text-link" href="/services/whatsapp-ai-agent/">How the WhatsApp agent works</a>
          </div>
          <ChatDemo />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Built for three kinds of clinics</h2>
            <p>Each clinic gets questions of its own. We set up the agent, the ads and the website around the ones your patients ask.</p>
          </div>
          <div className="clinics">
            {CLINICS.map(c => (
              <article key={c.name} className="clinic">
                <h3>{c.name}</h3>
                <p>{c.body}</p>
                <p className="clinic-asks-label">Patients ask things like</p>
                <ul>{c.asks.map(a => <li key={a}>{a}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="wrap">
          <div className="section-head">
            <h2>How we start</h2>
          </div>
          <ol className="steps">
            {STEPS.map(([title, body], i) => <li key={title}><span className="step-n">{i + 1}</span><h3>{title}</h3><p>{body}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="wrap split split-top">
          <div>
            <h2>Questions clinics ask us</h2>
            <p>Short answers here, and more on the <a href="/faq/">FAQ page</a>.</p>
          </div>
          <div className="faq-list">
            {FAQS.slice(0, 5).map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
          </div>
        </div>
      </section>

      <section className="section section-dark" id="demo">
        <div className="wrap split split-top">
          <div>
            <h2>Book a free demo</h2>
            <p>Tell us about your clinic. We'll message you on WhatsApp to fix a time.</p>
            <p className="demo-sees">In the demo, you'll see:</p>
            <ul className="ticks">
              <li>The WhatsApp agent replying to and booking an enquiry</li>
              <li>How leads from ads land in your CRM</li>
              <li>Where your clinic is losing enquiries today, and what to fix first</li>
            </ul>
          </div>
          <div className="panel"><DemoForm /></div>
        </div>
      </section>
    </main>
  )
}
