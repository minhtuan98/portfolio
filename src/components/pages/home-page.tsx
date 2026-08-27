'use client';

import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Award, ChevronDown, Workflow } from 'lucide-react';
import { useState } from 'react';
import { AssistantLabel, StreamText } from '@/components/chat';
import { AnimatedMetric, Avatar, Button, Footer, InteractiveTag, PageContainer, Section } from '@/components/ui';
import { ProfileSignal } from '@/components/visuals/profile-signal';
import { ProjectCover } from '@/components/visuals/project-cover';
import { achievements } from '@/data/achievements';
import { certifications } from '@/data/certifications';
import { projects } from '@/data/experience';
import { approachGroups } from '@/data/skills';
import { timeline } from '@/data/timeline';

const philosophy = [
  { id: 'problem', title: 'Problem', short: 'Understand reality.', long: 'Understand the real problem before discussing solutions.' },
  { id: 'decision', title: 'Decision', short: 'Make the trade-off.', long: 'Product work is deciding what matters now, and what does not.' },
  { id: 'execution', title: 'Execution', short: 'Reduce uncertainty.', long: 'Resolve uncertainty early before it becomes delivery risk.' },
  { id: 'impact', title: 'Impact', short: 'Measure outcomes.', long: 'Shipping is output. Value is the outcome.' },
];

const path = ['Software Engineering', 'Business Analysis', 'Product Ownership', 'Product Management', 'AI Product'];

const accentKickerClasses = ['text-[var(--accent-strong)]', 'text-[var(--cyan)]', 'text-[var(--violet)]'];

const flowStages = [
  { id: 'problem', label: 'Signal' },
  { id: 'decision', label: 'Decision' },
  { id: 'execution', label: 'Action' },
  { id: 'impact', label: 'Outcome' },
];

const marqueeItems = [
  { value: '6+', label: 'Years in Product' },
  { value: '9', label: 'Cross-functional Teams' },
  { value: '5K+', label: 'Active Users' },
  { value: '40%', label: 'Adoption Growth' },
  { value: '2025', label: 'Best Project of the Year' },
  { value: 'Top 2', label: 'Techfest Vietnam 2022' },
];

