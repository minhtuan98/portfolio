import { Home, Ship, ShieldCheck, type LucideIcon } from 'lucide-react';

type Tone = 'lime' | 'cyan' | 'violet';

const coverConfig: Record<string, { icon: LucideIcon; tone: Tone }> = {
  'risk-compliance': { icon: ShieldCheck, tone: 'cyan' },
  'global-logistics': { icon: Ship, tone: 'violet' },
  'digital-mortgage': { icon: Home, tone: 'lime' },
};

const toneStyles: Record<Tone, { gradient: string; border: string; icon: string }> = {
  lime: {
    gradient:
      'radial-gradient(circle at 18% 22%, rgba(184,239,56,0.38), transparent 55%), radial-gradient(circle at 82% 78%, rgba(184,239,56,0.16), transparent 60%)',
    border: 'rgba(184,239,56,0.28)',
    icon: 'rgba(184,239,56,0.45)',
  },
  cyan: {
    gradient:
      'radial-gradient(circle at 18% 22%, rgba(79,216,255,0.34), transparent 55%), radial-gradient(circle at 82% 78%, rgba(79,216,255,0.15), transparent 60%)',
    border: 'rgba(79,216,255,0.28)',
    icon: 'rgba(79,216,255,0.45)',
  },
  violet: {
    gradient:
      'radial-gradient(circle at 18% 22%, rgba(169,155,255,0.34), transparent 55%), radial-gradient(circle at 82% 78%, rgba(169,155,255,0.15), transparent 60%)',
    border: 'rgba(169,155,255,0.28)',
    icon: 'rgba(169,155,255,0.45)',
  },
};

export function ProjectCover({ slug, label, className = '' }: { slug: string; label: string; className?: string }) {
  const config = coverConfig[slug];
  if (!config) return null;
  const Icon = config.icon;
  const style = toneStyles[config.tone];

  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden rounded-[16px] border ${className}`}
      style={{ borderColor: style.border, background: `${style.gradient}, #0a0d12` }}
    >
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.22]" />
      <Icon className="pointer-events-none absolute -bottom-5 -right-5 h-28 w-28" style={{ color: style.icon }} strokeWidth={1} />
      <div className="relative flex h-full items-end p-4">
        <span className="data-kicker text-[rgba(255,255,255,0.6)]">{label}</span>
      </div>
    </div>
  );
}
