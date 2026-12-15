import type { ReactNode } from 'react'
import { Check, Circle, Clock, Minus } from 'lucide-react'
import ChatDemo from './ChatDemo'
import Clip from './Clip'

// Everything here is a made-up example. Keep the word "Sample" on every screen, so nobody reads it as a client result.

const WEEKS = [31, 34, 33, 38, 41, 40, 45, 47]
const SCORES: [string, number][] = [['Mobile speed', 88], ['SEO health', 81], ['Clinic details', 94]]
const TASKS = [
  ['done', 'Website health check', 'Month 1'],
  ['done', 'Google Business Profile completed', 'Month 1'],
  ['doing', 'Treatment pages and patient answers', 'Month 2'],
  ['next', 'Compare with the starting point', 'Month 3'],
] as const
const STATUS = { done: [Check, 'Done'], doing: [Clock, 'In progress'], next: [Circle, 'Next'] } as const

export function Dashboard() {
  return (
    <div className="screen dash">
      <div className="screen-bar"><b>Sample Dental: SEO & GEO project</b><span className="pill">Sample data</span></div>
      <div className="dash-body">
        <dl className="dash-scores">
          {SCORES.map(([name, score]) => (
            <div key={name}><dt>{name}</dt><dd>{score}<small>/100</small><span className="meter" aria-hidden="true"><i style={{ width: `${score}%` }} /></span></dd></div>
          ))}
        </dl>
        <div>
          <h3>Google searches the clinic appeared for</h3>
          <div className="dash-chart" role="img" aria-label={`Sample bar chart: ${WEEKS[0]} searches in week 1 and ${WEEKS[7]} in week 8`}>
            {WEEKS.map((n, i) => <span key={i} title={`Week ${i + 1}: ${n} (sample)`}>{(i === 0 || i === 7) && <b>{n}</b>}<i style={{ height: `${n * 1.9}px` }} /></span>)}
          </div>
          <p className="dash-axis"><span>Week 1</span><span>Week 8</span></p>
        </div>
        <div>
          <h3>Project progress</h3>
          <ul className="dash-list">
            {TASKS.map(([state, task, month]) => {
              const [Icon, word] = STATUS[state]
              return <li key={task} className={`is-${state}`}><Icon size={18} aria-hidden="true" /><span>{task}<small>{month}</small></span><b>{word}</b></li>
            })}
          </ul>
        </div>
        <div>
          <h3>Does AI mention the clinic?</h3>
          <ul className="dash-list">
            <li className="is-done"><Check size={18} aria-hidden="true" /><span>"Dentist open on Saturday near me"</span><b>Mentioned</b></li>
            <li className="is-next"><Minus size={18} aria-hidden="true" /><span>"Where can I get aligners?"</span><b>Not yet</b></li>
          </ul>
        </div>
      </div>
    </div>
  )
}

function Website() {
  return (
    <div className="sample-site">
      <div className="screen">
        <div className="screen-bar"><b>On a computer</b><span className="pill">Sample site</span></div>
        <img src="/media/website-sample-desktop.jpg" width="1200" height="750" loading="lazy" alt="Sample dental clinic website with a WhatsApp button and a list of treatments" />
      </div>
      <div className="sample-phone"><Clip name="website-sample" label="Scrolling through the sample clinic website on a phone" /></div>
    </div>
  )
}

function Ads() {
  return (
    <div className="sample-ads">
      <div className="screen ig">
        <div className="screen-bar"><span><b>Sample Dental</b><small>Sponsored</small></span><span className="pill">Sample ad</span></div>
        <div className="ig-art"><strong>Cold water hurts your teeth?</strong><span>A dentist explains three common causes.</span></div>
        <div className="ig-cta"><span>Chat on WhatsApp</span><span aria-hidden="true">›</span></div>
        <p>Open Monday to Saturday, 10 am to 7 pm.</p>
      </div>
      <div className="screen gads">
        <div className="screen-bar"><b>Google search: dentist near me</b><span className="pill">Sample ad</span></div>
        <div className="gads-body">
          <small><b>Sponsored</b> sample-dental.example</small>
          <p className="gads-title">Sample Dental: check-ups and aligners</p>
          <p>See treatments, timings and our dentists' qualifications. Message us on WhatsApp to book.</p>
          <p className="gads-links"><span>Treatments</span><span>Our dentists</span><span>Directions</span></p>
        </div>
      </div>
    </div>
  )
}

