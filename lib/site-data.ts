export type Logo = {
  name: string
  src: string
}

/* Individual company logos cropped from the brand strip */
export const companyLogos: Logo[] = [
  { name: 'PunterClash', src: '/logos/punterclash.png' },
  { name: 'Kuda', src: '/logos/kuda.png' },
  { name: 'Bundle', src: '/logos/bundle.png' },
  { name: 'Andela', src: '/logos/andela.png' },
  { name: 'Binance', src: '/logos/binance.png' },
]

export type SocialLink = {
  label: string
  href: string
  handle: string
  icon: 'x' | 'linkedin' | 'medium' | 'instagram'
}

export const socialLinks: SocialLink[] = [
  {
    label: 'X',
    href: 'https://x.com/kareniyakoregha',
    handle: '@kareniyakoregha',
    icon: 'x',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/kareniyakoregha',
    handle: 'in/kareniyakoregha',
    icon: 'linkedin',
  },
  {
    label: 'Medium',
    href: 'https://medium.com/@kareniyakoregha',
    handle: '@kareniyakoregha',
    icon: 'medium',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/kareniyakoregha',
    handle: '@kareniyakoregha',
    icon: 'instagram',
  },
]

export const navLinks = [
  { href: '/work', label: 'Work' },
  { href: '/', label: 'About' },
  { href: '/writing', label: 'Writing' },
  { href: '/speaking', label: 'Speaking' },
  { href: '/contact', label: 'Contact' },
]

export type Stat = {
  value: string
  label: string
}

export type WorkProject = {
  id: string
  company: string
  year: string
  title: string
  oneLiner: string
  challenge: string
  solution: string
  stats: Stat[]
  tags: string[]
  image: string
  wide?: boolean
}

