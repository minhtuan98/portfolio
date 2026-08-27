import type { Metadata } from 'next';
import { ExperiencePage } from '@/components/pages/experience-page';

const description = 'Products, business problems and decisions across Risk & Compliance, Logistics and Fintech.';

export const metadata: Metadata = {
  title: 'Experience',
  description,
  openGraph: { title: 'Experience · Michael Trần', description },
};

export default function Page() {
  return <ExperiencePage />;
}
