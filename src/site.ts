// All site text and contact details live here, so changes don't need touching layout code.

export const CONTACT = {
  email: 'arvanahq@gmail.com',
  phoneDisplay: '+91 77084 31829',
  phoneIntl: '917708431829',
  instagram: 'https://www.instagram.com/arvanahq/',
  instagramHandle: '@arvanahq',
  site: 'https://www.arvanahq.com',
}

export const waLink = (text = 'Hi Arvana, I run a clinic and would like a free demo.') =>
  `https://wa.me/${CONTACT.phoneIntl}?text=${encodeURIComponent(text)}`

export type Section = { heading: string; body?: string; points?: [string, string][] }

export type Service = {
  page: string
  stage: number
  short: string
  name: string
  title: string
  summary: string
  intro: string
  sections: Section[]
  youGet: string[]
  weNeed: string[]
}

export const SERVICES: Service[] = [
  {
    page: 'website-seo-ai-search',
    stage: 0,
    short: 'Get found',
    name: 'Website, SEO and AI search',
    title: 'A clinic website, SEO, GEO and AEO',
    summary: 'A fast website, local SEO, and optimisation for AI search, with a dashboard that shows your scores.',
    intro:
      'Most patients search before they call. They type "hair transplant near me" into Google, or ask ChatGPT, Gemini or Google\'s AI answers which dental clinic to visit. This stage makes sure your clinic is the one they find, and that the website turns that visit into a WhatsApp enquiry.',
    sections: [
      {
        heading: 'Your clinic website',
        body: 'We design and build a website made for patients on phones. Every page has one job: help a patient understand a treatment and start a conversation with your clinic.',
        points: [
          ['Treatment pages', 'A clear page for each treatment you offer, in plain language patients understand, with the questions they usually ask.'],
          ['Doctor profiles', 'Qualifications and experience, so patients know who will treat them.'],
          ['One-tap WhatsApp', 'Every page has a WhatsApp button that opens a chat with your clinic, where our agent replies straight away.'],
          ['Fast on mobile', 'Built to load quickly on mobile data, because a slow page loses the patient before they read anything.'],
        ],
      },
      {
        heading: 'SEO: showing up on Google',
        body: 'Search engine optimisation (SEO) is the work that helps your clinic appear when people search on Google, especially in your city and nearby areas.',
        points: [
          ['Google Business Profile', 'We set up and tidy your profile so you show on Google Maps with the right timings, photos, services and booking link.'],
          ['Local search terms', 'Pages written around what patients in your area actually search for, like "teeth aligners in your city".'],
          ['Technical health', 'Page speed, mobile layout, titles and structured data that help Google understand your pages.'],
          ['Reviews', 'Steady, genuine Google reviews from real patients, collected by the WhatsApp agent after each visit.'],
        ],
      },
      {
        heading: 'GEO and AEO: showing up in AI answers',
        body: 'More patients now ask AI assistants instead of scrolling through search results. Generative engine optimisation (GEO) and answer engine optimisation (AEO) mean preparing your clinic\'s information so tools like ChatGPT, Gemini, Perplexity and Google\'s AI answers can find it, trust it and mention it.',
        points: [
          ['Clear answers on your site', 'Direct answers to common patient questions, written so an AI tool can quote them accurately.'],
          ['Consistent clinic details', 'The same name, address, phone and treatments everywhere online, so AI tools don\'t get confused.'],
          ['Structured data', 'Behind-the-scenes labels that tell machines what each page is about: your clinic, doctors, treatments and FAQs.'],
          ['Regular AI checks', 'We ask AI assistants the questions your patients ask and track whether your clinic appears.'],
        ],
      },
      {
        heading: 'Dashboards you can read',
        body: 'You get a dashboard that shows how your website and search presence are doing, explained in plain words, not jargon.',
        points: [
          ['Website scores', 'Speed, mobile-friendliness and SEO health scores for your site.'],
          ['Search visibility', 'Which searches you appear for on Google, and how that changes over time.'],
          ['AI search visibility', 'Whether AI assistants mention your clinic for the questions we track.'],
          ['Enquiries from the website', 'How many website visitors started a WhatsApp chat or filled a form.'],
        ],
      },
    ],
    youGet: ['A mobile-first clinic website', 'Google Business Profile set up and maintained', 'SEO, GEO and AEO work on an ongoing basis', 'A dashboard with your scores'],
    weNeed: ['Your treatments, timings and doctor details', 'Access to your Google Business Profile (or we help you create one)', 'Clinic photos, or a time for us to take them'],
  },
  {
    page: 'meta-google-ads',
    stage: 1,
    short: 'Get enquiries',
    name: 'Meta and Google ads',
    title: 'Meta and Google ads, with the videos and images to run them',
    summary: 'Instagram, Facebook and Google ads planned and run for you, with short videos and image ads.',
    intro:
      'Search brings patients who are already looking. Ads reach the ones who are thinking about a treatment but haven\'t searched yet. We plan, create and run the ads, and send every lead straight to WhatsApp so it\'s answered in seconds, not hours.',
    sections: [
      {
        heading: 'Meta ads: Instagram and Facebook',
        body: 'Instagram is where many patients discover hair, skin and dental treatments. We run ads that reach people near your clinic who are likely to be interested.',
        points: [
          ['Click-to-WhatsApp ads', 'The patient taps the ad and a WhatsApp chat with your clinic opens. Our agent replies at once.'],
          ['Local targeting', 'Ads shown to people within reach of your clinic, not across the whole country.'],
          ['Testing and budget control', 'We try different messages and images, keep what brings enquiries, and stop what doesn\'t.'],
        ],
      },
      {
        heading: 'Google ads',
        body: 'Google search ads show your clinic at the top when someone searches for a treatment in your area, right at the moment they are looking.',
        points: [
          ['Search ads', 'Ads for treatment searches in your city, written for the question the patient typed.'],
          ['Call and WhatsApp extensions', 'Patients can call or open WhatsApp straight from the ad.'],
          ['Spend on what works', 'We watch which searches turn into bookings and move budget towards them.'],
        ],
      },
      {
        heading: 'Videos and image ads',
        body: 'Good ads need good creative. We make the content your ads run on.',
        points: [
          ['Short videos and reels', 'Scripts, shot lists and editing for short videos, such as doctor explainers, a clinic walk-through or a treatment explained simply.'],
          ['Static ads', 'Image ads and carousels in your clinic\'s look, sized for Instagram, Facebook and Google.'],
          ['Healthcare-safe messaging', 'Creative that follows the platforms\' advertising policies for health services. No misleading promises.'],
        ],
      },
      {
        heading: 'What happens when a lead comes in',
        body: 'Every lead from an ad lands in WhatsApp and in your CRM, tagged with the ad it came from. The agent replies in seconds and offers free slots. So you see not just clicks, but which ads lead to bookings and visits.',
      },
    ],
    youGet: ['Ad plans for Meta and Google', 'Short videos and image ads', 'Campaigns set up, run and adjusted', 'Reporting from ad click to booking'],
    weNeed: ['Your monthly ad budget (paid to Meta and Google directly)', 'Access to your ad accounts, or we help you create them', 'Time with a doctor for videos, if you want doctor-led content'],
  },
  {
    page: 'whatsapp-ai-agent',
    stage: 2,
    short: 'Book the appointment',
    name: 'WhatsApp AI agent',
    title: 'A WhatsApp AI agent that replies in seconds and books the appointment',
    summary: 'Replies to every enquiry in seconds, shares free slots, books, reschedules and sends what patients ask for.',
    intro:
      'Patients often message more than one clinic, so a fast reply matters. Our WhatsApp agent replies in seconds, day or night, and answers exactly what the patient asked, nothing more. When they are ready, it books the appointment.',
    sections: [
      {
        heading: 'It answers only what is asked',
        body: 'Patients don\'t want long messages. The agent reads the question and answers that one question clearly. If they ask for the location, they get the maps pin. If they ask about payment, they get the payment link. No wall of text.',
      },
      {
        heading: 'What the agent does',
        points: [
          ['Replies in seconds', 'Every enquiry gets a reply straight away, including at night, on Sundays and during busy clinic hours.'],
          ['Shares free slots', 'It checks your clinic\'s free appointment slots and offers the patient real options.'],
          ['Books appointments', 'Once the patient picks a time, it confirms the booking and adds it to your schedule.'],
          ['Reschedules', 'If the patient asks to move their visit, it offers new slots and updates the booking.'],
          ['Sends brochures', 'When a patient asks for treatment details, it sends your brochure or treatment information.'],
          ['Sends payment links', 'When a patient asks how to pay, it sends your payment link.'],
          ['Sends the maps pin', 'When a patient asks where you are, it sends your clinic\'s location pin.'],
          ['Reminds patients', 'It sends a reminder before the appointment, and can send one whenever a patient asks for it.'],
          ['Alerts the doctor', 'Your doctor or front desk gets an alert when a new appointment is booked.'],
        ],
      },
      {
        heading: 'Trained on your clinic',
        body: 'We set up the agent with your treatments, timings, doctors, brochures, payment links and location. You decide what it should answer and when a question should go to your team. You can see every conversation.',
      },
      {
        heading: 'Fewer enquiries lost',
        body: 'Enquiries often go cold when nobody is free to reply. With the agent, every message gets a reply and a next step, and your front desk can focus on the patients in front of them.',
      },
    ],
    youGet: ['A WhatsApp agent set up for your clinic', 'Booking, rescheduling and reminders', 'Brochure, payment link and maps pin replies', 'Doctor and staff alerts'],
    weNeed: ['The WhatsApp number patients should message', 'Your appointment calendar or slot timings', 'Your brochure, payment link and location'],
  },
  {
    page: 'crm-reminders-reviews',
    stage: 3,
    short: 'Make sure they show up',
    name: 'CRM, reminders and reviews',
    title: 'A clinic CRM with reminders, reviews and follow-ups',
    summary: 'Every lead tracked from enquiry to visit, with reminders, doctor alerts, review requests and follow-ups.',
    intro:
      'A booking only counts when the patient walks in. This stage reduces no-shows, brings patients back for their next session and turns happy patients into Google reviews. Your CRM shows the whole journey in one place.',
    sections: [
      {
        heading: 'A CRM built for your clinic',
        body: 'A CRM (customer relationship manager) is one list of every patient enquiry and where it stands. We build it around how a clinic works.',
        points: [
          ['Every lead in one place', 'Leads from Instagram, Google, your website and WhatsApp, each tagged with where it came from.'],
          ['Clear stages', 'New enquiry, replied, booked, visited, follow-up due. You see at a glance who needs what.'],
          ['Patient history', 'Past conversations and visits, so your team has context before they talk to a patient.'],
        ],
      },
      {
        heading: 'Reminders and alerts',
        points: [
          ['Appointment reminders', 'Patients get a WhatsApp reminder before their visit, with an easy way to reschedule instead of skipping.'],
          ['Doctor alerts', 'Doctors and staff get alerts for new bookings and changes, so nobody is surprised.'],
        ],
      },
      {
        heading: 'Google reviews',
        body: 'After a visit, the agent thanks the patient and asks for a Google review with a direct link. More genuine reviews help your clinic rank better on Google Maps and look trustworthy to new patients.',
      },
      {
        heading: 'Follow-ups',
        points: [
          ['Leads who went quiet', 'Patients who asked but didn\'t book get a polite follow-up.'],
          ['Next sessions', 'Reminders for treatments that need more than one visit, such as hair therapy sessions, skin treatment courses or dental check-ups.'],
        ],
      },
      {
        heading: 'Numbers that matter',
        body: 'Your dashboard follows the whole funnel: enquiries, time to first reply, bookings and show-ups. You can see where patients drop off and what to fix first.',
      },
    ],
    youGet: ['A CRM set up for your clinic', 'Automatic reminders and doctor alerts', 'Google review requests after visits', 'Follow-ups and a funnel dashboard'],
    weNeed: ['Your current way of tracking patients, if any', 'Your Google review link', 'Which treatments need follow-up visits'],
  },
]