export const earlierWork: WorkProject[] = [
  {
    id: 'punterclash',
    company: 'PunterClash',
    year: '2019 – 2020',
    title: 'Product Designer',
    oneLiner:
      'Making sports betting social — peer-to-peer clashes, community feed, wallet.',
    challenge:
      'Traditional betting platforms had no social layer and high transactional friction.',
    solution:
      'Designed social feed, wallet flows, and onboarding end-to-end for a community-driven peer-to-peer betting experience.',
    stats: [
      { value: '35%', label: 'increase in retention' },
      { value: '50%', label: 'reduction in transactional friction' },
    ],
    tags: ['Social', 'Fintech', 'Mobile'],
    image:
      'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Punterclash-dNDRBuDR6zi1ryQ0LjLzUId1BQARU3.png',
  },
  {
    id: 'kuda',
    company: 'Kuda',
    year: '2021',
    title: 'Product Designer',
    oneLiner: "Designing the infrastructure of Africa's biggest digital bank.",
    challenge:
      'Users didn’t trust Kuda as a primary bank — poor statement visibility and a complex developer dashboard limited growth.',
    solution:
      'Redesigned bank statement UX, rebuilt Open API developer dashboard end-to-end, optimised retail mobile flows.',
    stats: [
      { value: '4M+', label: 'transactions in first 2 weeks' },
      { value: '50%', label: 'rise in customer onboarding' },
      { value: '85%', label: 'increase in statement usage' },
    ],
    tags: ['Fintech', 'B2B', 'B2C', 'Mobile', 'Web'],
    image:
      'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Kuda-NngTbUjxuIuywD5k5KjOtZFyn6Lmgy.png',
  },
  {
    id: 'bundle',
    company: 'Bundle',
    year: '2021 – 2022',
    title: 'Lead Product Designer',
    oneLiner:
      'Building the social and web layer for crypto — navigating regulatory crisis and going global.',
    challenge:
      'CBN crypto ban pulled Bundle from Nigerian app stores, halting growth for 541,311 users overnight.',
    solution:
      'Led end-to-end design of the Bundle Web App and P2P fiat payment system, enabling access in restricted markets and global expansion.',
    stats: [
      { value: '788,555+', label: 'users' },
      { value: '106', label: 'countries' },
      { value: '36', label: 'markets' },
    ],
    tags: ['Web3', 'Crypto', 'Fintech', 'Growth'],
    image:
      'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bundle-TjtqXysDZyn8qgo4zRtah1II9FoSwB.png',
    wide: true,
  },
  {
    id: 'binance',
    company: 'Binance',
    year: '2021 – 2022',
    title: 'Lead Product Designer',
    oneLiner:
      'Building the social and web layer for crypto — navigating regulatory crisis and going global. (Bundle was acquired by Binance.)',
    challenge:
      'CBN crypto ban pulled Bundle from Nigerian app stores, halting growth for 541,311 users overnight.',
    solution:
      'Led end-to-end design of the Bundle Web App and P2P fiat payment system, enabling access in restricted markets and global expansion ahead of the Binance acquisition.',
    stats: [
      { value: '788,555+', label: 'users' },
      { value: '106', label: 'countries' },
      { value: '36', label: 'markets' },
    ],
    tags: ['Web3', 'Crypto', 'Fintech', 'Growth'],
    image:
      'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bundle-TjtqXysDZyn8qgo4zRtah1II9FoSwB.png',
  },
  {
    id: 'invygo',
    company: 'Invygo',
    year: '2022 – 2023',
    title: 'Senior Product Designer',
    oneLiner:
      'Data-driven design for a car subscription platform across UAE and KSA.',
    challenge:
      'KSA expansion stalled — sign-ups rising but engagement declining. Booking flow buried pricing, killing conversions.',
    solution:
      "Applied Hick's Law to redesign booking page, ran A/B experiments, redesigned billing, swap, and invoice flows end-to-end.",
    stats: [
      { value: '+15.4pp', label: 'in 9-month contract bookings' },
      { value: '75%', label: 'reduction in support contact rate' },
    ],
    tags: ['Growth', 'Data-Driven', 'MENA', 'Mobile'],
    image:
      'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/invygo%20graphic-PHNiAfrysHiyLikOS7Iy8126uQv3X7.png',
  },
  {
    id: 'moni',
    company: 'Moni Africa',
    year: '2022',
    title: 'Lead Product Designer',
    oneLiner: 'Interactive, animated, funding-ready website redesign.',
    challenge:
      "Existing website couldn’t communicate Moni's expanding product suite to users or investors.",
    solution:
      'Full redesign using existing brand elements — introduced interactive coin animations and expressive visual design balancing innovation with brand consistency.',
    stats: [{ value: 'Funded', label: 'contributed directly to company securing funding' }],
    tags: ['Fintech', 'Web', 'Animation', 'B2B', 'B2C'],
    image:
      'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Moni%20Africa%20now%20Rank-LN6Angy5Lc40W6ALtPHeKzrkXGh3AX.png',
  },
  {
    id: 'andela',
    company: 'Andela',
    year: '2022 – 2024',
    title: 'Senior Consultant & Cross-Functional Product Designer',
    oneLiner:
      'Embedded design leadership for Fortune 500 enterprise clients globally.',
    challenge:
      'Enterprise clients needed senior design embedded fast — no time for long discovery cycles.',
    solution:
      'Embedded directly with clients including Tempo (Roadmunk), leading rapid prototyping from whiteboard to high-fidelity demos, bridging product, engineering, and data science.',
    stats: [
      { value: 'Fortune 500', label: 'clients' },
      { value: 'Global', label: 'multi-industry delivery' },
    ],
    tags: ['Enterprise', 'Consulting', 'Product Strategy', 'Cross-functional'],
    image:
      'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-51O5GKx78SbERr4tTsWPhDvg083tWC.png',
    wide: true,
  },
  {
    id: 'onecard',
    company: 'OneCard',
    year: 'Concept',
    title: 'Product Designer',
    oneLiner: 'Consolidating every bank card into one AI-powered IoT device.',
    challenge:
      'Multi-card friction and security vulnerabilities with no elegant hardware fix.',
    solution:
      'Designed IoT smart card with OLED display, NFC connectivity, and companion app across 3 Visa-compliant design iterations.',
    stats: [
      { value: '3', label: 'design iterations' },
      { value: 'Visa', label: 'compliance + IoT research validated' },
    ],
    tags: ['IoT', 'Fintech', 'Concept', 'Hardware'],
    image:
      'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/One%20card-rkizmAPHxHbEu6ZHxdOsknQNwLs78r.png',
  },
]

