import type { Metadata } from 'next';
import { CaseStudyPage } from '@/components/pages/case-study-page';

const description =
  "Turning fragmented incident response into a product-led compliance platform at Rikkeisoft — Best Project of the Year 2025.";

export const metadata: Metadata = {
  title: 'Risk & Compliance Platform — Rikkeisoft',
  description,
  openGraph: { title: 'Risk & Compliance Platform — Rikkeisoft · Michael Trần', description },
};

const execution = [
  { title: 'Discovery & validation', body: 'Conducted customer research, user interviews and competitive analysis to identify and validate problems worth solving before committing engineering time.' },
  { title: 'Cross-functional delivery', body: 'Partnered with Engineering, Design and GTM across 9 cross-functional teams to drive discovery, delivery and launch end-to-end.' },
  { title: 'GTM & enablement', body: 'Owned go-to-market strategy — positioning, pricing input, launch plan and enablement for sales and customer success.' },
];

export default function Page() {
  return (
    <CaseStudyPage
      slug="risk-compliance"
      title="Turning fragmented incident response into a product-led compliance platform"
      label="01 / RISK & COMPLIANCE · RIKKEISOFT"
      metrics={['Best Project of the Year 2025', '2 months ahead of schedule', '40% adoption increase']}
      context="Rikkeisoft's risk management and compliance platform helps organizations detect, investigate and resolve incidents — spanning product strategy, engineering, design and go-to-market across 9 cross-functional teams."
      problem="How do you help organizations detect, investigate and resolve compliance incidents faster — while keeping the roadmap grounded in real customer and market signal, not internal assumptions?"
      signals={['Rising incident backlog time', 'Fragmented investigation handoffs', 'Compliance teams working from spreadsheets']}
      decisionTitle="Own the full product lifecycle — not just the backlog."
      decisionBody="I set product vision, strategy and go-to-market together — running customer research, user interviews and competitive analysis to validate what was worth building before committing engineering time, then tracking adoption, retention and NPS to inform each iteration."
      tradeoffs="Prioritized detection and investigation speed over building every reporting feature stakeholders requested — betting that faster resolution mattered more than broader coverage at launch."
      execution={execution}
      impactMetrics={[
        { value: '40%', label: 'Adoption Growth' },
        { value: '9', label: 'Cross-functional Teams' },
        { value: '2mo', label: 'Ahead of Schedule' },
      ]}
      outcomeTitle="Best Project of the Year 2025"
      outcomeBody="Recognized for execution, quality and stakeholder satisfaction. The flagship release shipped 2 months ahead of schedule, and targeted feature and onboarding improvements drove a 40% increase in platform adoption within 6 months of launch."
      learnings="Compliance products succeed on trust, not features — the biggest adoption lever was making investigators confident the system wouldn't miss something, not adding more automation."
      aiOpportunity="Today I'd put a risk signal detection model in front of the investigation queue — ranking incoming incidents by historical severity patterns so human investigators triage the top 10% first instead of working strictly first-in-first-out."
      visual={
        <div className="grid gap-4 lg:grid-cols-5">
          {['DETECTION', 'INVESTIGATION', 'RESOLUTION', 'ROADMAP', 'GTM'].map((item, index) => (
            <div key={item} className={`rounded-[22px] border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.04)] p-4 text-center ${index > 0 ? 'opacity-80' : ''}`}>
              <div className="text-[11px] uppercase tracking-[0.2em] text-[rgba(222,235,255,0.75)]">{item}</div>
            </div>
          ))}
        </div>
      }
    />
  );
}
