import type { Metadata } from 'next';
import { Navbar } from '@/components/layout/navbar';
import { AuroraBackground } from '@/components/visuals/aurora-background';
import { PageTransition } from '@/components/providers/page-transition';
import { AiUiProvider } from '@/components/ai/ai-provider';
import { CommandBar } from '@/components/ai/command-bar';
import { siteName, siteUrl } from '@/lib/site';
import './globals.css';

const title = 'Michael Trần | Product Manager & AI Product';
const description =
  'Product Manager with 6+ years across product strategy, GTM and Agile delivery in risk & compliance, logistics and fintech — now focused on AI-native product thinking and measurable outcomes.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s · ${siteName}` },
  description,
  keywords: ['Product Manager', 'Product Owner', 'Business Analyst', 'AI Product Manager', 'Product Management', 'Michael Trần'],
  authors: [{ name: siteName }],
  openGraph: {
    title,
    description,
    url: siteUrl,
    type: 'website',
    locale: 'en_US',
    siteName,
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Michael Trần',
  alternateName: 'Tuan Tran Minh',
  jobTitle: 'Product Manager',
  url: siteUrl,
  email: 'mailto:minhtuantdtu@gmail.com',
  sameAs: ['https://www.linkedin.com/in/tuantran0407'],
  knowsAbout: ['Product Management', 'Product Strategy', 'AI Product Thinking', 'B2B SaaS', 'Risk & Compliance', 'Agile Delivery'],
  description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
        <AiUiProvider>
          <AuroraBackground />
          <div className="relative z-[1]">
            <Navbar />
            <PageTransition>{children}</PageTransition>
          </div>
          <CommandBar />
        </AiUiProvider>
      </body>
    </html>
  );
}