export type Experience = {
  company: string
  role: string
  period: string
  logo: string
  summary: string
  highlights: string[]
}

export const experience: Experience[] = [
  {
    company: 'Tarié',
    role: 'Founder & CEO',
    period: '2024 — Present',
    logo: '',
    summary:
      "Africa's first AI-powered governance intelligence infrastructure — a two-sided platform pairing a citizen app with a government intelligence dashboard.",
    highlights: [
      'Built the product from zero — citizen-facing app + AI government dashboard',
      'Secured active institutional traction in Delta State',
      'Designed the entire system, brand, and go-to-market end-to-end',
    ],
  },
  {
    company: 'Andela',
    role: 'Senior Consultant & Cross-Functional Product Designer',
    period: '2022 — 2024',
    logo: '/logos/andela.png',
    summary:
      'Embedded design leadership for Fortune 500 enterprise clients globally, leading rapid prototyping from whiteboard to high-fidelity demos.',
    highlights: [
      'Embedded with clients including Tempo (Roadmunk)',
      'Bridged product, engineering, and data science teams',
      'Delivered across multiple industries on tight enterprise timelines',
    ],
  },
  {
    company: 'Invygo',
    role: 'Senior Product Designer',
    period: '2022 — 2023',
    logo: '/logos/invygo.png',
    summary:
      'Data-driven design for a car subscription platform scaling across the UAE and KSA.',
    highlights: [
      "Applied Hick's Law to redesign the booking flow",
      '+15.4pp lift in 9-month contract bookings',
      '75% reduction in support contact rate',
    ],
  },
  {
    company: 'Bundle',
    role: 'Lead Product Designer',
    period: '2021 — 2022',
    logo: '/logos/bundle.png',
    summary:
      'Built the social and web layer for crypto — navigating a regulatory crisis to go global.',
    highlights: [
      'Led design of the Bundle Web App and P2P fiat payment system',
      'Scaled to 788,555+ users across 106 countries',
      'Enabled access in restricted markets after the CBN crypto ban',
    ],
  },
  {
    company: 'Kuda',
    role: 'Product Designer',
    period: '2021',
    logo: '/logos/kuda.png',
    summary:
      "Designed the infrastructure of Africa's biggest digital bank.",
    highlights: [
      'Redesigned bank statement UX and Open API developer dashboard',
      '4M+ transactions in the first two weeks',
      '85% increase in statement usage',
    ],
  },
  {
    company: 'PunterClash',
    role: 'Product Designer',
    period: '2019 — 2020',
    logo: '/logos/punterclash.png',
    summary:
      'Made sports betting social — peer-to-peer clashes, community feed, and wallet flows.',
    highlights: [
      'Designed social feed, wallet, and onboarding end-to-end',
      '35% increase in retention',
      '50% reduction in transactional friction',
    ],
  },
]

export type SkillGroup = {
  title: string
  skills: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Product & Strategy',
    skills: [
      'Product Strategy',
      'Systems Thinking',
      '0→1 Product Building',
      'Go-to-Market',
      'Roadmapping',
      'Stakeholder Management',
    ],
  },
  {
    title: 'Design',
    skills: [
      'Product Design',
      'Design Systems',
      'Interaction Design',
      'Prototyping',
      'User Research',
      'Information Architecture',
    ],
  },
  {
    title: 'Growth & Data',
    skills: [
      'A/B Experimentation',
      'Data-Driven Design',
      'Conversion Optimization',
      'Retention',
      'Analytics',
    ],
  },
  {
    title: 'Building',
    skills: [
      'AI Product Development',
      'Rapid Prototyping',
      'Frontend Vibe-Coding',
      'No-Code / Low-Code',
      'Brand & Visual Design',
    ],
  },
]