export const CLINICS = [
  {
    name: 'Hair clinics',
    body: 'Patients research hair treatments for weeks and message several clinics. Fast replies and steady follow-up decide who books.',
    asks: ['"What is the cost of a hair transplant consultation?"', '"Do you have a PRP slot this Saturday?"', '"Can you send your clinic location?"'],
  },
  {
    name: 'Dental clinics',
    body: 'Dental enquiries are often urgent, and check-ups are easy to forget. Quick booking and reminders keep the chairs full.',
    asks: ['"I have tooth pain, can I come today?"', '"How much do aligners cost?"', '"Can I move my cleaning to next week?"'],
  },
  {
    name: 'Skin clinics',
    body: 'Skin treatments usually need several sessions. Reminders and follow-ups bring patients back for the full course.',
    asks: ['"Do you have offers on laser sessions?"', '"Send me your treatment brochure."', '"When is my next session?"'],
  },
]

export const STEPS: [string, string][] = [
  ['Free demo', 'We show you the WhatsApp agent working, and look at how enquiries reach your clinic today.'],
  ['Plan', 'We agree where to start: the website, ads, the WhatsApp agent or the full funnel.'],
  ['Setup', 'We build what\'s needed, connect your WhatsApp and schedule, and train the agent on your clinic\'s details.'],
  ['Run and report', 'We run it with you. Your dashboard shows enquiries, reply time, bookings and show-ups.'],
]

