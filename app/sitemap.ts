import type { MetadataRoute } from 'next';
import { STUDENT_STORIES } from '@/data/testimonials';
import { getSitemapBaseUrl } from '@/lib/siteUrl';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSitemapBaseUrl();
  const lastModified = new Date();

  const storyRoutes: MetadataRoute.Sitemap = STUDENT_STORIES.map((story) => ({
    url: `${baseUrl}/student-story/${story.slug}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
    },
    ...storyRoutes,
  ];
}
