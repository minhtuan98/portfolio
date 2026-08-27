import type { Metadata } from 'next';
import { Button, Footer, PageContainer, Section, SectionLabel } from '@/components/ui';
import { aiExperiments } from '@/data/ai-lab';

const description = 'Product artifacts that show where AI creates leverage — and where a human has to stay in control.';

export const metadata: Metadata = {
  title: 'AI Product Lab',
  description,
  openGraph: { title: 'AI Product Lab · Michael Trần', description },
};

export default function Page() {
  return (
    <>
      <main>
        <Section>
          <PageContainer>
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="ai-badge"><span className="h-2 w-2 rounded-full bg-[var(--accent)]" /> Experimental</span>
              </div>
              <h1 className="text-[52px] leading-[0.96] tracking-[-0.08em] text-[var(--foreground)] sm:text-[72px]">AI Product Lab</h1>
              <p className="mt-5 max-w-[620px] text-lg leading-8 text-[var(--muted-strong)]">
                Not a list of AI tools. A set of product artifacts that show where AI creates leverage — and where a human has to stay in control.
              </p>
              <p className="mt-3 max-w-[760px] text-base leading-7 text-[var(--muted)]">
                Each experiment is framed the same way: the problem, what the AI does, what stays human, and the value it creates.
              </p>
            </div>
          </PageContainer>
        </Section>

        <Section className="pt-0">
          <PageContainer>
            <div className="grid gap-4 md:grid-cols-2">
              {aiExperiments.map((experiment, index) => (
                <div key={experiment.id} className="tech-panel rounded-[24px] p-6 sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] uppercase tracking-[0.22em] text-[var(--muted)]">0{index + 1}</span>
                    <span className="ai-badge !py-1 !text-[9px]">Concept</span>
                  </div>
                  <div className="mt-5 text-[22px] font-medium tracking-[-0.05em] text-[var(--foreground)]">{experiment.name}</div>

                  <div className="mt-5 space-y-4 border-t border-[var(--border)] pt-4">
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.18em] text-[var(--muted)]">Problem</div>
                      <p className="mt-1.5 text-sm leading-6 text-[var(--muted-strong)]">{experiment.problem}</p>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.18em] text-[var(--cyan)]">AI capability</div>
                      <p className="mt-1.5 text-sm leading-6 text-[var(--muted-strong)]">{experiment.capability}</p>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.18em] text-[var(--violet)]">Human control</div>
                      <p className="mt-1.5 text-sm leading-6 text-[var(--muted-strong)]">{experiment.humanControl}</p>
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.18em] text-[var(--accent-strong)]">Expected value</div>
                      <p className="mt-1.5 text-sm leading-6 text-[var(--muted-strong)]">{experiment.value}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </PageContainer>
        </Section>

        <Section className="pt-0">
          <PageContainer>
            <div className="panel panel-hover flex flex-col items-start gap-5 rounded-[28px] p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
              <div>
                <SectionLabel>Follow along</SectionLabel>
                <h2 className="max-w-[520px] text-[28px] leading-tight tracking-[-0.05em] text-[var(--foreground)] sm:text-[34px]">
                  Working on something in this space? I&apos;d like to hear about it.
                </h2>
              </div>
              <Button href="mailto:minhtuantdtu@gmail.com">Get in touch</Button>
            </div>
          </PageContainer>
        </Section>
      </main>
      <Footer />
    </>
  );
}
