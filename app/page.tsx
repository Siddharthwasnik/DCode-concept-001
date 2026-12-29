import Link from 'next/link';
import { ArrowUpRight, Check, ExternalLink, Star, User, X } from 'lucide-react';
import { ScrollSanctumShell } from '@/components/ScrollSanctumShell';
import { GiantWordmark, WireframeGlobe } from '@/components/BrandMark';
import { FreeCoursesSection } from '@/components/FreeCoursesSection';
import { LogoSliderSection } from '@/components/LogoSliderSection';
import { FaqSection } from '@/components/FaqSection';
import { PrashnaSection } from '@/components/PrashnaSection';
import { SiteFooter } from '@/components/SiteFooter';
import { TiltCard } from '@/components/TiltCard';
import { getSiteUrl } from '@/lib/siteUrl';
import { SITE_CONTACT } from '@/data/site';
import { GOOGLE_REVIEWS, STUDENT_STORIES } from '@/data/testimonials';
import { STUDENT_PROJECTS } from '@/data/projects';
import { FAQS } from '@/data/faqs';
import { MENTORS } from '@/data/mentors';
import { PROCESS_STAGES } from '@/data/process';
import {
  COMPARISON_ROWS,
  ELIGIBILITY_TABLETS,
  PILLARS,
  PROGRAMS,
  SHOULD_JOIN,
  SHOULD_NOT_JOIN,
} from '@/data/programs';

function EligibilityGlyph({ icon }: { icon: 'rect' | 'circle' | 'triangle' | 'square' }) {
  switch (icon) {
    case 'rect':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true">
          <rect x="5" y="3" width="14" height="18" rx="1" />
          <line x1="8" y1="8" x2="16" y2="8" />
          <line x1="8" y1="12" x2="14" y2="12" />
        </svg>
      );
    case 'circle':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true">
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
    case 'triangle':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true">
          <polygon points="12,3 21,19 3,19" />
        </svg>
      );
    case 'square':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" />
          <line x1="12" y1="4" x2="12" y2="20" />
        </svg>
      );
  }
}

function MentorGlyph({ icon }: { icon: 'circle' | 'triangle' | 'grid' }) {
  switch (icon) {
    case 'circle':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="4" />
        </svg>
      );
    case 'triangle':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
          <polygon points="12,3 21,19 3,19" />
          <circle cx="12" cy="14" r="2.5" />
        </svg>
      );
    case 'grid':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <line x1="12" y1="4" x2="12" y2="20" />
        </svg>
      );
  }
}

