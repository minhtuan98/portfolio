'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Footer, PageContainer, Section } from '@/components/ui';
import { ProjectCover } from '@/components/visuals/project-cover';
import { projects } from '@/data/experience';

export function ExperiencePage() {
  return (
    <>
      <main>
        <Section>
          <PageContainer>
            <div className="max-w-[760px]">
              <div className="mb-5 flex items-center gap-3">
                <span className="ai-badge"><span className="h-2 w-2 rounded-full bg-[var(--accent)]" /> AI Product Lens</span>
              </div>
              <h1 className="text-[52px] leading-[0.96] tracking-[-0.08em] text-[var(--foreground)] sm:text-[72px]">Experience</h1>
              <p className="mt-5 max-w-[620px] text-lg leading-8 text-[var(--muted-strong)]">
                Products, business problems and decisions across Risk &amp; Compliance, Logistics and Fintech.
              </p>
            </div>
          </PageContainer>
        </Section>

        <Section className="pt-0">
          <PageContainer className="space-y-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.slug}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
              >
              <article className="tech-panel group relative overflow-hidden rounded-[14px] p-6 sm:p-8 lg:p-10">
                <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100" style={{ background: 'radial-gradient(circle at top right, rgba(47,91,255,0.09), transparent 30%)' }} />
                <ProjectCover slug={project.slug} label={project.label} className="relative mb-6 h-[130px] w-full sm:h-[160px]" />
                <div className="relative grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
                  <div>
                    <div className="mb-4 text-[11px] uppercase tracking-[0.24em] text-[var(--muted)]">{project.eyebrow}</div>
                    <h2 className="max-w-[760px] text-[32px] leading-[1] tracking-[-0.06em] text-[var(--foreground)] sm:text-[42px]">{project.name}</h2>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span key={tag} className="rounded-[4px] border border-[var(--border)] bg-[rgba(184,239,56,0.12)] px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-[var(--muted-strong)]">{tag}</span>
                      ))}
                    </div>
                  </div>

                  <div className="lg:justify-self-end">
                    <div className="mb-2 text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">Role</div>
                    <div className="text-base text-[var(--muted-strong)]">{project.role}</div>
                    <div className="mt-4 text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">Company</div>
                    <div className="mt-2 text-base text-[var(--muted-strong)]">{project.company} · {project.period}</div>
                  </div>
                </div>

                <div className="relative mt-8 grid gap-6 lg:grid-cols-[1fr_0.8fr]">
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">Problem</div>
                    <p className="mt-3 max-w-[560px] text-lg leading-8 text-[var(--muted-strong)]">{project.problem}</p>
                    <div className="mt-6 text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">Core decision</div>
                    <p className="mt-3 max-w-[480px] text-lg leading-8 text-[var(--muted-strong)]">{project.decision}</p>
                  </div>

                  <div className="rounded-[10px] border border-[var(--border)] bg-[rgba(255,255,255,0.03)] p-4">
                    <div className="mb-3 text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">Connected concepts</div>
                    <div className="flex flex-wrap gap-2">
                      {project.nodes.map((node) => (
                        <span key={node} className="rounded-[4px] border border-[rgba(56,198,233,0.28)] bg-[rgba(56,198,233,0.08)] px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-[var(--muted-strong)]">{node}</span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="relative mt-8 flex items-center justify-between gap-4 border-t border-[var(--border)] pt-6">
                  <div className="text-sm text-[var(--muted)]">{project.description}</div>
                  <Link href={`/experience/${project.slug}`} className="inline-flex items-center gap-2 text-sm font-medium text-[var(--foreground)] transition hover:text-[var(--accent)]">
                    {project.cta}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
              </motion.div>
            ))}
          </PageContainer>
        </Section>
      </main>
      <Footer />
    </>
  );
}
