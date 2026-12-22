// All site text and contact details live here, so changes don't need touching layout code.

export const CONTACT = {
  email: 'arvanahq@gmail.com',
  phoneDisplay: '+91 77084 31829',
  phoneIntl: '917708431829',
  instagram: 'https://www.instagram.com/arvanahq/',
  instagramHandle: '@arvanahq',
  site: 'https://www.arvanahq.com',
}

export const FOUNDERS = ['Venu Aravind', 'Chandhana Pushpa']

export const waLink = (text = 'Hi Arvana, I run a clinic and would like a free demo.') =>
  `https://wa.me/${CONTACT.phoneIntl}?text=${encodeURIComponent(text)}`

/** `feature` is a short name. Sections that have one are listed under Features in the footer. */
export type Section = { heading: string; feature?: string; body?: string; points?: [string, string][] }

export type Service = {
  page: string
  stage: number
  short: string
  outcome: string
  title: string
  summary: string
  intro: string
  sections: Section[]
  youGet: string[]
  weNeed: string[]
}

export const SERVICES: Service[] = [
  {
    page: 'clinic-website',
    stage: 0,
    short: 'Website',
    outcome: 'A fast website patients can book from',
    title: 'A clinic website built to start conversations',
    summary: 'A fast, mobile-first website with treatment pages, doctor profiles and one-tap WhatsApp booking.',
    intro:
      'Your website is where patients decide whether to contact you. We design and build one that loads quickly on a phone, explains your treatments clearly and opens a WhatsApp chat with your clinic in one tap.',
    sections: [
      {
        heading: 'What we build',
        feature: 'Treatment and doctor pages',
        body: 'Every page has one job: help a patient understand a treatment and start a conversation with your clinic.',
        points: [
          ['Treatment pages', 'A clear page for each treatment you offer, in plain language, with the questions patients usually ask.'],
          ['Doctor profiles', 'Names, qualifications and registration details, so patients know who will treat them.'],
          ['One-tap WhatsApp', 'A WhatsApp button on every page opens a chat with your clinic, where the AI agent replies in seconds.'],
          ['Location and timings', 'Your address, map, phone number and opening hours, easy to find on every page.'],
        ],
      },
      {
        heading: 'Good on every phone',
        points: [
          ['Fast to load', 'Light pages and compressed images, so patients on mobile data aren\'t kept waiting.'],
          ['Easy to use', 'Readable text, large buttons and short forms that work with one thumb.'],
          ['Ready for Google', 'Titles, page structure and clinic details are set up from the first day, so SEO work has a solid base.'],
          ['Privacy built in', 'A privacy policy page and clear consent on every form that collects patient details.'],
        ],
      },
      {
        heading: 'Connected to everything else',
        body: 'Enquiries from your website go to WhatsApp and into your CRM, tagged as website enquiries. Visits and enquiries also appear on your live dashboard.',
      },
    ],
    youGet: ['A mobile-first clinic website', 'Treatment pages and doctor profiles', 'WhatsApp and enquiry forms connected to your CRM', 'Website activity on your live dashboard'],
    weNeed: ['Your treatments, timings and doctor details', 'Your logo and clinic photos', 'Your domain name, if you have one'],
  },
  {
    page: 'seo-geo-aeo',
    stage: 1,
    short: 'SEO & GEO',
    outcome: 'Be easier to find on Google and in AI answers',
    title: 'SEO, GEO and AEO, with a live progress dashboard',
    summary: 'Google SEO and AI search optimisation, with progress to look for over about 3 months and a live dashboard to follow it.',
    intro:
      'Patients search on Google, and now they also ask ChatGPT, Gemini and other AI assistants. We improve how clearly your clinic appears in both, and you follow the work yourself on a live dashboard.',
    sections: [
      {
        heading: 'SEO: showing up on Google',
        feature: 'Google visibility',
        body: 'Search engine optimisation (SEO) is the work that helps your clinic appear when people search on Google, especially in your city and nearby areas.',
        points: [
          ['Google Business Profile', 'We set up and tidy your profile with the right timings, photos, services and contact details, so patients can find you on Google Maps.'],
          ['Local search terms', 'Pages written around what patients in your area search for, like "teeth aligners in Chennai".'],
          ['Technical health', 'Page speed, mobile layout, titles and structured data that help Google understand your pages.'],
          ['Helpful articles', 'Factual answers to common patient questions, checked by your doctor before they go live.'],
        ],
      },
      {
        heading: 'GEO and AEO: showing up in AI answers',
        feature: 'AI search visibility',
        body: 'Generative engine optimisation (GEO) and answer engine optimisation (AEO) prepare your clinic\'s information so AI assistants can find it, understand it and mention it accurately.',
        points: [
          ['Clear answers on your site', 'Direct answers to patient questions, written so an AI tool can quote them correctly.'],
          ['Consistent clinic details', 'The same name, address, phone and treatments everywhere online.'],
          ['Structured data', 'Behind-the-scenes labels that tell machines about your clinic, doctors, treatments and FAQs.'],
          ['Regular AI checks', 'We ask AI assistants the questions your patients ask and record whether your clinic appears.'],
        ],
      },
      {
        heading: 'What the first 3 months look like',
        body: 'SEO and GEO take time. We plan the work in 3-month cycles, and around 3 months is a fair point to look for progress. Google and AI companies decide their own results, so nobody can honestly guarantee a ranking or a date.',
        points: [
          ['Month 1: Fix', 'Check the website, correct technical problems and complete your Google Business Profile.'],
          ['Month 2: Build', 'Publish treatment pages, patient answers and structured data.'],
          ['Month 3: Measure', 'Compare your visibility with the starting point and plan the next cycle.'],
        ],
      },
      {
        heading: 'Your live dashboard',
        feature: 'Live progress dashboard',
        body: 'You don\'t have to wait for a report. Log in to see your project and its progress yourself, explained in plain words.',
        points: [
          ['Website scores', 'Speed, mobile-friendliness and SEO health.'],
          ['Google visibility', 'Which searches you appear for, and how that changes over time.'],
          ['AI visibility', 'Whether AI assistants mention your clinic for the questions we track.'],
          ['Project progress', 'What is done, what we are working on and what comes next.'],
        ],
      },
    ],
    youGet: ['SEO, GEO and AEO work in 3-month cycles', 'Google Business Profile set up and maintained', 'A live dashboard for your project', 'A starting-point check to compare against'],
    weNeed: ['Access to your website and Google Business Profile', 'Your treatments and the areas you serve', 'A doctor to check health content before it is published'],
  },
  {
    page: 'meta-google-ads',
    stage: 2,
    short: 'Digital Marketing & Ads',
    outcome: 'Bring in enquiries from Instagram, Facebook and Google',
    title: 'Digital marketing: Instagram, Facebook and Google ads',
    summary: 'Instagram, Facebook and Google ads planned and run for you, with short videos and image ads.',
    intro:
      'Search brings patients who are already looking. Ads reach the ones who are thinking about a treatment but haven\'t searched yet. We plan, create and run the ads, and send every lead straight to WhatsApp so it\'s answered in seconds, not hours.',
    sections: [
      {
        heading: 'Meta ads: Instagram and Facebook',
        feature: 'Instagram and Facebook ads',
        body: 'Instagram is where many patients discover hair, skin and dental treatments. We run ads that reach people near your clinic who are likely to be interested.',
        points: [
          ['Click-to-WhatsApp ads', 'The patient taps the ad and a WhatsApp chat with your clinic opens. Our agent replies at once.'],
          ['Local targeting', 'Ads shown to people within reach of your clinic, not across the whole country.'],
          ['Testing and budget control', 'We try different messages and images, keep what brings enquiries, and stop what doesn\'t.'],
        ],
      },
      {
        heading: 'Google ads',
        body: 'Google search ads can show your clinic when someone searches for a treatment in your area, right at the moment they are looking.',
        points: [
          ['Search ads', 'Ads for treatment searches in your city, written for the question the patient typed.'],
          ['Call and WhatsApp extensions', 'Patients can call or open WhatsApp straight from the ad.'],
          ['Spend on what works', 'We watch which searches turn into bookings and move budget towards them.'],
        ],
      },
      {
        heading: 'Videos and image ads',
        feature: 'Ad videos and images',
        body: 'Good ads need good creative. We make the content your ads run on.',
        points: [
          ['Short videos and reels', 'Scripts, shot lists and editing for short videos, such as doctor explainers, a clinic walk-through or a treatment explained simply.'],
          ['Static ads', 'Image ads and carousels in your clinic\'s look, sized for Instagram, Facebook and Google.'],
        ],
      },
      {
        heading: 'Healthcare advertising, done carefully',
        body: 'Doctors and clinics in India have to follow advertising rules, including the National Medical Commission\'s October 2026 guidelines. We keep your ads factual and you approve every one before it runs.',
        points: [
          ['What we use', 'Facts such as your services, facilities, timings, location, and doctors\' qualifications and registration details.'],
          ['What we avoid', 'Guaranteed results, "best doctor" claims, patient testimonials, before-and-after treatment photos and pressure discounts.'],
          ['Your final say', 'You know the rules that apply to your registration. Nothing is published without your approval.'],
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
    stage: 3,
    short: 'WhatsApp AI Automation',
    outcome: 'Reply in seconds and book the appointment',
    title: 'WhatsApp AI automation that replies in seconds',
    summary: 'Replies in seconds in English, Hindi and Tamil, understands voice notes, and books or reschedules appointments.',
    intro:
      'Patients often message more than one clinic, so a fast reply matters. Our WhatsApp agent replies in seconds, day or night, and answers exactly what the patient asked, nothing more. When they are ready, it books the appointment.',
    sections: [
      {
        heading: 'It answers only what is asked',
        body: 'Patients don\'t want long messages. The agent reads the question and answers that one question clearly. If they ask for the location, they get the maps pin. If they ask about payment, they get the payment link. No wall of text.',
      },
      {
        heading: 'English, Hindi, Tamil and voice notes',
        feature: 'Hindi, Tamil and voice notes',
        body: 'Patients write the way they speak. The agent understands all three languages, and patients who prefer talking can send a voice note.',
        points: [
          ['English', '"Do you have a slot tomorrow?"'],
          ['हिंदी (Hindi)', '"कल का समय मिलेगा?"'],
          ['தமிழ் (Tamil)', '"நாளைக்கு நேரம் கிடைக்குமா?"'],
          ['Voice notes', 'The agent listens to the voice note, understands the question and replies.'],
        ],
      },
      {
        heading: 'What the agent does',
        feature: 'Booking and rescheduling',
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
        body: 'We set up the agent with your treatments, timings, doctors, brochures, payment links and location. You decide what it should answer and when a question should go to your team.',
      },
      {
        heading: 'Safe for patients',
        points: [
          ['No medical advice', 'The agent handles bookings and clinic information. It does not diagnose, prescribe or judge symptoms. Those questions go to your team.'],
          ['A person is available', 'Patients can ask for a member of your staff at any point.'],
          ['Permission first', 'WhatsApp requires patients to agree before a business sends them reminders or follow-ups, and they can opt out at any time.'],
        ],
      },
      {
        heading: 'Fewer enquiries lost',
        body: 'Enquiries often go cold when nobody is free to reply. With the agent, every message gets a reply and a next step, and your front desk can focus on the patients in front of them.',
      },
    ],
    youGet: ['A WhatsApp agent set up for your clinic', 'English, Hindi, Tamil and voice notes', 'Booking, rescheduling and reminders', 'Brochure, payment link and maps pin replies', 'Doctor and staff alerts'],
    weNeed: ['The WhatsApp number patients should message', 'Your appointment calendar or slot timings', 'Your brochure, payment link and location'],
  },
  {
    page: 'crm-reminders-reviews',
    stage: 4,
    short: 'CRM & Follow-ups',
    outcome: 'Every patient, appointment and follow-up in one place',
    title: 'A clinic CRM with appointments and follow-ups',
    summary: 'One place for every enquiry and appointment schedule, with reminders, doctor alerts and follow-ups.',
    intro:
      'A booking only counts when the patient walks in. Your CRM holds the appointment schedule, reminds patients before they visit and shows who needs a follow-up, all in one place.',
    sections: [
      {
        heading: 'A CRM built for your clinic',
        feature: 'Appointment schedule',
        body: 'A CRM (customer relationship manager) is one list of every patient enquiry and where it stands. We build it around how a clinic works.',
        points: [
          ['Every lead in one place', 'Leads from Instagram, Google, your website and WhatsApp, each tagged with where it came from.'],
          ['Appointment schedule', 'Your day and week by doctor and time, including new, moved and cancelled appointments.'],
          ['Clear stages', 'New enquiry, replied, booked, visited, follow-up due. You see at a glance who needs what.'],
          ['Patient history', 'Past conversations and visits, so your team has context before they talk to a patient.'],
        ],
      },
      {
        heading: 'Reminders and alerts',
        feature: 'Reminders and alerts',
        points: [
          ['Appointment reminders', 'Patients get a WhatsApp reminder before their visit, with an easy way to reschedule instead of skipping.'],
          ['Doctor alerts', 'Doctors and staff get alerts for new bookings and changes, so nobody is surprised.'],
        ],
      },
      {
        heading: 'Google reviews',
        body: 'After a visit, the agent can thank the patient and share your Google review link. Every patient gets the same link: no rewards, no filtering and no suggested wording. Rules on doctors asking for reviews are strict, so this stays off until you confirm it is allowed for your clinic.',
      },
      {
        heading: 'Follow-ups',
        feature: 'Patient follow-ups',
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
    youGet: ['A CRM set up for your clinic', 'An appointment schedule for your doctors', 'Automatic reminders and doctor alerts', 'Follow-ups and a live dashboard'],
    weNeed: ['Your current way of tracking patients, if any', 'Your doctors\' schedules', 'Which treatments need follow-up visits'],
  },
]

export const CLINICS = [
  {
    page: 'hair-clinics',
    name: 'Hair clinics',
    title: 'Stay in touch while patients decide',
    body: 'Patients research hair treatments for weeks and message several clinics. Fast replies and polite follow-up keep you in the conversation.',
    asks: ['"What is the cost of a hair transplant consultation?"', '"Do you have a PRP slot this Saturday?"', '"Can you send your clinic location?"'],
    ready: ['Consultation fee and what it includes', 'Treatments you offer, explained by your doctor', 'Doctor names, qualifications and registration details', 'Free consultation slots for each doctor'],
    plan: [
      'A page for each treatment that explains who it may suit, what the visit involves and the limits, checked by your doctor.',
      'Clear answers to the questions people research for weeks, such as how a consultation works and how many visits to expect.',
      'Short doctor explainers that inform, without before-and-after photos, testimonials or promised results.',
      'Instant replies about consultation fees, slots and location, with anything medical passed to your team.',
      'A polite follow-up for people who asked but didn\'t book and agreed to hear from you, and reminders between sessions.',
    ],
  },
  {
    page: 'dental-clinics',
    name: 'Dental clinics',
    title: 'Answer urgent enquiries and keep check-ups on track',
    body: 'Dental enquiries are often urgent, and check-ups are easy to forget. Quick booking and timely reminders help with both.',
    asks: ['"I have tooth pain, can I come today?"', '"How much do aligners cost?"', '"Can I move my cleaning to next week?"'],
    ready: ['Same-day slots you can offer', 'Consultation fee and the treatments you offer', 'Who takes over when a patient describes pain or an emergency', 'Timings, location pin and parking details'],
    plan: [
      'Timings, location and a WhatsApp button at the top, because someone with tooth pain won\'t scroll.',
      'A complete Google Business Profile and pages for the treatments people search for near you.',
      'Search ads for people looking for a dentist nearby, and simple videos about check-ups and cleaning.',
      'Same-day slots offered in seconds. Messages about pain, swelling or an emergency go straight to your team.',
      'Check-up reminders, easy rescheduling and one schedule for all your dentists.',
    ],
  },
  {
    page: 'skin-clinics',
    name: 'Skin clinics',
    title: 'Keep every session of the course on schedule',
    body: 'Skin treatments usually need several sessions. Reminders help patients keep track of the course their doctor planned.',
    asks: ['"Do you do laser hair removal?"', '"Send me your treatment brochure."', '"When is my next session?"'],
    ready: ['Treatment list and brochure', 'Consultation fee', 'Doctor names, qualifications and registration details', 'Usual gap between sessions, set by your doctor'],
    plan: [
      'Treatment pages that explain sessions, aftercare and possible side effects in plain words, checked by your doctor.',
      'Helpful answers to common skin questions, written so Google and AI assistants can read them correctly.',
      'Factual Instagram posts and ads about your services, with no beauty promises, filters or pressure offers.',
      'Brochures, slots and session dates sent on request. Photos and symptoms go to your team, not the AI.',
      'The next session booked before the patient forgets, with a reminder and an easy way to reschedule.',
    ],
  },
]

export const STEPS: [string, string][] = [
  ['Free demo', 'We show you the WhatsApp agent working, and look at how enquiries reach your clinic today.'],
  ['Plan', 'We agree where to start: the website, ads, the WhatsApp agent or the full funnel.'],
  ['Setup', 'We build what\'s needed, connect your WhatsApp and schedule, and train the agent on your clinic\'s details.'],
  ['Run and report', 'We run it with you. Your dashboard shows enquiries, reply time, bookings and show-ups.'],
]

export const FAQS: [string, string][] = [
  ['What does Arvana do?', 'Five things, connected: a clinic website, SEO and GEO, digital marketing and ads, WhatsApp AI automation, and a CRM with appointment schedules and follow-ups. You can follow progress on a live dashboard.'],
  ['Which clinics do you work with?', 'Hair, dental and skin clinics in India.'],
  ['Which languages does the WhatsApp agent understand?', 'English, Hindi and Tamil. It also understands voice notes.'],
  ['How long does SEO and GEO take?', 'Around 3 months is a fair point to look for progress. Google and AI companies decide their own results, so we don\'t guarantee rankings. Your live dashboard shows the work and the changes as they happen.'],
  ['How much does it cost?', 'It depends on which services you need. You get a written quote after the free demo. See our Pricing Policy for how quotes, offers and ad budgets work.'],
  ['What if I cancel or need a refund?', 'Your written quote states the notice, cancellation and refund terms before you pay. The Refund Policy on our Pricing Policy page explains how to ask.'],
  ['What is GEO and AEO?', 'Generative engine optimisation (GEO) and answer engine optimisation (AEO) prepare your clinic\'s information so AI assistants like ChatGPT, Gemini and Perplexity can find it and describe it accurately.'],
  ['What can I see on the live dashboard?', 'Your project progress, website and search scores, AI visibility checks, enquiries, time to first reply, bookings and visits, depending on the services you take.'],
  ['Do I need to take every service?', 'No. Tell us in the demo where you are losing enquiries today and we\'ll suggest where to start.'],
  ['What can the WhatsApp agent do?', 'It shares free slots, books and reschedules appointments, sends your brochure, payment link and maps pin when asked, sends reminders and alerts your doctor about new bookings.'],
  ['Does the agent give medical advice?', 'No. It handles bookings and clinic information. Medical questions go to your team.'],
  ['Does the agent replace my receptionist?', 'No. It handles routine questions and bookings so your front desk can focus on patients in the clinic. You decide which questions go to your team.'],
  ['Do you guarantee more patients?', 'No. Results depend on your location, treatments, budget and competition. We show you the real numbers on your dashboard so you can judge the work yourself.'],
  ['Are clinic ads allowed in India?', 'There are rules. The National Medical Commission\'s October 2026 guidelines restrict testimonials, before-and-after photos, guarantees and some offers for doctors. We keep ads factual, and you approve each one before it runs.'],
  ['Who pays for the ads?', 'Your ad budget is separate from our fee and goes to Meta and Google. We plan, create and run the ads for you.'],
  ['What happens in the free demo?', 'We show the WhatsApp agent answering and booking an enquiry, look at how patients reach your clinic today and suggest what to fix first.'],
  ['How can I contact you?', 'WhatsApp or call +91 77084 31829, email arvanahq@gmail.com, or message @arvanahq on Instagram. You can also fill in the demo form on this site.'],
]

export const NEEDS = ['Website', 'SEO & GEO', 'Digital marketing & ads', 'WhatsApp AI automation', 'CRM & follow-ups', 'Everything', 'Not sure yet']
export const CLINIC_TYPES = ['Hair clinic', 'Dental clinic', 'Skin clinic', 'More than one', 'Other']
