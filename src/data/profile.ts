// One source of truth for the site and every CV variant.
// Anything marked TODO is waiting on real material (see CONTENT-NEEDED.md).

export type LensId = 'govtech' | 'lead' | 'remote' | 'ai';

export const LENS_IDS: LensId[] = ['govtech', 'lead', 'remote', 'ai'];

export const profile = {
  name: 'Zindazed Kasauli',
  fullName: 'Zindazed Abdshahd Kasauli',
  shortName: 'Zindazed',
  location: 'Kampala, Uganda',
  timezone: 'EAT (UTC+3)',
  email: 'zindazed@gmail.com',
  // tawk.to live chat. From the embed code https://embed.tawk.to/<propertyId>/<widgetId>- both are public.
  tawk: { propertyId: '6b213bc3a176bc43c45d1fb9', widgetId: '1k9st2tci' },
  phone: '+256 704 405463',
  whatsapp: '256704405463',
  site: 'https://www.zindazed.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/zindazed-kasauli-55ab011a9/',
    github: 'https://github.com/zindazed',
    gitlab: 'https://gitlab.com/zindazed',
    chess: 'https://www.chess.com/member/zindazed',
    youtube: 'https://www.youtube.com/@zindazed',
    x: 'https://x.com/Zindazed_',
    nwt: 'https://www.nwt.ug/team/zindazed-kasauli',
  },
  // Web3Forms access key (public by design). Empty = form falls back to email.
  status: 'Software Developer · New Wave Technologies, Kampala',
  stats: [
    { value: 13, suffix: '', label: 'production systems, with the New Wave Technologies team' },
    { value: 12, suffix: '', label: 'government & private institutions served' },
    { value: 3, suffix: '', label: 'countries: Uganda, Zambia, Tanzania' },
    { value: 6, suffix: '', label: 'systems I lead or have led' },
  ],
};

export const lenses: Record<
  LensId,
  {
    label: string;
    title: string;
    headline: string;
    sub: string;
    proof: string[];
    summary: string;
  }
