import { DemoButton } from '../App'
import { FAQS } from '../site'

// FAQ structured data helps Google and AI assistants quote these answers.
const schema = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
})

export default function Faq() {
  return (
    <main className="wrap page-narrow">
      <h1 className="page-title">Frequently asked questions</h1>
      <p className="page-intro">Plain answers about what Arvana does for clinics. Can't find yours? Ask us on WhatsApp or in the free demo.</p>
      <div className="faq-list faq-full">
        {FAQS.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}
      </div>
      <div className="panel panel-cta">
        <h2>Still have a question?</h2>
        <p>The quickest way to get an answer is to see it working.</p>
        <DemoButton />
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schema }} />
    </main>
  )
}