export function HomePage() {
  const [active, setActive] = useState('problem');
  const activePrinciple = philosophy.find((item) => item.id === active) ?? philosophy[0];
  const [openProject, setOpenProject] = useState(projects[0]?.slug);

  return (
    <>
      <main>
        <Section>
          <PageContainer>
            <div className="grid gap-14 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
              <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-[760px]">
                <div className="mb-5 flex flex-wrap items-center gap-3">
                  <span className="ai-badge"><span className="h-2 w-2 rounded-full bg-[var(--cyan)]" /> AI Product Lens</span>
                  <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[rgba(222,235,255,0.62)]">Michael Trần / Product Manager</span>
                </div>
                <h1 className="text-balance text-[56px] font-medium leading-[0.92] tracking-[-0.08em] sm:text-[72px] lg:text-[80px]">
                  <StreamText as="span" text="Product thinking for an " className="text-white" />
                  <motion.span
                    initial={{ opacity: 0, filter: 'blur(3px)', y: 4 }}
                    animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                    transition={{ duration: 0.5, delay: 0.55 }}
                    className="gradient-text inline-block"
                  >
                    AI-native world.
                  </motion.span>
                  <span className="stream-cursor" aria-hidden="true" />
                </h1>
                <p className="mt-6 max-w-[520px] text-lg leading-8 text-[rgba(230,239,255,0.78)] sm:text-xl">
                  Turning complex business problems into clear decisions, intelligent products, and measurable outcomes.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Button href="/experience">Explore Experience</Button>
                  <Button href="/Michael-Tran-Resume.txt" variant="secondary">Download Resume</Button>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.25 }}>
                <ProfileSignal />
              </motion.div>
            </div>
          </PageContainer>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="mt-16 flex justify-center"
          >
            <div className="scroll-cue flex flex-col items-center gap-1.5 text-[var(--muted)]">
              <span className="data-kicker">Scroll</span>
              <ChevronDown className="h-4 w-4" />
            </div>
          </motion.div>
        </Section>

        <Section className="py-6 sm:py-8">
          <div className="marquee border-y border-[var(--border)] py-5">
            <div className="marquee-track">
              {[...marqueeItems, ...marqueeItems].map((item, index) => (
                <span key={index} className="mx-6 flex items-center gap-3 whitespace-nowrap text-[20px] font-medium tracking-[-0.03em] sm:text-[28px]">
                  <AnimatedMetric value={item.value} className="text-[var(--accent-strong)]" />
                  <span className="text-[var(--muted-strong)]">{item.label}</span>
                  <span className="animate-pulse text-[var(--cyan)]">✦</span>
                </span>
              ))}
            </div>
          </div>
        </Section>

        <Section className="py-8 sm:py-12">
          <PageContainer>
            <div>
              <AssistantLabel>Operating system</AssistantLabel>
              <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr]">
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.5 }}
                  className="relative overflow-hidden rounded-[20px] border border-[var(--border)] bg-[rgba(255,255,255,0.02)] p-6 sm:p-8"
                >
                  <Workflow aria-hidden="true" strokeWidth={0.75} className="pointer-events-none absolute -right-8 -top-8 h-48 w-48 text-[rgba(184,239,56,0.1)]" />
                  <h2 className="relative max-w-[320px] text-[46px] leading-[0.94] tracking-[-0.07em] sm:text-[64px]">
                    How I make <span className="gradient-text">product decisions.</span>
                  </h2>
                  <p className="relative mt-5 max-w-[300px] text-base leading-7 text-[var(--muted-strong)]">A practical loop for moving from ambiguity to outcomes.</p>
                </motion.div>
                <div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {philosophy.map((item, index) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.4, delay: index * 0.08 }}
                      >
                        <button
                          type="button"
                          onMouseEnter={() => setActive(item.id)}
                          onFocus={() => setActive(item.id)}
                          onClick={() => setActive(item.id)}
                          className={`group w-full rounded-[12px] border p-5 text-left transition hover:-translate-y-1 ${active === item.id ? 'border-[var(--accent-strong)] bg-[rgba(184,239,56,0.1)] shadow-[0_0_0_1px_rgba(184,239,56,0.2)]' : 'border-[var(--border)] bg-[rgba(255,255,255,0.03)] hover:border-[var(--border-strong)]'}`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="data-kicker">0{index + 1}</span>
                            <ArrowRight className={`h-4 w-4 transition ${active === item.id ? 'translate-x-1 text-[var(--accent-strong)]' : 'text-[var(--muted)]'}`} />
                          </div>
                          <h3 className="mt-8 text-[24px] tracking-[-0.05em]">{item.title}</h3>
                          <p className="mt-2 text-sm leading-6 text-[var(--muted-strong)]">{item.short}</p>
                        </button>
                      </motion.div>
                    ))}
                  </div>
                  <motion.div
                    key={activePrinciple.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 rounded-[12px] bg-[var(--ink-panel)] p-6 text-white sm:p-8"
                  >
                    <div className="data-kicker text-[rgba(190,211,243,0.68)]">Active principle / {activePrinciple.title}</div>
                    <div className="mt-4 max-w-[700px] text-[26px] leading-tight tracking-[-0.05em] sm:text-[36px]">{activePrinciple.long}</div>
                  </motion.div>
                </div>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-2.5 border-t border-[var(--border)] pt-6">
                {flowStages.map((stage, index) => (
                  <div key={stage.id} className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onMouseEnter={() => setActive(stage.id)}
                      onFocus={() => setActive(stage.id)}
                      onClick={() => setActive(stage.id)}
                      className={`data-kicker relative overflow-hidden rounded-full border px-3 py-1.5 transition ${
                        active === stage.id
                          ? 'border-[var(--accent-strong)] text-[var(--accent-strong)]'
                          : 'border-[var(--border)] text-[var(--muted)] hover:border-[var(--border-strong)] hover:text-[var(--muted-strong)]'
                      }`}
                    >
                      {active === stage.id && (
                        <motion.span
                          layoutId="flow-highlight"
                          className="absolute inset-0 bg-[rgba(184,239,56,0.12)]"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        />
                      )}
                      <span className="relative">{stage.label}</span>
                    </button>
                    {index < flowStages.length - 1 && <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[var(--muted)]" />}
                  </div>
                ))}
              </div>
            </div>
          </PageContainer>
        </Section>

        <Section className="py-8 sm:py-12">
          <PageContainer>
            <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
              <div>
                <AssistantLabel>Evolution of a product thinker</AssistantLabel>
                <motion.div
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.5 }}
                  className="relative max-w-[640px] overflow-hidden pl-2"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-3 -top-10 select-none font-serif text-[140px] leading-none text-[rgba(184,239,56,0.16)] sm:text-[180px]"
                  >
                    &ldquo;
                  </span>
                  <p className="relative text-[30px] leading-[1.2] tracking-[-0.03em] sm:text-[40px]">
                    Started in software engineering. The question that stuck: not <span className="text-[var(--muted-strong)]">can we build it</span>, but{' '}
                    <span className="gradient-text">what should we build.</span>
                  </p>
                </motion.div>
                <div className="relative mt-7 pb-1">
                  <motion.div
                    aria-hidden="true"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ duration: 0.9, ease: 'easeOut' }}
                    style={{ transformOrigin: 'left' }}
                    className="absolute left-0 right-0 top-[7px] h-px bg-gradient-to-r from-[var(--border-strong)] via-[var(--border-strong)] to-[var(--accent-strong)]"
                  />
                  <div className="relative flex flex-wrap gap-x-8 gap-y-5">
                    {path.map((stage, index) => {
                      const isCurrent = index === path.length - 1;
                      return (
                        <motion.div
                          key={stage}
                          initial={{ opacity: 0, y: 6 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.6 }}
                          transition={{ duration: 0.35, delay: index * 0.1 }}
                          className="flex flex-col items-start gap-2.5"
                        >
                          <span
                            className={`h-3.5 w-3.5 rounded-full border-2 ${
                              isCurrent ? 'border-[var(--accent-strong)] bg-[var(--accent)] live-dot' : 'border-[var(--border-strong)] bg-[var(--background)]'
                            }`}
                          />
                          <span className={`text-xs uppercase tracking-[0.12em] ${isCurrent ? 'text-white' : 'text-[var(--muted-strong)]'}`}>{stage}</span>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>

                <div className="relative mt-8 space-y-2 pl-6 sm:pl-8">
                  <div
                    aria-hidden="true"
                    className="absolute left-[7px] top-3 bottom-3 w-px bg-gradient-to-b from-[var(--accent-strong)] via-[var(--border-strong)] to-transparent sm:left-[9px]"
                  />
                  {timeline.map((item, index) => (
                    <Link
                      key={item.company}
                      href={`/experience/${item.slug}`}
                      className="group relative flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-[var(--border)] bg-[rgba(255,255,255,0.02)] px-5 py-3.5 transition hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute -left-6 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border-2 sm:-left-8 ${
                          index === 0 ? 'border-[var(--accent-strong)] bg-[var(--accent)]' : 'border-[var(--border-strong)] bg-[var(--background)]'
                        }`}
                      />
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <span className="text-base font-medium text-white">{item.role}</span>
                        <span className="text-sm text-[var(--muted)]">{item.company} · {item.period}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        {index === 0 && <span className="data-kicker text-[var(--accent-strong)]">Current</span>}
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--muted)] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent-strong)]" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
              <Avatar />
            </div>
          </PageContainer>
        </Section>

        <Section id="selected-work">
          <PageContainer>
            <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="relative overflow-hidden">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-2 -top-10 select-none text-[120px] font-medium leading-none tracking-[-0.06em] text-[rgba(255,255,255,0.03)] sm:-top-14 sm:text-[180px]"
                >
                  03
                </span>
                <AssistantLabel>Selected work</AssistantLabel>
                <h2 className="gradient-text relative text-[64px] leading-[0.88] tracking-[-0.06em] sm:text-[88px]">Problems worth solving.</h2>
                <p className="relative mt-4 max-w-[440px] text-base leading-7 text-[var(--muted-strong)]">
                  Three products, three industries — one question behind each: what&apos;s the smallest thing worth building first?
                </p>
              </div>
              <Link
                href="/experience"
                className="inline-flex items-center gap-2 self-start rounded-full border border-[var(--border)] bg-[rgba(255,255,255,0.03)] px-4 py-2.5 text-sm font-medium text-[var(--muted-strong)] transition hover:border-[var(--border-strong)] hover:text-white sm:self-auto"
              >
                All experience <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="border-y border-[var(--border)]">
              {projects.map((project, index) => {
                const isOpen = openProject === project.slug;
                return (
                  <motion.div
                    key={project.slug}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.45, delay: index * 0.08 }}
                    className="row-sheen border-b border-[var(--border)] last:border-b-0"
                    onMouseEnter={() => setOpenProject(project.slug)}
                    onFocus={() => setOpenProject(project.slug)}
                  >
                    <Link href={`/experience/${project.slug}`} className="group flex items-center justify-between gap-6 py-6 sm:py-8">
                      <div className="flex min-w-0 items-baseline gap-4 sm:gap-6">
                        <span className={`data-kicker shrink-0 ${accentKickerClasses[index % accentKickerClasses.length]}`}>0{index + 1}</span>
                        <h3 className={`signal-line truncate text-[24px] leading-none tracking-[-0.05em] transition-colors sm:text-[38px] ${isOpen ? 'text-white' : 'text-[var(--muted-strong)]'}`}>{project.name}</h3>
                      </div>
                      <ArrowUpRight className={`h-5 w-5 shrink-0 transition-transform ${isOpen ? '-translate-y-1 translate-x-1 text-[var(--accent-strong)]' : 'text-[var(--muted)]'}`} />
                    </Link>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: 'easeInOut' }}
                          className="overflow-hidden"
                        >
                          <div className="flex flex-wrap items-center gap-4 pb-7 pl-[44px] sm:pl-[64px]">
                            <ProjectCover slug={project.slug} label={project.label} className="h-14 w-20 shrink-0 sm:h-16 sm:w-24" />
                            <span className="text-sm text-[var(--muted-strong)]">{project.company}</span>
                            {project.tags.slice(0, 3).map((tag) => <InteractiveTag key={tag}>{tag}</InteractiveTag>)}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </PageContainer>
        </Section>

        <Section className="py-8 sm:py-12">
          <PageContainer>
            <div className="relative">
              <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-x-0 -inset-y-10 opacity-[0.14]" />
              <div className="relative">
                <AssistantLabel>Approach &amp; methods</AssistantLabel>
                <div className="grid gap-4 sm:grid-cols-3">
              {approachGroups.map((group, index) => (
                <motion.div
                  key={group.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                >
                  <div className="panel panel-hover rounded-[16px] p-5 sm:p-6">
                    <div className="flex items-center justify-between">
                      <span className="data-kicker">{group.index}</span>
                      <span className={`text-[10px] uppercase tracking-[0.18em] ${group.id === 'ai-automation' ? 'text-[var(--accent-strong)]' : 'text-[var(--muted)]'}`}>{group.label}</span>
                    </div>
                    <p className="mt-4 text-sm leading-6 text-[var(--muted-strong)]">{group.description}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {group.capabilities.map((capability) => (
                        <span key={capability} className="rounded-full border border-[var(--border)] bg-[rgba(255,255,255,0.03)] px-2.5 py-1 text-[11px] text-[var(--muted-strong)] transition group-hover:border-[var(--border-strong)]">
                          {capability}
                        </span>
                      ))}
                    </div>
                    <div className="mt-4 text-[10px] uppercase tracking-[0.12em] text-[var(--muted)]">{group.tools.join(' · ')}</div>
                  </div>
                </motion.div>
              ))}
                </div>
              </div>
            </div>
          </PageContainer>
        </Section>

        <Section id="credentials" className="py-8 sm:py-12">
          <PageContainer>
            <AssistantLabel>Recognition &amp; credentials</AssistantLabel>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.45 }}
              className="flex flex-wrap items-center gap-2"
            >
              {achievements.map((item) => (
                <span
                  key={item.title}
                  title={item.description}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(184,239,56,0.32)] bg-[rgba(184,239,56,0.08)] px-3.5 py-2 text-sm font-medium text-white transition hover:border-[rgba(184,239,56,0.5)]"
                >
                  <Award className="h-3.5 w-3.5 text-[var(--accent-strong)]" />
                  {item.title}
                </span>
              ))}
              <span className="mx-1 h-4 w-px bg-[var(--border-strong)]" aria-hidden="true" />
              {certifications.map((cert) => (
                <span
                  key={cert.name}
                  title={cert.title}
                  className={`rounded-full border px-3 py-1.5 text-xs font-medium ${cert.emphasis ? 'border-[rgba(142,130,255,0.4)] bg-[rgba(142,130,255,0.1)] text-white' : 'border-[var(--border)] bg-[rgba(255,255,255,0.03)] text-[var(--muted-strong)]'}`}
                >
                  {cert.name}
                </span>
              ))}
            </motion.div>
          </PageContainer>
        </Section>
      </main>
      <Footer />
    </>
  );
}
