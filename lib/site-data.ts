export type Logo = {
  name: string
  src: string
}

export const companyLogos: Logo[] = [
  {
    name: 'PunterClash',
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Punterclash-dNDRBuDR6zi1ryQ0LjLzUId1BQARU3.png',
  },
  {
    name: 'Kuda',
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Kuda-NngTbUjxuIuywD5k5KjOtZFyn6Lmgy.png',
  },
  {
    name: 'Invygo',
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/invygo%20graphic-PHNiAfrysHiyLikOS7Iy8126uQv3X7.png',
  },
  {
    name: 'Bundle',
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bundle-TjtqXysDZyn8qgo4zRtah1II9FoSwB.png',
  },
  {
    name: 'Binance',
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bundle-TjtqXysDZyn8qgo4zRtah1II9FoSwB.png',
  },
  {
    name: 'Andela',
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bundle-TjtqXysDZyn8qgo4zRtah1II9FoSwB.png',
  },
]

/* Single combined brand-logo strip provided by Karen */
export const logoStrip =
  'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logos-L1q0IkyMFhFSq7tJafwEgkfTpltRG1.png'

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