> = {
  govtech: {
    label: 'Public systems',
    title: 'Software Engineer · AI/ML Researcher',
    headline: 'Building the software public institutions run on.',
    sub: 'Health records that sync to DHIS2 from clinics with no signal. Procurement oversight for PPDA. Human-rights case management for UHRC. Thirteen systems across three countries, built as part of the New Wave Technologies team.',
    proof: [
      'Lead developer of the PPDA Contract Management app and the UHRC HURIS app',
      'Offline-first health records system syncing to DHIS2 for UHF Uganda',
      'Performance and security testing of Zambia’s procurement system (ZPPA)',
    ],
    summary:
      'Software engineer building and maintaining the systems public institutions depend on. As part of the New Wave Technologies team, I have contributed to 13 production systems for ministries, regulators and health bodies in Uganda, Zambia and Tanzania over three years, and I lead the development and long-term maintenance of six of them. The work spans the whole stack: Flutter mobile and offline-first desktop apps, Laravel and Next.js platforms, REST APIs and integrations with national systems such as DHIS2.',
  },
  lead: {
    label: 'Leadership',
    title: 'Lead Mobile & Full-Stack Engineer',
    headline: 'Leading the teams that ship the app and the platform behind it.',
    sub: 'Joined the New Wave Technologies team as a junior developer in 2023. Of the thirteen production systems I’ve worked on with that team, I now lead six: the Flutter apps, the Laravel or Next.js platforms behind them, and their evolution after launch.',
    proof: [
      'Team lead, NHOP Sales mobile app (Flutter + Laravel)',
      'Lead developer: PPDA CMS, UHRC HURIS, UHF CBHI',
      'Junior → Developer → Lead in three years',
    ],
    summary:
      'Mobile and full-stack engineer who leads delivery end to end: Figma mockups, system and database design, Flutter apps, Laravel and Next.js platforms, and the maintenance that keeps them alive after launch. I joined the New Wave Technologies team as a junior developer in 2023 and now lead six of the 13 production systems I have contributed to with that team, including the team that built the Nice House of Plastics sales app.',
  },
  remote: {
    label: 'Product',
    title: 'Product Engineer · Flutter, Laravel, Next.js',
    headline: 'Cross-platform products, from mockup to production.',
    sub: 'Flutter apps and Laravel / Next.js platforms built with the New Wave Technologies team for clients in Uganda, Zambia and Tanzania, each taken from Figma design and data model through API, release and long-term maintenance.',
    proof: [
      'Figma mockup to production API, owned end to end',
      'Clients in Uganda, Zambia and Tanzania',
      'Git-based delivery on GitHub and GitLab',
    ],
    summary:
      'Product engineer who, as part of the New Wave Technologies team, ships cross-platform Flutter apps and Laravel / Next.js web platforms for clients across Uganda, Zambia and Tanzania. I take features from Figma mockup and database design through REST API, release and maintenance, in Git-based teams on GitHub and GitLab. Based in Kampala (UTC+3).',
  },
  ai: {
    label: 'Data & AI',
    title: 'Software Engineer · Data & AI (MSc in progress)',
    headline: 'Building the systems that move health data, and studying what it can learn.',
    sub: 'An offline-first medical records system that reports to DHIS2. Analytics over a national manufacturer’s sales. AI-powered search in a health app, merged contributions to an open-source RAG platform, and a published paper on detecting Alzheimer’s disease from MRI scans. An MSc in Computer Science (AI & Data Science) at Makerere University, completing in 2027.',
    proof: [
      'MSc Computer Science, AI & Data Science, Makerere (2027)',
      'Co-authored a lightweight CNN for Alzheimer’s detection from MRI scans (2025)',
      'Merged contributions to Nesis, an open-source RAG knowledge platform',
    ],
    summary:
      'Software engineer working across production data systems and AI, with a background in the systems that generate and move the data: an offline-first medical records platform that syncs with DHIS2, analytics dashboards, and REST APIs integrating national systems. Integrated LLM-powered semantic search into a health app (2024) and contributed merged pull requests to Nesis, an open-source RAG platform. Co-authored a 2025 journal paper on detecting Alzheimer’s disease from MRI scans with a lightweight CNN. Currently completing an MSc in Computer Science (AI and Data Science) at Makerere University, expected 2027.',
  },
};

export const experience = [
  {
    org: 'New Wave Technologies Limited',
    orgUrl: 'https://www.nwt.ug',
    place: 'Kampala, Uganda',
    start: 'Sep 2023',
    end: 'Present',
    progression: ['Junior Software Developer', 'Software Developer', 'Team & Technical Lead on key accounts'],
    highlights: [
      'As part of the New Wave Technologies team, contributed to 13 production systems for 12 government and private-sector clients in Uganda, Zambia and Tanzania, taking on steadily more responsibility: from team member to lead on six of them.',
      'Lead the team that built the Nice House of Plastics sales app (Flutter + Laravel, 2025).',
      'Lead developer, and lead for ongoing maintenance and evolution, of PPDA CMS (2025), UHRC HURIS (2026) and UHF CBHI (2026).',
      'Lead the maintenance and evolution of the UHF Medical Records & Data Reporting System and the OAG Citizen Feedback app.',
      'Design the systems before building them: Figma mockups, draw.io system flows, REST API contracts and MySQL schemas.',
      'Performance, stress and security testing of the ZPPA web system, Zambia (2026), with k6 and OWASP ZAP.',
    ],
  },
];