type Slot = [patient: string, visit: string, status: string] | null
const SLOTS: [time: string, doctor1: Slot, doctor2: Slot][] = [
  ['10:00', ['Meera S.', 'Cleaning', 'Confirmed'], ['Arjun K.', 'Consultation', 'Reminder sent']],
  ['11:30', null, ['Fathima R.', 'Aligner check', 'Confirmed']],
  ['4:30', ['Ravi P.', 'Check-up', 'Moved from Friday'], null],
]

const SlotCell = ({ slot }: { slot: Slot }) =>
  <td>{slot ? <div className="slot"><b>{slot[0]}</b><span>{slot[1]}</span><small>{slot[2]}</small></div> : <div className="slot slot-free">Free</div>}</td>

function Crm() {
  return (
    <div className="screen crm">
      <div className="screen-bar"><b>Saturday's appointments</b><span className="pill">Sample data</span></div>
      <table>
        <thead><tr><th scope="col">Time</th><th scope="col">Doctor 1</th><th scope="col">Doctor 2</th></tr></thead>
        <tbody>{SLOTS.map(([time, a, b]) => <tr key={time}><th scope="row">{time}</th><SlotCell slot={a} /><SlotCell slot={b} /></tr>)}</tbody>
      </table>
      <div className="crm-follow">
        <h3>Follow-ups due today</h3>
        <ul className="dash-list">
          <li className="is-doing"><Clock size={18} aria-hidden="true" /><span>Nisha V.<small>Asked about aligners, hasn't booked</small></span><b>Instagram ad</b></li>
          <li className="is-doing"><Clock size={18} aria-hidden="true" /><span>Karthik M.<small>Six-month check-up is due</small></span><b>Past patient</b></li>
        </ul>
      </div>
    </div>
  )
}

const SAMPLES: Record<string, { title: string; text: string; clip?: [name: string, label: string]; view: ReactNode }> = {
  'clinic-website': { title: 'See a sample clinic website', text: 'The same site on a computer and on a phone, with WhatsApp always one tap away.', view: <Website /> },
  'seo-geo-aeo': { title: 'See a sample progress dashboard', text: 'This is the kind of screen you log in to. It shows the work, the scores and what comes next.', clip: ['seo-patient-search', 'A woman searching on her phone'], view: <Dashboard /> },
  'meta-google-ads': { title: 'See sample ads', text: 'An Instagram ad that opens WhatsApp, a Google search ad, and a short video being filmed.', clip: ['ads-filming', 'A phone on a tripod filming a short video'], view: <Ads /> },
  'whatsapp-ai-agent': { title: 'Watch the agent reply', text: 'Choose a language, or see how it handles a voice note.', clip: ['whatsapp-patient', 'A woman smiling while she types on her phone'], view: <ChatDemo /> },
  'crm-reminders-reviews': { title: 'See a sample appointment schedule', text: 'Each doctor\'s day, with confirmations, moved appointments and follow-ups in one screen.', clip: ['crm-reception', 'Two people at a clinic reception desk'], view: <Crm /> },
}

export default function StageSample({ page }: { page: string }) {
  const { title, text, clip, view } = SAMPLES[page]
  return (
    <section className="section section-tint sample" id="sample">
      <div className="wrap">
        <div className="section-head"><h2>{title}</h2><p>{text}</p></div>
        <div className={clip ? 'sample-grid' : undefined}>
          {view}
          {clip && <Clip name={clip[0]} label={clip[1]} />}
        </div>
        <p className="muted sample-note">Made-up clinic and sample data, not client results. People in the videos and photos are stock footage models, not Arvana clients or patients.</p>
      </div>
    </section>
  )
}
