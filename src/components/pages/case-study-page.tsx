'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Sparkles } from 'lucide-react';
import { AnimatedMetric, Footer, PageContainer, Section, InsightBlock, DecisionBlock, OutcomeBlock } from '@/components/ui';
import { ProjectCover } from '@/components/visuals/project-cover';

type ImpactMetric = { value: string; label: string };

type CaseStudyProps = {
  slug: string;
  title: string;
  label: string;
  metrics?: string[];
  context: string;
  problem: string;
  signals?: string[];
  decisionTitle: string;
  decisionBody: string;
  tradeoffs?: string;
  execution: { title: string; body: string }[];
  impactMetrics: ImpactMetric[];
  outcomeTitle: string;
  outcomeBody: string;
  learnings?: string;
  aiOpportunity: string;
  visual: React.ReactNode;
};

export function CaseStudyPage({
  slug,
  title,
  label,
  metrics,
  context,
  problem,
  signals,
  decisionTitle,
  decisionBody,
  tradeoffs,
  execution,
  impactMetrics,
  outcomeTitle,
  outcomeBody,
  learnings,
  aiOpportunity,
  visual,
}: CaseStudyProps) {
  return (
    <>
      <main>
        <Section>
          <PageContainer>
            <Link href="/experience" className="inline-flex items-center gap-2 text-sm text-[var(--muted)] hover:text-[var(--muted-strong)]">
              <ArrowLeft className="h-4 w-4" /> Back to Experience
            </Link>
            <div className="mt-8 max-w-[900px]">
              <div className="mb-6 text-[11px] uppercase tracking-[0.24em] text-[var(--muted)]">{label}</div>
              <h1 className="text-[46px] leading-[0.96] tracking-[-0.07em] text-[var(--foreground)] sm:text-[64px]">{title}</h1>
              <div className="mt-5 flex flex-wrap gap-2">
                {metrics?.map((metric) => (
                  <span key={metric} className="rounded-[4px] border border-[var(--border)] bg-[rgba(184,239,56,0.12)] px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-[var(--muted-strong)]">
                    {metric}
                  </span>
                ))}
              </div>
            </div>
          </PageContainer>
        </Section>

        <Section className="pt-0">
          <PageContainer>
            <ProjectCover slug={slug} label={label} className="mb-6 h-[160px] w-full sm:h-[220px]" />
            <div className="instrument-panel rounded-[14px] p-4 sm:p-8">{visual}</div>
          </PageContainer>
        </Section>

        <Section className="pt-0">
          <PageContainer className="grid gap-6 lg:grid-cols-2">
            <InsightBlock eyebrow="Context" title="What was in motion" body={context} />
            <InsightBlock eyebrow="Problem" title="The real challenge" body={problem} />
          </PageContainer>
        </Section>

        {signals && signals.length > 0 && (
          <Section className="pt-0">
            <PageContainer>
              <div className="text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">Signals</div>
              <div className="mt-4 flex flex-wrap gap-2">
                {signals.map((signal) => (
                  <span key={signal} className="rounded-full border border-[rgba(56,198,233,0.28)] bg-[rgba(56,198,233,0.08)] px-3 py-1.5 text-xs text-[var(--muted-strong)]">
                    {signal}
                  </span>
                ))}
              </div>
            </PageContainer>
          </Section>
        )}

        <Section className="pt-0">
          <PageContainer>
            <DecisionBlock title={decisionTitle} body={decisionBody} />
          </PageContainer>
        </Section>

        {tradeoffs && (
          <Section className="pt-0">
            <PageContainer>
              <div className="rounded-[14px] border border-[var(--border)] bg-[rgba(255,255,255,0.02)] p-5 sm:p-6">
                <div className="text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">Trade-off accepted</div>
                <p className="mt-3 max-w-[720px] text-base leading-7 text-[var(--muted-strong)]">{tradeoffs}</p>
              </div>
            </PageContainer>
          </Section>
        )}

        <Section className="pt-0">
          <PageContainer>
            <div className="mb-5 text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">What I did</div>
            <div className="grid gap-6 lg:grid-cols-3">
              {execution.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.07 }}
                >
                  <div className="panel panel-hover rounded-[14px] p-6">
                    <div className="mb-4 text-[11px] uppercase tracking-[0.22em] text-[var(--muted)]">0{index + 1}</div>
                    <h3 className="text-2xl font-medium tracking-[-0.05em] text-[var(--foreground)]">{item.title}</h3>
                    <p className="mt-4 text-base leading-7 text-[var(--muted-strong)]">{item.body}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </PageContainer>
        </Section>

        <Section className="pt-0">
          <PageContainer>
            <div className="mb-5 text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">Impact</div>
            <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-start">
              <div className="grid grid-cols-3 gap-4 sm:gap-6">
                {impactMetrics.map((metric) => (
                  <div key={metric.label}>
                    <AnimatedMetric
                      value={metric.value}
                      className="block text-[36px] font-medium leading-none tracking-[-0.04em] text-white sm:text-[52px]"
                    />
                    <div className="mt-2 text-[10px] uppercase leading-4 tracking-[0.14em] text-[var(--muted)]">{metric.label}</div>
                  </div>
                ))}
              </div>
              <OutcomeBlock title={outcomeTitle} body={outcomeBody} />
            </div>
          </PageContainer>
        </Section>

        {learnings && (
          <Section className="pt-0">
            <PageContainer>
              <div className="rounded-[14px] border border-[var(--border)] bg-[rgba(255,255,255,0.02)] p-5 sm:p-6">
                <div className="text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">What I learned</div>
                <p className="mt-3 max-w-[720px] text-base leading-7 text-[var(--muted-strong)]">{learnings}</p>
              </div>
            </PageContainer>
          </Section>
        )}

        <Section className="pt-0">
          <PageContainer>
            <div className="rounded-[20px] border border-[rgba(169,155,255,0.32)] bg-[rgba(169,155,255,0.07)] p-6 sm:p-8">
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[var(--violet)]">
                <Sparkles className="h-3.5 w-3.5" /> AI opportunity — what I&apos;d automate today
              </div>
              <p className="mt-4 max-w-[720px] text-lg leading-8 text-[var(--muted-strong)]">{aiOpportunity}</p>
            </div>
          </PageContainer>
        </Section>

        <Section className="pt-0">
          <PageContainer>
            <div className="flex justify-center">
              <Link href="/experience" className="inline-flex items-center gap-2 rounded-[6px] border border-[var(--border)] bg-transparent px-5 py-3 text-sm font-medium text-[var(--foreground)] transition hover:-translate-y-1 hover:border-[var(--border-strong)] hover:bg-[rgba(255,255,255,0.06)]">
                More experience
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </PageContainer>
        </Section>
      </main>
      <Footer />
    </>
  );
}
