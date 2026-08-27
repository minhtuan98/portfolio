import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/site';
import { projects } from '@/data/experience';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: siteUrl, changeFrequency: 'monthly', priority: 1 },
    { url: `${siteUrl}/experience`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/ai-lab`, changeFrequency: 'monthly', priority: 0.6 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${siteUrl}/experience/${project.slug}`,
    changeFrequency: 'yearly',
    priority: 0.7,
  }));

  return [...staticRoutes, ...projectRoutes];
}
