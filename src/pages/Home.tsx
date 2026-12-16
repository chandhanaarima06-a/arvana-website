import { Suspense, lazy, useState } from 'react'
const FunnelScene = lazy(() => import('../components/FunnelScene'))
import ChatDemo from '../components/ChatDemo'
import Clip from '../components/Clip'
import { Dashboard } from '../components/Samples'
import DemoForm from '../components/DemoForm'
import { DemoButton, WhatsAppIcon } from '../App'
import { CLINICS, FAQS, SERVICES, STEPS, waLink } from '../site'

function BeforeAfter() {
  const [after, setAfter] = useState(false)
  return (
    <div className="ba">
      <div className="ba-video">
        <Clip name="before-after" ratio="1 / 1" label="First, a worried clinic worker sits behind a laptop that shows SEO not done, enquiries waiting, leads going cold, everything done by hand and no CRM. Then a laptop in a treatment room shows Arvana at work: SEO done, enquiries coming in, leads captured, automation on and the CRM up to date. It ends on the Arvana logo, with two masked clinicians making an OK sign behind it." onTime={t => setAfter(t > 9.8)} />
        <span className={`ba-chip ${after ? 'is-after' : ''}`} aria-hidden="true">{after ? 'With Arvana' : 'Before Arvana'}</span>
      </div>
      <div className="ba-lists">
        <div className={after ? '' : 'is-on'}>
          <h3>Before</h3>
          <ul className="ticks ticks-plain">
            <li>Leads wait until someone is free to reply</li>
            <li>Appointments are kept in a paper book</li>
            <li>No one can see which leads still need a call back</li>
          </ul>
        </div>
        <div className={after ? 'is-on' : ''}>
          <h3>With Arvana</h3>
          <ul className="ticks">
            <li>Every lead on WhatsApp gets a reply in seconds</li>
            <li>Bookings, reminders and doctors share one schedule</li>
            <li>Every lead shows its status: booked, visited or follow-up</li>
          </ul>
        </div>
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
            <h1>Every enquiry answered. Every appointment on track.</h1>
            <p className="hero-lead">
              One team for your clinic's website, SEO and GEO, Instagram and Google ads, WhatsApp AI automation and CRM. Patients get a reply in seconds, and you follow everything on a live dashboard.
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

      <section className="section section-tint">
        <div className="wrap">
          <div className="section-head">
            <h2>Same clinic. No lead forgotten.</h2>
            <p>How a clinic's leads and appointments look before and after Arvana.</p>
          </div>
          <BeforeAfter />
          <p className="muted sample-note">Illustration with stock footage and photos, a computer-made laptop and sample data. The people shown are models, not Arvana clients or patients, and are not endorsing Arvana.</p>
        </div>
      </section>

      <section className="section" id="funnel">
        <div className="wrap">
          <div className="section-head">
            <h2>One funnel, run end to end</h2>
            <p>Ads from one agency, a website from another, and a busy reception desk answering WhatsApp in between: that's where enquiries slip through. Arvana connects all five stages, so an enquiry can become a booking without anyone chasing it.</p>
          </div>
          <ol className="bands">
            {SERVICES.map((s, i) => (
              <li key={s.page} className="band" style={{ ['--i' as string]: i }}>
                <a href={`/services/${s.page}/`}>
                  <span className="band-step">{i + 1}</span>
                  <span className="band-text">
                    <span className="band-title">{s.short}</span>
                    <span className="band-name">{s.outcome}</span>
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
            <p>The agent understands English, Hindi and Tamil, typed or sent as a voice note. It answers exactly what the patient asks, and books when they're ready.</p>
            <ul className="ticks">
              <li>Shares free slots and books appointments</li>
              <li>Reschedules when the patient asks</li>
              <li>Sends your brochure, payment link or maps pin when asked</li>
              <li>Reminds patients before the visit</li>
              <li>Alerts the doctor about new bookings</li>
              <li>Can share your Google review link after the visit, where the rules allow it</li>
              <li>Follows up with patients who agreed to hear from you</li>
            </ul>
            <a className="text-link" href="/services/whatsapp-ai-agent/">How the WhatsApp agent works</a>
          </div>
          <ChatDemo />
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <Dashboard />
          <div>
            <h2>See your progress yourself, any time</h2>
            <p>Every client gets a live dashboard. Log in to see what we've finished, what we're working on and how your numbers are moving.</p>
            <ul className="ticks">
              <li>Website, Google and AI visibility</li>
              <li>Enquiries, reply time, bookings and visits</li>
              <li>A clear task list for every month</li>
            </ul>
            <p>SEO and GEO need time: around 3 months is a fair point to look for progress. Nobody can honestly guarantee a Google ranking, so we show you the real numbers instead.</p>
            <a className="text-link" href="/services/seo-geo-aeo/">How SEO and GEO work</a>
          </div>
        </div>
      </section>

      <section className="section section-tint">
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
                <a className="text-link" href={`/playbooks/${c.page}/`}>Open the {c.name.toLowerCase()} playbook</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>How we start</h2>
          </div>
          <ol className="steps">
            {STEPS.map(([title, body], i) => <li key={title}><span className="step-n">{i + 1}</span><h3>{title}</h3><p>{body}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="section section-tint">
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
