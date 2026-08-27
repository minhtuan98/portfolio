import type { Metadata } from 'next';
import { CaseStudyPage } from '@/components/pages/case-study-page';

const description =
  'Turning global shipping operations into a unified digital workflow at CyberLogitec Vietnam — co-facilitated with global stakeholders.';

export const metadata: Metadata = {
  title: 'Global Logistics Platform — CyberLogitec',
  description,
  openGraph: { title: 'Global Logistics Platform — CyberLogitec · Michael Trần', description },
};

const execution = [
  { title: 'Requirements & backlog', body: 'Elicited, analyzed and translated business requirements into prioritized features and a well-structured product backlog.' },
  { title: 'Global stakeholder alignment', body: 'Acted as the key liaison between global stakeholders and engineering, ensuring clarity and seamless delivery across time zones.' },
  { title: 'Delivery & adoption', body: 'Led Agile ceremonies and drove change management, UAT and post-launch evaluation to ensure adoption and continuous improvement.' },
];

export default function Page() {
  return (
    <CaseStudyPage
      slug="global-logistics"
      title="Turning global shipping operations into a unified digital workflow"
      label="02 / LOGISTICS & SHIPPING · CYBERLOGITEC VIETNAM"
      metrics={['Sole VN rep at global workshops', 'First release on schedule', 'Sign-off on first review cycle']}
      context="CyberLogitec Vietnam builds a logistics and shipping management platform for global enterprise clients — spanning transportation operations, supply chain visibility and customer fulfillment across many international stakeholders."
      problem="Coordinating a shared product roadmap across global stakeholders, each with their own priorities and operating context, created friction and risked slowing delivery."
      signals={['Requirements diverging across regional teams', 'Manual handoffs between ops and engineering', 'No single source of truth for the customer journey']}
      decisionTitle="Go directly to global stakeholders instead of designing from assumptions."
      decisionBody="As the sole Vietnam representative, I co-facilitated system design workshops in Singapore and Da Nang with global product managers to define the end-to-end customer journey and shape the roadmap together."
      tradeoffs="Chose to run in-person workshops with global stakeholders before writing specs — slower upfront, but it prevented months of rework from misaligned requirements."
      execution={execution}
      impactMetrics={[
        { value: '100%', label: 'Acceptance Criteria Met' },
        { value: '2', label: 'Global Workshop Cities' },
        { value: '1st', label: 'Release On Schedule' },
      ]}
      outcomeTitle="First release signed off on the first review cycle"
      outcomeBody="Delivered the first major release on schedule, meeting all acceptance criteria from key international stakeholders and earning sign-off on the first review cycle."
      learnings="Global enterprise alignment is a facilitation problem before it's a documentation problem — the workshops did more to de-risk delivery than any spec ever could."
      aiOpportunity="A requirement intelligence layer reading workshop notes and specs across regions could flag conflicting requirements between stakeholder groups before they reach engineering — turning a discovery I did manually into a standing check."
      visual={
        <div className="grid gap-4 lg:grid-cols-5">
          {['TRANSPORTATION', 'SUPPLY CHAIN', 'FULFILLMENT', 'CUSTOMER JOURNEY', 'ROADMAP'].map((item, index) => (
            <div key={item} className={`rounded-[22px] border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.04)] p-4 text-center ${index > 0 ? 'opacity-80' : ''}`}>
              <div className="text-[11px] uppercase tracking-[0.2em] text-[rgba(222,235,255,0.75)]">{item}</div>
            </div>
          ))}
        </div>
      }
    />
  );
}