export const skills = [
  {
    group: 'Mobile & desktop',
    items: ['Flutter', 'Dart', 'Offline-first sync', 'SQLite'],
    proof: 'PPDA CMS, HURIS, NHOP Sales, OAG, Wajibu, MRDRS',
    lens: { govtech: 1, lead: 1, remote: 1, ai: 3 },
  },
  {
    group: 'Backend & APIs',
    items: ['Laravel', 'Livewire', 'PHP', 'REST API design', 'CodeIgniter', 'Yii'],
    proof: 'Every system I’ve shipped, plus legacy TMIS and e-health licensing',
    lens: { govtech: 2, lead: 2, remote: 2, ai: 2 },
  },
  {
    group: 'Web',
    items: ['Next.js', 'TypeScript', 'React', 'JavaScript', 'HTML/CSS'],
    proof: 'CBHI, SDS Tool, MWE portal, NHOP dashboard',
    lens: { govtech: 3, lead: 3, remote: 1, ai: 4 },
  },
  {
    group: 'Data & integration',
    items: ['MySQL', 'SQL', 'DHIS2 integration', 'Data modelling', 'Analytics dashboards'],
    proof: 'MRDRS ↔ DHIS2, NHOP analytics, UHF reporting',
    lens: { govtech: 4, lead: 5, remote: 4, ai: 1 },
  },
  {
    group: 'Design & architecture',
    items: ['Figma', 'UI/UX', 'draw.io system flows', 'Database design'],
    proof: 'Mockups and data models for the systems I lead',
    lens: { govtech: 5, lead: 4, remote: 3, ai: 5 },
  },
  {
    group: 'AI & data science (MSc)',
    items: ['Machine learning', 'Deep learning', 'NLP', 'Data mining', 'Data visualisation'],
    proof: 'MSc Computer Science coursework, Makerere University',
    lens: { govtech: 6, lead: 6, remote: 6, ai: 1 },
  },
  {
    group: 'Ways of working',
    items: ['Git', 'GitHub', 'GitLab', 'Performance testing (k6)', 'QA & system testing', 'Requirements engineering'],
    proof: 'ZPPA load and stress testing (k6), multi-team delivery at NWT',
    lens: { govtech: 7, lead: 7, remote: 5, ai: 7 },
  },
];

export const education = [
  {
    degree: 'MSc Computer Science (AI & Data Science)',
    school: 'Makerere University',
    place: 'Kampala',
    years: '2024 – 2027 (expected)',
    note: 'Machine learning, deep learning, natural language processing, data mining and data visualisation.',
  },
  {
    degree: 'BSc Software Engineering',
    school: 'Makerere University',
    place: 'Kampala',
    years: '2019 – 2023',
    note: 'Software design, development and maintenance. Final-year project, supervised by Dr. Mary Nsabagwa: an affordable patient vitals monitoring and advisory system, built with three classmates.',
  },
];

// MSc research direction (proposal stage, Makerere University).
export const research = {
  stage: 'MSc research proposal',
  school: 'Makerere University',
  supervisor: 'Dr. Denish Azamuke',
  title: 'Proactive and Autonomous Behaviour in Agents',
  question: 'Can personality traits induced in a proactive LLM agent consistently shape its judgement about when to decline to act?',
  summary: [
    'AI agents are moving from waiting for instructions to acting on their own. They are good at noticing when help is needed, but poor at judging when it is not: they interrupt, offer help nobody asked for, and tend to agree with whoever spoke last.',
    'My MSc research looks at whether personality traits such as agreeableness and conscientiousness, induced in an agent through prompting, can give it a consistent and understandable basis for deciding when to hold back. I plan to test this on real coding activity, measuring how often the agent steps in when it should not, and holds back when it should not.',
  ],
  interests: ['Proactive and autonomous LLM agents', 'When an agent should decline to act', 'Personality and behaviour in language models', 'Machine learning for health'],
};

// What being project lead at New Wave Technologies involves, in the owner's words.
export const leadRole = {
  intro: 'As project lead, I am responsible for delivering the project with the people and time available, often while other projects run in parallel. In practice that means:',
  duties: [
    'Holding team meetings',
    'Setting timelines and deciding who works on which task',
    'Making the design decisions',
    'Organising demos with the client',
    'Deciding when and where to deploy: Google Play, the App Store or cloud servers',
  ],
};

