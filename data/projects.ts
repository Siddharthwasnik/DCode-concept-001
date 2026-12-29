import type { ProjectItem } from './types';

export const STUDENT_PROJECTS: ProjectItem[] = [
  {
    track: 'Web Engineering · [Sample Track Project]',
    title: '[Web Project Title Placeholder]',
    problem:
      '[Describe the real architectural problem solved by this student project — e.g., background queue reliability or API scaling.]',
    tech: ['[Tech 1]', '[Tech 2]', '[Tech 3]', '[Tech 4]'],
    learned:
      '[Replace with verified lessons learned from the student build and code review.]',
    image: '/images/project_web.webp',
    alt: 'Monochrome circuit schematic representing a distributed web architecture project',
  },
  {
    track: 'Data Science · [Sample Track Project]',
    title: '[Data Science Project Title Placeholder]',
    problem:
      '[Describe the analytical bottleneck or data quality problem addressed by this project.]',
    tech: ['[Tech 1]', '[Tech 2]', '[Tech 3]', '[Tech 4]'],
    learned:
      '[Replace with verified lessons learned in modeling, pipelines, or data contracts.]',
    image: '/images/project_data.jpg',
    alt: 'Monochrome isometric data warehouse lineage schematic',
  },
  {
    track: 'AI & Machine Learning · [Sample Track Project]',
    title: '[AI / ML Project Title Placeholder]',
    problem:
      '[Describe the retrieval, evaluation, or inference problem tackled by this project.]',
    tech: ['[Tech 1]', '[Tech 2]', '[Tech 3]', '[Tech 4]'],
    learned:
      '[Replace with verified lessons learned in model evaluation, fine-tuning, or serving.]',
    image: '/images/project_aiml.webp',
    alt: 'Monochrome geometric lattice representing a machine learning attention matrix',
  },
];
