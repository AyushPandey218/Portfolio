import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: site.url, lastModified, changeFrequency: 'monthly', priority: 1 },
    { url: `${site.url}/about`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${site.url}/projects`, lastModified, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${site.url}/uses`, lastModified, changeFrequency: 'yearly', priority: 0.5 },
    { url: `${site.url}/card`, lastModified, changeFrequency: 'yearly', priority: 0.4 },
    { url: `${site.url}/contact`, lastModified, changeFrequency: 'yearly', priority: 0.6 },
  ];
}
