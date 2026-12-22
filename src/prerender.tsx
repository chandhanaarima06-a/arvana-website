// Used only by scripts/prerender.mjs while building. Never sent to visitors.
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'
import { CLINICS, CONTACT, FAQS, FOUNDERS, SERVICES } from './site'

type Head = { url: string; title: string; description: string }

export const render = (page: string) => renderToString(<StrictMode><App page={page} /></StrictMode>)

/** Structured data for every page except home, whose business details are in index.html. */
export function schema(page: string, { url, title, description }: Head) {
  if (page === 'home') return null
  const name = title.replace(' | Arvana', '')
  const arvana = { '@type': 'Organization', '@id': `${CONTACT.site}/#arvana`, name: 'Arvana', url: `${CONTACT.site}/` }
  const service = SERVICES.find(s => s.page === page)
  return {
    '@context': 'https://schema.org',
    '@graph': [
      service
        ? { '@type': 'Service', name, serviceType: service.short, description, url, provider: arvana, areaServed: { '@type': 'Country', name: 'India' } }
        : page === 'about' ? { '@type': 'AboutPage', name, description, url, mainEntity: { ...arvana, founder: FOUNDERS.map(name => ({ '@type': 'Person', name })) } }
        : { '@type': 'WebPage', name, description, url, publisher: arvana },
      { '@type': 'BreadcrumbList', itemListElement: [['Arvana', `${CONTACT.site}/`], [name, url]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
    ],
  }
}

/** /llms.txt: a short guide to the site for AI tools, written from the same text as the pages. */
export const llms = () => `# Arvana

> For hair, dental and skin clinics in India. ${FAQS[0][1]}

Contact: WhatsApp or call ${CONTACT.phoneDisplay}, email ${CONTACT.email}, Instagram ${CONTACT.instagramHandle}

## Services

${SERVICES.map(s => `- [${s.short}](${CONTACT.site}/services/${s.page}/): ${s.summary}`).join('\n')}

## Playbooks

${CLINICS.map(c => `- [${c.name}](${CONTACT.site}/playbooks/${c.page}/): ${c.body}`).join('\n')}

## More

- [About Arvana](${CONTACT.site}/about/): founded by ${FOUNDERS.join(' and ')}
- [Frequently asked questions](${CONTACT.site}/faq/)
- [Pricing and refund policy](${CONTACT.site}/pricing-policy/)
- [Book a free demo](${CONTACT.site}/book-demo/)
`
