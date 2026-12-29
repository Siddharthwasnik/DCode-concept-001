import type { ReviewItem, StudentTestimonial } from './types';

export const STUDENT_STORIES: StudentTestimonial[] = [
  {
    slug: 'web-development',
    name: '[Student Name]',
    track: 'Web Development',
    trackKey: 'web',
    cohort: '[Cohort Placeholder]',
    city: '[City Placeholder]',
    quote: '[One-line student outcome quote placeholder.]',
    headline: '[Student Name]: From [Starting Point] to [Outcome]',
    overview:
      "[Brief two-line overview placeholder summarizing the learner's background, discipline at the gurukul, and engineering growth.]",
    duration: '[00:00]',
    before:
      "[Before placeholder — describe the student's prior background, self-study obstacles, or gaps in foundational systems understanding before joining.]",
    beforePoints: [
      '[Starting skill level / background placeholder]',
      '[Primary bottleneck before joining placeholder]',
    ],
    during:
      '[During placeholder — describe the daily build blocks, Socratic code reviews with mentors, and how the student worked through hard engineering problems.]',
    duringPoints: [
      '[Daily studio cadence & milestone placeholder]',
      '[Key turning point in code review placeholder]',
    ],
    after:
      '[After placeholder — describe what the student builds today, how their engineering judgment changed, and their advice to incoming learners.]',
    projects: [
      {
        title: '[Project Title Placeholder]',
        trackLabel: 'Project 01 · [Track]',
        summary: '[Problem & architecture summary placeholder.]',
        tech: ['[Tech 1]', '[Tech 2]', '[Tech 3]'],
        learned: '[Key engineering lesson placeholder.]',
        image: '/images/project_web.webp',
        alt: 'Monochrome circuit schematic illustration for sample web engineering project',
      },
      {
        title: '[Project Title Placeholder]',
        trackLabel: 'Project 02 · [Track]',
        summary: '[Problem & architecture summary placeholder.]',
        tech: ['[Tech 1]', '[Tech 2]', '[Tech 3]'],
        learned: '[Key engineering lesson placeholder.]',
        image: '/images/project_data.jpg',
        alt: 'Monochrome isometric data pipeline schematic illustration for sample project',
      },
    ],
  },
  {
    slug: 'data-science',
    name: '[Student Name]',
    track: 'Data Science',
    trackKey: 'data-science',
    cohort: '[Cohort Placeholder]',
    city: '[City Placeholder]',
    quote: '[One-line student outcome quote placeholder.]',
    headline: '[Student Name]: From [Starting Point] to [Outcome]',
    overview:
      "[Brief two-line overview placeholder summarizing the learner's background, discipline at the gurukul, and engineering growth.]",
    duration: '[00:00]',
    before:
      "[Before placeholder — describe the student's prior background, self-study obstacles, or gaps in foundational systems understanding before joining.]",
    beforePoints: [
      '[Starting skill level / background placeholder]',
      '[Primary bottleneck before joining placeholder]',
    ],
    during:
      '[During placeholder — describe the daily build blocks, Socratic code reviews with mentors, and how the student worked through hard engineering problems.]',
    duringPoints: [
      '[Daily studio cadence & milestone placeholder]',
      '[Key turning point in code review placeholder]',
    ],
    after:
      '[After placeholder — describe what the student builds today, how their engineering judgment changed, and their advice to incoming learners.]',
    projects: [
      {
        title: '[Project Title Placeholder]',
        trackLabel: 'Project 01 · [Track]',
        summary: '[Problem & architecture summary placeholder.]',
        tech: ['[Tech 1]', '[Tech 2]', '[Tech 3]'],
        learned: '[Key engineering lesson placeholder.]',
        image: '/images/project_data.jpg',
        alt: 'Monochrome isometric data pipeline schematic illustration for sample project',
      },
      {
        title: '[Project Title Placeholder]',
        trackLabel: 'Project 02 · [Track]',
        summary: '[Problem & architecture summary placeholder.]',
        tech: ['[Tech 1]', '[Tech 2]', '[Tech 3]'],
        learned: '[Key engineering lesson placeholder.]',
        image: '/images/project_aiml.webp',
        alt: 'Monochrome geometric lattice illustration for sample machine learning project',
      },
    ],
  },
  {
    slug: 'ai-ml',
    name: '[Student Name]',
    track: 'AI / ML',
    trackKey: 'ai-ml',
    cohort: '[Cohort Placeholder]',
    city: '[City Placeholder]',
    quote: '[One-line student outcome quote placeholder.]',
    headline: '[Student Name]: From [Starting Point] to [Outcome]',
    overview:
      "[Brief two-line overview placeholder summarizing the learner's background, discipline at the gurukul, and engineering growth.]",
    duration: '[00:00]',
    before:
      "[Before placeholder — describe the student's prior background, self-study obstacles, or gaps in foundational systems understanding before joining.]",
    beforePoints: [
      '[Starting skill level / background placeholder]',
      '[Primary bottleneck before joining placeholder]',
    ],
    during:
      '[During placeholder — describe the daily build blocks, Socratic code reviews with mentors, and how the student worked through hard engineering problems.]',
    duringPoints: [
      '[Daily studio cadence & milestone placeholder]',
      '[Key turning point in code review placeholder]',
    ],
    after:
      '[After placeholder — describe what the student builds today, how their engineering judgment changed, and their advice to incoming learners.]',
    projects: [
      {
        title: '[Project Title Placeholder]',
        trackLabel: 'Project 01 · [Track]',
        summary: '[Problem & architecture summary placeholder.]',
        tech: ['[Tech 1]', '[Tech 2]', '[Tech 3]'],
        learned: '[Key engineering lesson placeholder.]',
        image: '/images/project_aiml.webp',
        alt: 'Monochrome geometric lattice illustration for sample machine learning project',
      },
      {
        title: '[Project Title Placeholder]',
        trackLabel: 'Project 02 · [Track]',
        summary: '[Problem & architecture summary placeholder.]',
        tech: ['[Tech 1]', '[Tech 2]', '[Tech 3]'],
        learned: '[Key engineering lesson placeholder.]',
        image: '/images/project_web.webp',
        alt: 'Monochrome circuit schematic illustration for sample web engineering project',
      },
    ],
  },
];

export const GOOGLE_REVIEWS: ReviewItem[] = [
  {
    id: 'google-review-1',
    name: '[Reviewer Name]',
    date: '[Date]',
    text: '"[Google review text placeholder — authentic student review copy goes here.]"',
    track: '[Track Placeholder]',
  },
  {
    id: 'google-review-2',
    name: '[Reviewer Name]',
    date: '[Date]',
    text: '"[Google review text placeholder — authentic student review copy goes here.]"',
    track: '[Track Placeholder]',
  },
  {
    id: 'google-review-3',
    name: '[Reviewer Name]',
    date: '[Date]',
    text: '"[Google review text placeholder — authentic student review copy goes here.]"',
    track: '[Track Placeholder]',
  },
];
