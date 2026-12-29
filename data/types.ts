export type TrackKey = 'web' | 'data-science' | 'ai-ml';

export interface ChapterItem {
  id: string;
  code: string;
  name: string;
  label: string;
}

export interface StudentProjectSummary {
  title: string;
  trackLabel: string;
  summary: string;
  tech: string[];
  learned: string;
  image: string;
  alt: string;
}

export interface StudentTestimonial {
  slug: string;
  name: string;
  track: string;
  trackKey: TrackKey;
  cohort: string;
  city: string;
  quote: string;
  headline: string;
  overview: string;
  duration: string;
  before: string;
  beforePoints: string[];
  during: string;
  duringPoints: string[];
  after: string;
  projects: StudentProjectSummary[];
}

export interface YoutubeCourse {
  id: string;
  trackKey: TrackKey;
  trackLabel: string;
  title: string;
  duration: string;
  href: string;
}

export interface ProjectItem {
  track: string;
  title: string;
  problem: string;
  tech: string[];
  learned: string;
  image: string;
  alt: string;
}

export interface MentorItem {
  track: string;
  icon: 'circle' | 'triangle' | 'grid';
  name: string;
  bio: string;
  focus: string;
}

export interface ProcessStage {
  code: string;
  title: string;
  body: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  date: string;
  text: string;
  track: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