export const publications = [
  {
    title: 'Alzheimer’s Disease Detection Using Lightweight Convolutional Neural Network on MRI Scans',
    authors: 'V. Niyonkuru, S. Sylla, Z. A. Kasauli, J. J. Sinzinkayo, D. Kabanga',
    venue: 'American Journal of Bioscience and Bioinformatics, 4(1), 31–39',
    year: '2025',
    kind: 'Journal article',
    note: 'A lightweight CNN that detects Alzheimer’s disease from MRI scans: 97.5% accuracy for AD vs non-AD, 89.3% across four stages of dementia.',
    url: 'https://doi.org/10.54536/ajbb.v4i1.5943',
  },
  {
    title: 'The Affordable Patient Vitals Monitoring and Advisory System',
    authors: 'B. Mutesasira, B. Asiimwe, A. E. Ndeke, Z. A. Kasauli',
    venue: 'BSc Software Engineering dissertation, Makerere University',
    year: '2023',
    kind: 'Dissertation',
    note: 'Design, implementation and testing of an affordable vitals monitor with an advisory app for patients and caretakers.',
    url: 'http://hdl.handle.net/20.500.12281/17845',
  },
];

export const languages = [
  { name: 'English', level: 'Fluent: reading, speaking, writing' },
  { name: 'Luganda', level: 'Native speaker' },
];

export const testimonials = [
  {
    quote:
      'Zindazed is a software engineer with a diverse skill set encompassing React, Laravel, Flutter, and Figma. With a degree in Software Engineering from Makerere University, Zindazed brings a solid foundation of theoretical knowledge coupled with practical experience in the field.',
    name: 'New Wave Technologies',
    role: 'Official team profile',
    url: 'https://www.nwt.ug/team/zindazed-kasauli',
  },
  // TODO: add 2–3 named testimonials (director, client contact, teammate) with permission.
];

export const clients = [
  { short: 'PPDA', name: 'Public Procurement and Disposal of Public Assets Authority', country: 'UG' },
  { short: 'UHRC', name: 'Uganda Human Rights Commission', country: 'UG' },
  { short: 'UHF', name: 'Uganda Healthcare Federation', country: 'UG' },
  { short: 'OAG', name: 'Office of the Auditor General', country: 'UG' },
  { short: 'MWE', name: 'Ministry of Water and Environment', country: 'UG' },
  { short: 'MoES', name: 'Ministry of Education and Sports', country: 'UG' },
  { short: 'MoPS', name: 'Ministry of Public Service', country: 'UG' },
  { short: 'AHPC', name: 'Allied Health Professionals Council', country: 'UG' },
  { short: 'UMDPC', name: 'Uganda Medical and Dental Practitioners Council', country: 'UG' },
  { short: 'NHOP', name: 'Nice House of Plastics', country: 'UG' },
  { short: 'ZPPA', name: 'Zambia Public Procurement Authority', country: 'ZM' },
  { short: 'Wajibu', name: 'Wajibu Institute', country: 'TZ' },
];

export const cvFiles = {
  designed: '/cv/Zindazed-Kasauli-CV.pdf',
  ats: (lens: LensId) => `/cv/Zindazed-Kasauli-CV-ATS-${lens}.pdf`,
};

// Achievement bullets (Bock's XYZ shape where the facts allow). Add numbers as they arrive.
export const impact = [
  'Rose from junior developer to lead on 6 of 13 production systems within three years at New Wave Technologies, serving 12 institutions across Uganda, Zambia and Tanzania.',
  'Led the team that built the Nice House of Plastics sales app (Flutter + Laravel), putting a national manufacturer’s field sales force on a single mobile tool.',
  'Lead developer of mobile apps for two Ugandan oversight bodies, PPDA (Contract Management, 2025) and UHRC (HURIS, 2026), from Figma design to store release.',
  'Lead developer of UHF’s Community-Based Health Insurance platform (Next.js on Laravel): membership, benefit rules, co-payments, duplicate-claim detection and a claims API.',
  'Lead the evolution of MRDRS, an offline-first Flutter system that runs health facilities without internet and reports to DHIS2, and led its rollout of self-correcting sync.',
];
