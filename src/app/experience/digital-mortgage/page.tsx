import type { Metadata } from 'next';
import { CaseStudyPage } from '@/components/pages/case-study-page';

const description =
  "Turning a manual mortgage journey into a mobile product at FINA — Vietnam's #1 digital mortgage platform, 5K+ users.";

export const metadata: Metadata = {
  title: 'Digital Mortgage Platform — FINA',
  description,
  openGraph: { title: 'Digital Mortgage Platform — FINA · Michael Trần', description },
};

const execution = [
  { title: 'User journey simplification', body: 'Mapped the borrower and banker journey to isolate friction and identify the minimum viable mortgage experience that actually created value.' },
  { title: 'MVP scope definition', body: 'Focused the MVP on loan packages, conditions, financial profiles, income and expense details, and banker workflow support without overbuilding the full banking process.' },
  { title: 'Launch and adoption', body: 'Delivered a product that reduced manual effort, increased visibility into borrower demand, and supported a usable mobile-first experience.' },
];

export default function Page() {
  return (
    <CaseStudyPage
      slug="digital-mortgage"
      title="Turning a manual mortgage journey into a mobile product"
      label="03 / FINTECH · FINA MORTGAGE ADVISORY"
      metrics={['40+ partner banks', '2-month MVP', '5K+ active users']}
      context="FINA Mortgage Advisory built Vietnam's #1 digital mortgage broking platform, connecting homebuyers with 40+ banks through seamless client–banker communication for efficient loan approval and disbursement."
      problem="The old journey caused repeated friction: customer → bank visit → paperwork → wait → rejection or repeat process. The effort was heavy for both borrowers and bank teams, and digital support was missing at the critical points of decision-making."
      signals={['Borrowers comparing offers manually across banks', 'Long back-and-forth between borrower and banker', 'High drop-off before loan disbursement']}
      decisionTitle="Digitize the minimum viable mortgage journey — not the entire banking process."
      decisionBody="The MVP was shaped around the capabilities that directly helped borrowers submit and understand mortgage requests while giving bankers a cleaner way to identify and process those requests, without overreaching into every part of banking operations."
      tradeoffs="Scoped the MVP to the borrower-to-banker matching and communication loop only — leaving full loan servicing out of v1 to ship in two months instead of six."
      execution={execution}
      impactMetrics={[
        { value: '5K+', label: 'Active Users' },
        { value: '40+', label: 'Partner Banks' },
        { value: '2mo', label: 'MVP Build Time' },
      ]}
      outcomeTitle="MVP launched and gained traction"
      outcomeBody="Within two months, the MVP launched; within six months it reached more than 5K active users. The product also placed second at Techfest Vietnam 2022."
      learnings="A narrow, sharply-scoped MVP earned more trust with banking partners than a broader pitch would have — credibility came from shipping something real fast."
      aiOpportunity="A product decision assistant could pre-match borrowers to the banks most likely to approve them based on profile signals, cutting the number of manual conversations a borrower needs before finding a fit."
      visual={
        <div className="grid gap-4 lg:grid-cols-3">
          {['Customer', 'Bank', 'Mobile journey'].map((label) => (
            <div key={label} className="rounded-[22px] border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.04)] p-5">
              <div className="mb-4 text-[11px] uppercase tracking-[0.2em] text-[rgba(190,211,243,0.62)]">{label}</div>
              <div className="space-y-3 text-sm text-[rgba(230,239,255,0.78)]">
                <div>Loan packages</div>
                <div>Financial profile</div>
                <div>Loan requests</div>
                <div>Calculator</div>
              </div>
            </div>
          ))}
        </div>
      }
    />
  );
}
