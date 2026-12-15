import { DemoButton, WhatsAppIcon } from '../App'
import { CLINICS, SERVICES, waLink } from '../site'

export default function Playbook({ clinic: c }: { clinic: (typeof CLINICS)[number] }) {
  return (
    <main>
      <section className="hero hero-page">
        <div className="wrap playbook-hero">
          <p className="hero-kicker">Playbook for {c.name.toLowerCase()}</p>
          <h1>{c.title}</h1>
          <p className="hero-lead">{c.body}</p>
          <div className="form-actions">
            <DemoButton />
            <a className="btn btn-wa" href={waLink(`Hi Arvana, I run a ${c.name.toLowerCase().replace(/s$/, '')} and would like to know more.`)} target="_blank" rel="noopener"><WhatsAppIcon /> Ask on WhatsApp</a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split split-top">
          <div className="clinic">
            <h2>What patients ask first</h2>
            <p>These are the kinds of messages we prepare the WhatsApp agent for.</p>
            <ul>{c.asks.map(a => <li key={a}>{a}</li>)}</ul>
          </div>
          <div>
            <h2>What to keep ready</h2>
            <p>With these in place, setup goes faster and patients get correct answers.</p>
            <ul className="ticks">{c.ready.map(x => <li key={x}>{x}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="wrap">
          <div className="section-head"><h2>The plan, from search to follow-up</h2></div>
          <ol className="plan">
            {SERVICES.map((s, i) => (
              <li key={s.page}>
                <span className="step-n">{i + 1}</span>
                <div><h3>{s.short}</h3><p>{c.plan[i]}</p><a className="text-link" href={`/services/${s.page}/`}>More about {s.short}</a></div>
              </li>
            ))}
          </ol>
          <p className="muted">This is general information about running clinic enquiries, not medical or legal advice. Results differ from clinic to clinic.</p>
        </div>
      </section>
    </main>
  )
}
