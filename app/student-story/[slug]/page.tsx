import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { STUDENT_STORIES } from '@/data/gurukul';
import { StudentStoryView } from '@/components/StudentStoryView';

export function generateStaticParams() {
  return STUDENT_STORIES.map((story) => ({
    slug: story.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const story = STUDENT_STORIES.find((item) => item.slug === slug);
  if (!story) {
    return { title: "D'Code Gurukul — Student Story" };
  }
  return {
    title: `D'Code Gurukul — ${story.track} Student Story`,
    description: story.overview,
    alternates: {
      canonical: `/student-story/${story.slug}`,
    },
    openGraph: {
      type: 'article',
      title: `D'Code Gurukul — ${story.track} Student Story`,
      description: story.overview,
      siteName: "D'Code Gurukul",
      images: [
        {
          url: '/opengraph-image',
          width: 1200,
          height: 630,
          alt: "D'Code Gurukul — Ancient Discipline Meets Modern Engineering",
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `D'Code Gurukul — ${story.track} Student Story`,
      description: story.overview,
      images: ['/twitter-image'],
    },
  };
}

export default async function StudentStorySlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = STUDENT_STORIES.find((item) => item.slug === slug);
  if (!story) {
    notFound();
  }
  return <StudentStoryView story={story} />;
}
