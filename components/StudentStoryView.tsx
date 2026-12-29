import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Check, Hammer, History, Minus } from 'lucide-react';
import type { StudentTestimonial } from '@/data/gurukul';
import { SiteFooter } from './SiteFooter';
import { StoryShell, StoryVideoPlayer } from './StudentStoryClient';
import { JoinGurukulLink } from './JoinGurukulLink';

export function StudentStoryView({ story }: { story: StudentTestimonial }) {
  return (
    <StoryShell>
      <main id="main-content" tabIndex={-1} className="pt-20 lg:pt-24 pb-section-sm lg:pb-section-lg bg-surface min-h-screen focus:outline-none">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-page-margin flex flex-col gap-gutter-xl lg:gap-gutter-2xl">
          {/* Top Back Link & Track Eyebrow */}
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm lg:gap-gutter-md border-b border-border-default pb-gutter-md lg:pb-gutter-lg">
            <Link
              href="/#testimonials"
              className="inline-flex items-center gap-gutter-xs lg:gap-gutter-sm font-label text-label-lg text-on-surface-variant hover:text-border-muted transition-colors duration-state-change focus-visible:outline focus-visible:outline-1 focus-visible:outline-border-muted"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              <span>Back to Gurukul</span>
            </Link>
            <span className="font-mono text-label-sm text-white uppercase">
              {story.track} · Student Story
            </span>
          </div>

          {/* Main Split Layout: Video on Left (Sticky on Desktop), Stacked on Mobile */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-gutter-2xl items-start">
            {/* LEFT COLUMN: Video & Student Summary */}
            <aside className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col gap-gutter-lg">
              <div className="bg-surface border border-border-muted rounded-md overflow-hidden">
                <StoryVideoPlayer duration={story.duration} />

                <div className="p-gutter-md lg:p-gutter-lg flex flex-col gap-gutter-sm lg:gap-gutter-md">
                  <div className="flex items-start justify-between gap-gutter-md">
                    <div className="flex flex-col gap-gutter-xs">
                      <h2 className="font-display text-headline-md text-white uppercase">
                        {story.name}
                      </h2>
                      <span className="font-mono text-label-sm text-on-surface-variant uppercase">
                        {story.track} · {story.cohort}
                      </span>
                    </div>
                    <span className="font-mono text-label-sm text-on-surface-variant uppercase">
                      {story.city}
                    </span>
                  </div>

                  <p className="font-body text-body-md text-on-surface-variant italic text-pretty border-l border-border-muted pl-gutter-sm lg:pl-gutter-md">
                    &ldquo;{story.quote}&rdquo;
                  </p>

                  <div className="hidden lg:flex pt-gutter-sm border-t border-white/25 items-center justify-between gap-gutter-md">
                    <span className="font-mono text-label-sm text-on-surface-variant uppercase">
                      Ready to begin?
                    </span>
                    <JoinGurukulLink
                      source="story_sidebar"
                      href="/#prashna"
                      className="inline-flex items-center gap-gutter-md bg-white text-text-inverse pl-gutter-md pr-gutter-xs py-gutter-xs rounded-sm border border-white font-label text-label-lg transition-colors duration-state-change ease-state-change hover:border-border-muted focus-visible:outline focus-visible:outline-1 focus-visible:outline-border-muted whitespace-nowrap shrink-0"
                    >
                      <span>Join Gurukul</span>
                      <span
                        className="inline-flex items-center justify-center w-7 h-7 bg-surface text-white rounded-xs"
                        aria-hidden="true"
                      >
                        <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
                      </span>
                    </JoinGurukulLink>
                  </div>
                </div>
              </div>
            </aside>

            {/* RIGHT COLUMN: Student's Experience */}
            <div className="lg:col-span-7 flex flex-col gap-gutter-xl lg:gap-gutter-2xl">
              <div className="flex flex-col gap-gutter-md">
                <span className="font-headline text-headline-md text-text-secondary uppercase">
                  Shishya Journey · {story.track}
                </span>
                <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-white uppercase text-balance">
                  {story.headline}
                </h1>
                <p className="font-body text-body-lg text-on-surface-variant text-pretty">
                  {story.overview}
                </p>
              </div>

              {/* 01. BEFORE */}
              <section
                aria-labelledby="story-before-heading"
                className="bg-surface border border-border-muted rounded-md p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-sm lg:gap-gutter-md"
              >
                <div className="flex items-center justify-between gap-gutter-md">
                  <span className="font-headline text-headline-md text-text-secondary uppercase">
                    01 · Before Gurukul
                  </span>
                  <History className="w-4 h-4 text-white" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h2
                  id="story-before-heading"
                  className="font-display text-headline-md text-white uppercase"
                >
                  Where the Journey Started
                </h2>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {story.before}
                </p>
                <ul className="flex flex-col gap-gutter-sm pt-gutter-xs border-t border-white/25">
                  {story.beforePoints.map((pt) => (
                    <li key={pt} className="flex items-start gap-gutter-sm">
                      <Minus className="w-4 h-4 text-white shrink-0 mt-1" strokeWidth={1.75} aria-hidden="true" />
                      <span className="font-body text-body-md text-on-surface-variant">
                        {pt}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* 02. DURING */}
              <section
                aria-labelledby="story-during-heading"
                className="bg-surface border border-border-muted rounded-md p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-sm lg:gap-gutter-md"
              >
                <div className="flex items-center justify-between gap-gutter-md">
                  <span className="font-headline text-headline-md text-text-secondary uppercase">
                    02 · During Gurukul
                  </span>
                  <Hammer className="w-4 h-4 text-white" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h2
                  id="story-during-heading"
                  className="font-display text-headline-md text-white uppercase"
                >
                  Daily Practice &amp; Mentorship
                </h2>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {story.during}
                </p>
                <ul className="flex flex-col gap-gutter-sm pt-gutter-xs border-t border-white/25">
                  {story.duringPoints.map((pt) => (
                    <li key={pt} className="flex items-start gap-gutter-sm">
                      <Check className="w-4 h-4 text-border-muted shrink-0 mt-1" strokeWidth={2} aria-hidden="true" />
                      <span className="font-body text-body-md text-white">
                        {pt}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* 03. AFTER */}
              <section
                aria-labelledby="story-after-heading"
                className="bg-surface border border-border-muted rounded-md p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-sm lg:gap-gutter-md"
              >
                <div className="flex items-center justify-between gap-gutter-md">
                  <span className="font-headline text-headline-md text-text-secondary uppercase">
                    03 · After Gurukul
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-white" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h2
                  id="story-after-heading"
                  className="font-display text-headline-md text-white uppercase"
                >
                  The Craft Today
                </h2>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {story.after}
                </p>
              </section>

              {/* 04. PROJECTS */}
              <section
                aria-labelledby="story-projects-heading"
                className="flex flex-col gap-gutter-lg"
              >
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-headline text-headline-md text-text-secondary uppercase">
                    04 · Projects Built
                  </span>
                  <h2
                    id="story-projects-heading"
                    className="font-display text-headline-lg-mobile lg:text-headline-lg text-white uppercase"
                  >
                    Systems Shipped in Cohort
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
                  {story.projects.map((proj) => (
                    <article
                      key={proj.trackLabel}
                      className="bg-surface border border-border-muted rounded-md overflow-hidden flex flex-col h-full"
                    >
                      <div className="aspect-video w-full overflow-hidden border-b border-border-default bg-surface">
                        <img
                          src={proj.image}
                          alt={proj.alt}
                          width={640}
                          height={360}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-gutter-md lg:p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
                        <div className="flex flex-col gap-gutter-sm">
                          <span className="font-mono text-label-sm text-on-surface-variant uppercase">
                            {proj.trackLabel}
                          </span>
                          <h3 className="font-title text-title-lg text-white">
                            {proj.title}
                          </h3>
                          <p className="font-body text-body-md text-on-surface-variant text-pretty">
                            {proj.summary}
                          </p>
                          <div className="flex flex-wrap gap-gutter-xs pt-gutter-xs">
                            {proj.tech.map((t) => (
                              <span
                                key={t}
                                className="px-gutter-sm py-gutter-xs bg-surface border border-border-default rounded-xs font-mono text-label-sm text-white"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="pt-gutter-sm border-t border-white/25 flex flex-col gap-gutter-xs">
                          <span className="font-mono text-label-sm text-white uppercase">
                            What Was Learned
                          </span>
                          <p className="font-body text-body-md text-on-surface-variant text-pretty">
                            {proj.learned}
                          </p>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              {/* Bottom Actions */}
              <div className="pt-gutter-lg lg:pt-gutter-xl border-t border-border-default flex flex-wrap items-center justify-between gap-gutter-md">
                <Link
                  href="/#testimonials"
                  className="inline-flex items-center gap-gutter-xs lg:gap-gutter-sm font-label text-label-lg text-on-surface-variant hover:text-border-muted focus-visible:outline focus-visible:outline-1 focus-visible:outline-border-muted transition-colors duration-state-change"
                >
                  <ArrowLeft className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>Back to All Stories</span>
                </Link>

                <JoinGurukulLink
                  source="story_bottom"
                  href="/#prashna"
                  className="inline-flex items-center gap-gutter-md bg-white text-text-inverse pl-gutter-md pr-gutter-xs py-gutter-xs rounded-sm border border-white font-label text-label-lg transition-colors duration-state-change ease-state-change hover:border-border-muted focus-visible:outline focus-visible:outline-1 focus-visible:outline-border-muted whitespace-nowrap shrink-0"
                >
                  <span>Join Gurukul</span>
                  <span
                    className="inline-flex items-center justify-center w-7 h-7 bg-surface text-white rounded-xs"
                    aria-hidden="true"
                  >
                    <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
                  </span>
                </JoinGurukulLink>
              </div>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter variant="story" />
    </StoryShell>
  );
}
