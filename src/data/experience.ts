export type Project = {
  slug: 'risk-compliance' | 'global-logistics' | 'digital-mortgage';
  id: string;
  name: string;
  label: string;
  company: string;
  period: string;
  role: string;
  problem: string;
  decision: string;
  environment: string;
  tags: string[];
  cta: string;
  eyebrow: string;
  description: string;
  metrics?: string[];
  nodes: string[];
};

export const projects: Project[] = [
  {
    slug: 'risk-compliance',
    id: '01',
    name: 'Turning fragmented incident response into a product-led compliance platform',
    label: 'RISK & COMPLIANCE',
    company: 'Rikkeisoft',
    period: 'Mar 2023 – Apr 2026',
    role: 'Product Manager',
    problem: 'How do you help organizations detect, investigate and resolve risk and compliance incidents faster — grounded in real customer signal instead of assumption-led roadmaps?',
    decision: 'Own the full product lifecycle — vision, roadmap and go-to-market — validated through direct customer research and competitive analysis.',
    environment: '9 cross-functional teams',
    tags: ['Risk & Compliance', 'B2B SaaS', 'Product Strategy', 'GTM'],
    cta: 'Explore case →',
    eyebrow: '01 / RISK & COMPLIANCE',
    description: 'An end-to-end risk management and compliance platform helping organizations detect, investigate and resolve incidents.',
    metrics: ['Best Project of the Year 2025', '2 months ahead of schedule', '40% adoption increase'],
    nodes: ['Detection', 'Investigation', 'Resolution', 'Roadmap', 'GTM'],
  },
  {
    slug: 'global-logistics',
    id: '02',
    name: 'Turning global shipping operations into a unified digital workflow',
    label: 'LOGISTICS & SHIPPING',
    company: 'CyberLogitec Vietnam',
    period: 'May 2022 – Feb 2023',
    role: 'Senior Product Owner / Business Analyst',
    problem: 'Global enterprise clients needed clearer transportation operations, supply chain visibility and fulfillment — coordinated across international stakeholders and engineering.',
    decision: 'Go directly to global stakeholders — co-facilitating system design workshops in Singapore and Da Nang — instead of designing the roadmap from assumptions.',
    environment: 'Global enterprise clients',
    tags: ['Logistics', 'Shipping', 'Discovery', 'Global Stakeholders'],
    cta: 'Explore case →',
    eyebrow: '02 / LOGISTICS & SHIPPING',
    description: 'A logistics and shipping management platform for global enterprise clients — streamlining transportation operations, supply chain visibility and customer fulfillment.',
    metrics: ['Sole VN rep at global workshops', 'First release on schedule', 'Sign-off on first review cycle'],
    nodes: ['Transportation', 'Supply Chain', 'Fulfillment', 'Customer Journey', 'Roadmap'],
  },
  {
    slug: 'digital-mortgage',
    id: '03',
    name: 'Turning a manual mortgage journey into a mobile product',
    label: 'FINTECH',
    company: 'FINA Mortgage Advisory',
    period: 'Mar 2020 – Apr 2022',
    role: 'Product Owner / Business Analyst',
    problem: 'Homebuyers needed to physically work through banks and repeat manual application processes to compare mortgage options.',
    decision: 'Digitize the minimum viable mortgage journey — not the entire banking process — to connect borrowers with 40+ banks.',
    environment: '40+ partner banks',
    tags: ['Mortgage', 'Borrower', 'Banker', 'Mobile', 'MVP'],
    cta: 'Explore case →',
    eyebrow: '03 / FINTECH',
    description: "Vietnam's #1 digital mortgage broking platform, connecting homebuyers with 40+ banks through seamless client–banker communication.",
    metrics: ['2-month MVP', '5K+ active users', 'Top 2, Techfest Vietnam 2022'],
    nodes: ['Mortgage', 'Borrower', 'Banker', 'Mobile', 'MVP'],
  },
];