export type FounderProject = {
  name: string
  tagline: string
  description: string
  status: string
  tags: string[]
}

export const founderProjects: FounderProject[] = [
  {
    name: 'Tarié',
    tagline: "Africa's first AI-powered governance intelligence infrastructure",
    description:
      "A two-sided platform — a citizen-facing app and an AI-powered government intelligence dashboard — built from zero to redesign governance for the people inside it. Active institutional traction in Delta State.",
    status: 'Active · Founder & CEO',
    tags: ['Govtech', 'AI', 'Civic', '0→1'],
  },
  {
    name: 'OneCard',
    tagline: 'Every bank card consolidated into one AI-powered IoT device',
    description:
      'A concept for an IoT smart card with OLED display, NFC connectivity, and a companion app — designed across 3 Visa-compliant iterations to eliminate multi-card friction.',
    status: 'Concept',
    tags: ['IoT', 'Fintech', 'Hardware'],
  },
]

export type Appearance = {
  type: string
  title: string
  detail: string
}

export const appearances: Appearance[] = [
  {
    type: 'Conference',
    title: 'Designing for Civic Trust',
    detail: 'How product design rebuilds the relationship between citizens and the state.',
  },
  {
    type: 'Panel',
    title: 'African Systems Thinking',
    detail: 'Why inherited governance architecture fails — and what to build instead.',
  },
  {
    type: 'Podcast',
    title: 'Building Govtech from 0→1',
    detail: 'Lessons from founding an AI governance platform in an emerging market.',
  },
  {
    type: 'Keynote',
    title: 'Scaling Products in Hard Markets',
    detail: 'Designing for 10M+ users across fintech, crypto, and automotive.',
  },
  {
    type: 'Workshop',
    title: 'AI for Public Systems',
    detail: 'A hands-on session on applying AI to governance intelligence.',
  },
  {
    type: 'Fireside',
    title: 'The Changemaker Path',
    detail: 'From the Niger Delta to building for the whole continent.',
  },
]

export const speakingTopics = [
  'Governance Design',
  'Civic Technology',
  'African Systems Thinking',
  'AI Product Strategy',
  'Building Products That Challenge Structural Failures',
]

export const techStack = [
  { name: 'Figma', domain: 'figma.com' },
  { name: 'Framer', domain: 'framer.com' },
  { name: 'Cursor', domain: 'cursor.com' },
  { name: 'Vercel', domain: 'vercel.com' },
  { name: 'v0 by Vercel', domain: 'v0.app' },
  { name: 'Bolt AI', domain: 'bolt.new' },
  { name: 'Lovable', domain: 'lovable.dev' },
  { name: 'Slack', domain: 'slack.com' },
  { name: 'Google Meet', domain: 'meet.google.com' },
  { name: 'Google Workspace', domain: 'workspace.google.com' },
  { name: 'Microsoft Excel', domain: 'microsoft.com' },
  { name: 'Jira', domain: 'atlassian.com' },
  { name: 'Trello', domain: 'trello.com' },
  { name: 'Zoom', domain: 'zoom.us' },
  { name: 'Claude', domain: 'anthropic.com' },
  { name: 'Netlify', domain: 'netlify.com' },
  { name: 'Supabase', domain: 'supabase.com' },
  { name: 'Resend', domain: 'resend.com' },
  { name: 'Notion', domain: 'notion.so' },
  { name: 'Loom', domain: 'loom.com' },
  { name: 'Cosmos', domain: 'cosmos.so' },
  { name: 'Node.js', domain: 'nodejs.org' },
  { name: 'StackBlitz', domain: 'stackblitz.com' },
  { name: 'GitHub', domain: 'github.com' },
  { name: 'Medium', domain: 'medium.com' },
  { name: 'Mobbin', domain: 'mobbin.com' },
  { name: 'Replit', domain: 'replit.com' },
]