export default function HomePage() {
  const siteUrl = getSiteUrl();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'EducationalOrganization',
        '@id': siteUrl ? `${siteUrl}/#organization` : '#organization',
        name: "D'Code Gurukul",
        url: siteUrl,
        description:
          'Ancient gurukul discipline meets modern engineering craft. Cohorts in Web Development, Data Science, and AI/ML.',
        email: SITE_CONTACT.email.startsWith('[') ? undefined : SITE_CONTACT.email,
      },
      ...PROGRAMS.map((program) => ({
        '@type': 'Course',
        name: `${program.title} Cohort — D'Code Gurukul`,
        description: `${program.subtitle}. ${program.body}`,
        url: siteUrl ? `${siteUrl}/#adhikari` : undefined,
        teaches: program.modules.map((mod) => mod.name.replace(/^\d+\s*·\s*/, '')),
        provider: {
          '@type': 'EducationalOrganization',
          name: "D'Code Gurukul",
          sameAs: siteUrl,
        },
      })),
      {
        '@type': 'FAQPage',
        mainEntity: FAQS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <ScrollSanctumShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        {/* CHAPTER 01: TORANA (HERO) */}
        <section
          id="torana"
          data-chapter="torana"
          className="relative min-h-screen flex flex-col justify-between pt-24 pb-0 overflow-hidden"
        >
          {/* Center Hero Content: Wireframe Globe + Intro Copy */}
          <div className="relative z-10 max-w-2xl mx-auto px-gutter-lg pt-gutter-2xl flex flex-col items-center text-center gap-gutter-lg">
            <WireframeGlobe />
            <div className="flex flex-col gap-gutter-md max-w-md">
              <p className="font-body text-body-lg text-white text-pretty">
                We craft mastery-driven coding and engineering experiences that finally match the ambition behind them.
              </p>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                For driven builders and future founders whose craft hasn&apos;t caught up to what they want to build.
              </p>
            </div>
          </div>

          {/* Open spacer letting the 3D Torana gateway & glowing manuscript pedestal breathe */}
          <div className="relative z-10 min-h-48 lg:min-h-64 pointer-events-none" aria-hidden="true" />

          {/* Bottom Giant Wordmark: White D'CODE GURUKUL */}
          <div className="relative z-10 w-full px-3 sm:px-gutter-md lg:px-gutter-xl pt-gutter-lg pb-gutter-xs">
            <h1 className="w-full">
              <span className="sr-only">
                D&apos;Code Gurukul — Ancient Discipline Meets Modern Engineering
              </span>
              <GiantWordmark decorative />
            </h1>
          </div>
        </section>

        {/* SECTION A: STUDENT TESTIMONIALS */}
        <section
          id="testimonials"
          className="relative border-t border-border-default py-section-sm bg-surface/88"
        >
          <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-page-margin">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-headline text-headline-md text-text-secondary uppercase">
                  Shishya Voices · Stories
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-white uppercase">
                  From the Gurukul
                </h2>
              </div>
              <span className="font-mono text-mono-md text-on-surface-variant">
                [Placeholder student stories]
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
              {STUDENT_STORIES.map((story) => (
                <TiltCard key={story.slug} className="h-full">
                  <Link
                    href={`/student-story/${story.slug}`}
                    className="h-full bg-surface border border-border-muted rounded-sm p-gutter-md flex items-start gap-gutter-md transition-colors duration-state-change ease-state-change hover:border-white focus-visible:outline focus-visible:outline-1 focus-visible:outline-border-muted"
                  >
                    <div
                      className="w-16 h-20 shrink-0 bg-surface border border-border-default rounded-xs flex flex-col items-center justify-center gap-gutter-xs text-on-surface-variant"
                      aria-hidden="true"
                    >
                      <User className="w-5 h-5" strokeWidth={1.5} />
                      <span className="font-mono text-label-sm uppercase">Photo</span>
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-between gap-gutter-sm h-full">
                      <div className="flex flex-col gap-gutter-xs">
                        <div className="flex items-center justify-between gap-gutter-xs">
                          <h3 className="font-title text-title-lg text-white">
                            {story.name}
                          </h3>
                          <ExternalLink className="w-4 h-4 text-border-muted shrink-0" strokeWidth={1.75} aria-hidden="true" />
                        </div>
                        <span className="font-mono text-label-sm text-on-surface-variant uppercase">
                          {story.track}
                        </span>
                      </div>
                      <p className="font-body text-body-md text-on-surface-variant text-pretty">
                        &ldquo;{story.quote}&rdquo;
                      </p>
                    </div>
                  </Link>
                </TiltCard>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION B: FREE YOUTUBE COURSES */}
        <FreeCoursesSection />

        {/* CHAPTER 02: PARAMPARA (ABOUT / LINEAGE) */}
        <section
          id="parampara"
          data-chapter="parampara"
          className="relative border-t border-border-default py-section-lg bg-surface/80"
        >
          <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-page-margin">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-start">
              <div className="lg:col-span-5 flex flex-col gap-gutter-md">
                <span className="font-headline text-headline-md text-text-secondary uppercase">
                  02 Parampara · Lineage
                </span>
                <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-white uppercase text-balance">
                  Ancient Discipline. Modern Systems.
                </h2>
              </div>

              <div className="lg:col-span-7 flex flex-col gap-gutter-lg max-w-prose">
                <p className="font-body text-body-lg text-white text-pretty">
                  In the classical gurukul, knowledge was never mass-produced. Shishyas lived close to the craft, questioned every assumption with their acharya, and practiced until theory became instinct.
                </p>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  D&apos;Code Gurukul brings that rigor to Web Engineering, Data Science, and AI/ML. [Cohort size placeholder], replacing passive lecture playlists with architectural reviews, live debugging, and first-principles system design.
                </p>
              </div>
            </div>

            {/* 3 Pillars Grid */}
            <div className="mt-gutter-2xl grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
              {PILLARS.map((pillar) => (
                <article
                  key={pillar.index}
                  className="h-full bg-surface/94 border border-border-muted rounded-sm p-gutter-lg flex flex-col gap-gutter-md"
                >
                  <header className="flex flex-col gap-gutter-xs">
                    <span className="font-mono text-label-sm text-on-surface-variant uppercase">
                      {pillar.index}
                    </span>
                    <h3 className="font-title text-title-lg text-white">
                      {pillar.title}
                    </h3>
                    <p className="font-body text-body-md text-on-surface-variant">
                      {pillar.subtitle}
                    </p>
                  </header>
                  <div>
                    <p className="font-body text-body-md text-on-surface-variant text-pretty">
                      {pillar.body}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION A2: WHO IS DCG FOR? (STONE-TABLET CARDS) */}
        <section
          id="who-is-dcg-for"
          className="relative border-t border-border-default py-section-sm bg-surface/88"
        >
          <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-page-margin">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-headline text-headline-md text-text-secondary uppercase">
                  Adhikari · Eligibility
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-white uppercase">
                  Who is DCG for?
                </h2>
              </div>
              <p className="font-body text-body-md text-on-surface-variant max-w-md text-pretty">
                Four archetypes of builders who thrive under structured gurukul discipline.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
              {ELIGIBILITY_TABLETS.map((item) => (
                <TiltCard key={item.tablet} className="h-full">
                  <article className="h-full bg-surface/94 border border-border-muted rounded-xs pt-gutter-lg pb-gutter-xl px-gutter-lg flex flex-col justify-between gap-gutter-lg relative transition-colors duration-state-change hover:border-white">
                    <div className="flex flex-col gap-gutter-md">
                      <div className="flex items-center justify-between border-b border-white/25 pb-gutter-sm">
                        <span className="font-mono text-label-sm text-white uppercase">
                          {item.tablet}
                        </span>
                        <EligibilityGlyph icon={item.icon} />
                      </div>
                      <h3 className="font-title text-title-lg text-white">
                        {item.title}
                      </h3>
                      <p className="font-body text-body-md text-on-surface-variant text-pretty">
                        {item.body}
                      </p>
                    </div>
                    <span className="font-mono text-label-sm text-on-surface-variant uppercase pt-gutter-sm border-t border-white/25">
                      {item.tracks}
                    </span>
                  </article>
                </TiltCard>
              ))}
            </div>
          </div>
        </section>

        {/* CHAPTER 03: ADHIKARI (PROGRAMS) */}
        <section
          id="adhikari"
          data-chapter="adhikari"
          className="relative border-t border-border-default py-section-lg bg-surface/80"
        >
          <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-page-margin">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg mb-gutter-2xl">
              <div className="flex flex-col gap-gutter-md">
                <span className="font-headline text-headline-md text-text-secondary uppercase">
                  03 Adhikari · Programs
                </span>
                <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-white uppercase text-balance">
                  Three Disciplines of Mastery
                </h2>
              </div>
              <p className="font-body text-body-md text-on-surface-variant max-w-md text-pretty">
                Each track is an immersive, mentor-led residency designed to take committed builders from fundamentals to architectural fluency.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
              {PROGRAMS.map((program) => (
                <TiltCard key={program.title} className="h-full">
                  <article className="h-full bg-surface/94 border border-border-muted rounded-sm p-gutter-lg flex flex-col justify-between gap-gutter-xl transition-colors duration-state-change hover:border-white">
                    <div className="flex flex-col gap-gutter-lg">
                      <header className="flex flex-col gap-gutter-xs">
                        <span className="font-mono text-label-sm text-on-surface-variant uppercase">
                          {program.kicker}
                        </span>
                        <h3 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-white uppercase">
                          {program.title}
                        </h3>
                        <p className="font-body text-body-md text-on-surface-variant">
                          {program.subtitle}
                        </p>
                      </header>
                      <p className="font-body text-body-md text-on-surface-variant text-pretty">
                        {program.body}
                      </p>
                      <ul className="flex flex-col gap-gutter-sm border-t border-white/25 pt-gutter-md">
                        {program.modules.map((mod) => (
                          <li
                            key={mod.name}
                            className="flex items-center justify-between gap-gutter-sm font-mono text-mono-md text-white"
                          >
                            <span>{mod.name}</span>
                            <span className="font-mono text-label-sm text-on-surface-variant whitespace-nowrap shrink-0 tabular-nums">
                              {mod.weeks}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <footer className="pt-gutter-md border-t border-white/25 flex items-center justify-between">
                      <span className="font-mono text-mono-md text-on-surface-variant">
                        {program.seats}
                      </span>
                      <a
                        href="#prashna"
                        className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-white hover:text-border-muted focus-visible:outline focus-visible:outline-1 focus-visible:outline-border-muted transition-colors duration-state-change whitespace-nowrap shrink-0"
                      >
                        <span>Request Syllabus</span>
                        <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                      </a>
                    </footer>
                  </article>
                </TiltCard>
              ))}
            </div>
          </div>
        </section>

        {/* CHAPTER 04: VIVEKA (MENTORS & PROCESS) */}
        <section
          id="viveka"
          data-chapter="viveka"
          className="relative border-t border-border-default py-section-lg bg-surface/82"
        >
          <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-page-margin">
            {/* Mentors Subsection */}
            <div className="flex flex-col gap-gutter-md mb-gutter-2xl">
              <span className="font-headline text-headline-md text-text-secondary uppercase">
                04 Viveka · Acharyas
              </span>
              <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-white uppercase text-balance">
                Guided by Practicing Architects
              </h2>
              <p className="font-body text-body-md text-on-surface-variant max-w-xl text-pretty">
                [Add verified mentor philosophy and practicing architect profiles in data/mentors.ts.]
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch mb-section-sm">
              {MENTORS.map((mentor) => (
                <article
                  key={mentor.track}
                  className="h-full bg-surface/94 border border-border-muted rounded-sm p-gutter-lg flex flex-col justify-between gap-gutter-lg"
                >
                  <div className="flex flex-col gap-gutter-sm">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-label-sm text-on-surface-variant uppercase">
                        {mentor.track}
                      </span>
                      <MentorGlyph icon={mentor.icon} />
                    </div>
                    <h3 className="font-title text-title-lg text-white">
                      {mentor.name}
                    </h3>
                    <p className="font-body text-body-md text-on-surface-variant">
                      {mentor.bio}
                    </p>
                  </div>
                  <div className="pt-gutter-md border-t border-white/25">
                    <span className="font-mono text-mono-md text-on-surface-variant">
                      {mentor.focus}
                    </span>
                  </div>
                </article>
              ))}
            </div>

            {/* Process Subsection */}
            <div id="process" className="border-t border-border-default pt-section-sm">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md mb-gutter-xl">
                <div>
                  <span className="font-headline text-headline-md text-text-secondary uppercase">
                    The Gurukul Method
                  </span>
                  <h3 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-white uppercase mt-gutter-xs">
                    Four Stages of Initiation
                  </h3>
                </div>
                <span className="font-mono text-mono-md text-on-surface-variant">
                  [Program Duration Placeholder]
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
                {PROCESS_STAGES.map((stage) => (
                  <div
                    key={stage.code}
                    className="border-t border-border-default pt-gutter-md flex flex-col gap-gutter-sm"
                  >
                    <span className="font-mono text-label-sm text-on-surface-variant uppercase">
                      {stage.code}
                    </span>
                    <h4 className="font-title text-title-lg text-white">
                      {stage.title}
                    </h4>
                    <p className="font-body text-body-md text-on-surface-variant text-pretty">
                      {stage.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION B: PROJECTS THAT HELPED OUR STUDENTS */}
        <section
          id="student-projects"
          className="relative border-t border-border-default py-section-lg bg-surface/88"
        >
          <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-page-margin">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg mb-gutter-2xl">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-headline text-headline-md text-text-secondary uppercase">
                  Kriya · Proof of Work
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-white uppercase">
                  Projects That Helped Our Students
                </h2>
              </div>
              <p className="font-body text-body-md text-on-surface-variant max-w-md text-pretty">
                [Sample project slots — replace with verified student builds and outcomes in data/projects.ts.]
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
              {STUDENT_PROJECTS.map((project) => (
                <TiltCard key={project.title} className="h-full">
                  <article className="h-full bg-surface border border-border-muted rounded-sm overflow-hidden flex flex-col justify-between transition-colors duration-state-change hover:border-white">
                    <div>
                      <img
                        src={project.image}
                        alt={project.alt}
                        width={640}
                        height={360}
                        loading="lazy"
                        decoding="async"
                        className="w-full aspect-video object-cover border-b border-border-default"
                      />
                      <div className="p-gutter-lg flex flex-col gap-gutter-md">
                        <div className="flex flex-col gap-gutter-xs">
                          <span className="font-mono text-label-sm text-on-surface-variant uppercase">
                            {project.track}
                          </span>
                          <h3 className="font-title text-title-lg text-white">
                            {project.title}
                          </h3>
                        </div>
                        <div className="flex flex-col gap-gutter-xs">
                          <span className="font-mono text-label-sm text-white uppercase">
                            Problem
                          </span>
                          <p className="font-body text-body-md text-on-surface-variant text-pretty">
                            {project.problem}
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-gutter-xs">
                          {project.tech.map((item) => (
                            <span
                              key={item}
                              className="font-mono text-label-sm text-white bg-surface px-gutter-sm py-gutter-xs rounded-xs border border-border-default"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <footer className="px-gutter-lg pb-gutter-lg pt-gutter-md border-t border-white/25">
                      <span className="font-mono text-label-sm text-white uppercase block mb-gutter-xs">
                        What the student learned
                      </span>
                      <p className="font-body text-body-md text-on-surface-variant text-pretty">
                        {project.learned}
                      </p>
                    </footer>
                  </article>
                </TiltCard>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION C: WHY YOU SHOULD JOIN / WHY YOU SHOULDN'T */}
        <section
          id="why-join"
          className="relative border-t border-border-default py-section-sm bg-surface/90"
        >
          <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-page-margin">
            <div className="flex flex-col gap-gutter-xs mb-gutter-xl">
              <span className="font-headline text-headline-md text-text-secondary uppercase">
                Satya · Honest Fit
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-white uppercase">
                Why You Should Join — And Why You Shouldn&apos;t
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
              <div className="h-full bg-surface border border-border-muted rounded-sm p-gutter-xl flex flex-col gap-gutter-lg">
                <div className="flex items-center justify-between border-b border-white/25 pb-gutter-md">
                  <h3 className="font-title text-title-lg text-white">
                    Why you should join
                  </h3>
                  <span className="font-mono text-label-sm text-border-muted uppercase">
                    Aligned
                  </span>
                </div>
                <ul className="flex flex-col gap-gutter-md">
                  {SHOULD_JOIN.map((line) => (
                    <li key={line} className="flex items-start gap-gutter-sm">
                      <Check
                        className="w-4 h-4 text-border-muted shrink-0 mt-1"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <p className="font-body text-body-md text-white text-pretty">
                        {line}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="h-full bg-surface border border-border-default rounded-sm p-gutter-xl flex flex-col gap-gutter-lg">
                <div className="flex items-center justify-between border-b border-white/25 pb-gutter-md">
                  <h3 className="font-title text-title-lg text-white">
                    Why you shouldn&apos;t
                  </h3>
                  <span className="font-mono text-label-sm text-on-surface-variant uppercase">
                    Not a Fit
                  </span>
                </div>
                <ul className="flex flex-col gap-gutter-md">
                  {SHOULD_NOT_JOIN.map((line) => (
                    <li key={line} className="flex items-start gap-gutter-sm">
                      <X
                        className="w-4 h-4 text-on-surface-variant shrink-0 mt-1"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <p className="font-body text-body-md text-on-surface-variant text-pretty">
                        {line}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION D: COMPANY LOGO SLIDER (TOOLS WE LEARN) */}
        <LogoSliderSection />

        {/* SECTION E: HOW WE DIFFER (COMPARISON TABLE) */}
        <section
          id="how-we-differ"
          className="relative border-t border-border-default py-section-lg bg-surface/90"
        >
          <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-page-margin">
            <div className="flex flex-col gap-gutter-xs mb-gutter-xl">
              <span className="font-headline text-headline-md text-text-secondary uppercase">
                Viveka · Comparison
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-white uppercase">
                How We Differ
              </h2>
            </div>

            <p className="md:hidden font-mono text-label-sm text-on-surface-variant uppercase mb-gutter-sm">
              Swipe horizontally to compare &rarr;
            </p>
            <div className="overflow-x-auto border border-border-default rounded-sm bg-surface">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border-default">
                    <th scope="col" className="py-gutter-md px-gutter-lg font-mono text-label-sm text-on-surface-variant uppercase">
                      Dimension
                    </th>
                    <th scope="col" className="py-gutter-md px-gutter-lg font-headline text-headline-md text-text-secondary uppercase">
                      D&apos;Code Gurukul (DCG)
                    </th>
                    <th scope="col" className="py-gutter-md px-gutter-lg font-mono text-label-sm text-on-surface-variant uppercase">
                      Typical Coaching
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/25">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.dimension}>
                      <td className="py-gutter-md px-gutter-lg font-title text-title-lg text-white whitespace-nowrap">
                        {row.dimension}
                      </td>
                      <td className="py-gutter-md px-gutter-lg font-body text-body-md text-white">
                        {row.dcg}
                      </td>
                      <td className="py-gutter-md px-gutter-lg font-body text-body-md text-on-surface-variant">
                        {row.typical}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* SECTION A3: GOOGLE REVIEWS (PLACEHOLDERS ONLY) */}
        <section
          id="google-reviews"
          className="relative border-t border-border-default py-section-sm bg-surface/88"
        >
          <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-page-margin">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg mb-gutter-xl pb-gutter-lg border-b border-border-default">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-headline text-headline-md text-text-secondary uppercase">
                  Verified Feedback · Google
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-white uppercase">
                  Google Reviews
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-lg bg-surface border border-border-muted rounded-sm px-gutter-lg py-gutter-md">
                <div className="flex items-center gap-gutter-sm">
                  <span className="font-headline text-headline-md text-white tabular-nums">
                    [0.0]
                  </span>
                  <div className="flex items-center gap-gutter-xs text-white" aria-label="Placeholder star rating">
                    {[0, 1, 2, 3, 4].map((idx) => (
                      <Star
                        key={idx}
                        className="w-4 h-4 fill-white text-white"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>
                <span className="font-mono text-mono-md text-on-surface-variant">
                  [000+ Reviews Placeholder]
                </span>
                <a
                  href="#google-reviews"
                  aria-label="Google reviews link placeholder"
                  title="[Google Reviews URL placeholder]"
                  className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-white hover:text-border-muted focus-visible:outline focus-visible:outline-1 focus-visible:outline-border-muted transition-colors duration-state-change whitespace-nowrap shrink-0"
                >
                  <span>Read on Google</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
              {GOOGLE_REVIEWS.map((review) => (
                <article
                  key={review.id}
                  id={review.id}
                  className="h-full bg-surface border border-border-muted rounded-sm p-gutter-lg flex flex-col justify-between gap-gutter-lg"
                >
                  <div className="flex flex-col gap-gutter-md">
                    <div className="flex items-center justify-between">
                      <span className="font-title text-title-lg text-white">
                        {review.name}
                      </span>
                      <span className="font-mono text-label-sm text-on-surface-variant uppercase">
                        {review.date}
                      </span>
                    </div>
                    <div className="flex items-center gap-gutter-xs text-white" aria-hidden="true">
                      {[0, 1, 2, 3, 4].map((idx) => (
                        <Star
                          key={idx}
                          className="w-3.5 h-3.5 fill-white text-white"
                        />
                      ))}
                    </div>
                    <p className="font-body text-body-md text-on-surface-variant text-pretty">
                      {review.text}
                    </p>
                  </div>
                  <footer className="pt-gutter-md border-t border-white/25 flex items-center justify-between">
                    <span className="font-mono text-label-sm text-on-surface-variant uppercase">
                      {review.track}
                    </span>
                    <a
                      href={`#${review.id}`}
                      aria-label={`Review link placeholder for ${review.name}`}
                      title="[Google review URL placeholder]"
                      className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-white hover:text-border-muted focus-visible:outline focus-visible:outline-1 focus-visible:outline-border-muted transition-colors duration-state-change whitespace-nowrap shrink-0"
                    >
                      <span>Read on Google</span>
                      <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                    </a>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION B2: FAQ ACCORDION */}
        <FaqSection />

        {/* CHAPTER 05: PRASHNA (JOIN GURUKUL / INQUIRY) */}
        <PrashnaSection />
      </main>

      <SiteFooter variant="landing" />
    </ScrollSanctumShell>
  );
}
