import { lazy, Suspense } from 'react'
const FunnelScene = lazy(() => import('../components/FunnelScene'))
import StageSample from '../components/Samples'
import { DemoButton, WhatsAppIcon } from '../App'
import { SERVICES, waLink, type Service } from '../site'

export default function ServicePage({ service: s }: { service: Service }) {
  const next = SERVICES[s.stage + 1]
  const prev = SERVICES[s.stage - 1]
  return (
    <main>
      <section className="hero hero-page">
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <p className="hero-kicker">Stage {s.stage + 1} of {SERVICES.length}: {s.short}</p>
            <h1>{s.title}</h1>
            <p className="hero-lead">{s.intro}</p>
            <div className="form-actions">
              <DemoButton />
              <a className="btn btn-wa" href={waLink(`Hi Arvana, I'd like to know more about ${s.short} for my clinic.`)} target="_blank" rel="noopener"><WhatsAppIcon /> Ask on WhatsApp</a>
            </div>
          </div>
          <div className="hero-visual hero-visual-sm">
            <Suspense fallback={null}><FunnelScene labels={SERVICES.map(x => x.short)} stage={s.stage} /></Suspense>
          </div>
        </div>
      </section>

      <StageSample page={s.page} />

      <div className="wrap service-body">
        <nav className="service-toc" aria-label="On this page">
          <p>On this page</p>
          <a href="#sample">Samples</a>
          {s.sections.map((sec, i) => <a key={sec.heading} href={`#s${i}`}>{sec.heading}</a>)}
          <a href="#summary">What you get</a>
        </nav>
        <div className="service-main">
          {s.sections.map((sec, i) => (
            <section key={sec.heading} id={`s${i}`} className="service-section">
              <h2>{sec.heading}</h2>
              {sec.body && <p>{sec.body}</p>}
              {sec.points && (
                <dl className="points">
                  {sec.points.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}
                </dl>
              )}
            </section>
          ))}
          <section id="summary" className="service-section summary">
            <div>
              <h2>What you get</h2>
              <ul className="ticks">{s.youGet.map(x => <li key={x}>{x}</li>)}</ul>
            </div>
            <div>
              <h2>What we need from you</h2>
              <ul className="ticks ticks-plain">{s.weNeed.map(x => <li key={x}>{x}</li>)}</ul>
            </div>
          </section>
          <nav className="stage-nav" aria-label="Other funnel stages">
            {prev ? <a href={`/services/${prev.page}/`}><small>Previous stage</small>{prev.short}</a> : <span />}
            {next && <a href={`/services/${next.page}/`} className="stage-next"><small>Next stage</small>{next.short}</a>}
          </nav>
        </div>
      </div>
    </main>
  )
}
