import { DemoButton, WhatsAppIcon } from '../App'
import { FOUNDERS, SERVICES, waLink } from '../site'

export default function About() {
  return (
    <main>
      <section className="hero hero-page">
        <div className="wrap playbook-hero">
          <h1>About Arvana</h1>
          <p className="hero-lead">We are one team for a clinic's website, SEO and GEO, ads, WhatsApp AI automation and CRM. We work with hair, dental and skin clinics in India.</p>
          <div className="form-actions">
            <DemoButton />
            <a className="btn btn-wa" href={waLink('Hi Arvana, I would like to know more about you.')} target="_blank" rel="noopener"><WhatsAppIcon /> Ask on WhatsApp</a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head"><h2>Our founders</h2></div>
          <div className="split">
            {FOUNDERS.map(name => <article key={name} className="clinic"><h3>{name}</h3><p>Founder, Arvana</p></article>)}
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="wrap split split-top">
          <div>
            <h2>What we do</h2>
            <p>When ads, the website and WhatsApp replies are handled separately, enquiries slip through. We connect all five parts, so an enquiry can become a booking.</p>
            <ul className="ticks">{SERVICES.map(s => <li key={s.page}><a href={`/services/${s.page}/`}>{s.short}</a><br />{s.outcome}</li>)}</ul>
          </div>
          <div>
            <h2>How we work</h2>
            <p>Clear terms and real numbers, so you can judge the work yourself.</p>
            <ul className="ticks">
              <li>You get a written quote before you pay</li>
              <li>You approve every ad before it runs</li>
              <li>You follow the work and your numbers on a live dashboard</li>
              <li>The WhatsApp agent doesn't give medical advice. Medical questions go to your team</li>
              <li>We don't guarantee Google rankings or patient numbers, because nobody honestly can</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  )
}
