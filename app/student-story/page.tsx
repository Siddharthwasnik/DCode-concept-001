import type { Metadata } from 'next';
import { STUDENT_STORIES } from '@/data/gurukul';
import { StudentStoryView } from '@/components/StudentStoryView';

const firstStory = STUDENT_STORIES[0];

export const metadata: Metadata = {
  title: `D'Code Gurukul — ${firstStory.track} Student Story`,
  description: firstStory.overview,
  alternates: {
    canonical: `/student-story/${firstStory.slug}`,
  },
  openGraph: {
    type: 'article',
    title: `D'Code Gurukul — ${firstStory.track} Student Story`,
    description: firstStory.overview,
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
    title: `D'Code Gurukul — ${firstStory.track} Student Story`,
    description: firstStory.overview,
    images: ['/twitter-image'],
  },
};

export default function StudentStoryIndexPage() {
  return <StudentStoryView story={STUDENT_STORIES[0]} />;
}