export const FAQS: [string, string][] = [
  ['What does Arvana do?', 'Arvana runs the full patient funnel for clinics. We get your clinic found on Google and AI search, bring in enquiries with Instagram and Google ads, reply to every WhatsApp enquiry in seconds with an AI agent that books appointments, and reduce no-shows with reminders and follow-ups.'],
  ['Which clinics do you work with?', 'Hair, dental and skin clinics in India.'],
  ['Do I need to take every service?', 'Tell us in the demo where you are losing patients today. We\'ll suggest where to start, whether that\'s the website, ads, the WhatsApp agent or the full funnel.'],
  ['What is GEO and AEO?', 'Generative engine optimisation (GEO) and answer engine optimisation (AEO) prepare your clinic\'s information so AI assistants like ChatGPT, Gemini, Perplexity and Google\'s AI answers can find your clinic and mention it when patients ask for recommendations.'],
  ['What can the WhatsApp agent answer?', 'It shares free slots, books and reschedules appointments, sends your brochure, payment link and maps pin when asked, sends reminders and alerts your doctor about new bookings. It answers only what the patient asks.'],
  ['Does the agent replace my receptionist?', 'No. It handles routine questions and bookings so your front desk can focus on patients in the clinic. You decide which questions go to your team.'],
  ['Can I see the conversations?', 'Yes. You can see every conversation the agent has with your patients.'],
  ['Who pays for the ads?', 'Your ad budget is paid to Meta and Google. We plan, create and run the ads for you.'],
  ['How much does it cost?', 'It depends on which services you need. We share a clear quote after the free demo, once we understand your clinic.'],
  ['What happens in the free demo?', 'We show the WhatsApp agent answering and booking an enquiry, look at how patients reach your clinic today and suggest what to fix first. There is no obligation.'],
  ['How do I book a demo?', 'Fill in the demo form on this site, or message us on WhatsApp at +91 77084 31829.'],
  ['How can I contact you?', 'WhatsApp or call +91 77084 31829, email arvanahq@gmail.com, or message @arvanahq on Instagram.'],
]

export const NEEDS = ['Website', 'SEO and AI search', 'Instagram and Google ads', 'WhatsApp AI agent', 'CRM and reminders', 'The full funnel', 'Not sure yet']
export const CLINIC_TYPES = ['Hair clinic', 'Dental clinic', 'Skin clinic', 'More than one', 'Other']
