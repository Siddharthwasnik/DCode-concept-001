import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { BrandWordmark } from './BrandMark';
import { SITE_CONTACT } from '@/data/site';
import { JoinGurukulLink } from './JoinGurukulLink';

interface SiteFooterProps {
  variant?: 'landing' | 'story';
}

export function SiteFooter({ variant = 'landing' }: SiteFooterProps) {
  const prefix = variant === 'story' ? '/' : '';

  return (
    <footer className="relative z-10 border-t border-border-default bg-surface py-section-sm">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-page-margin flex flex-col gap-gutter-2xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl pb-gutter-2xl border-b border-border-default">
          {/* Wordmark & Final Join Gurukul Call */}
          <div className="md:col-span-5 flex flex-col items-start gap-gutter-lg">
            <Link
              href={variant === 'story' ? '/' : '#torana'}
              className="inline-flex items-center text-white transition-colors duration-state-change focus-visible:outline focus-visible:outline-1 focus-visible:outline-border-muted"
              aria-label="D'Code Gurukul Home"
            >
              <BrandWordmark className="h-5 w-auto fill-current" />
            </Link>
            <p className="font-body text-body-md text-on-surface-variant max-w-sm text-pretty">
              Ancient gurukul discipline meets modern engineering craft. Cohorts in Web Development, Data Science, and AI/ML.
            </p>
            <JoinGurukulLink
              source="footer"
              href={`${prefix}#prashna`}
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

          {/* Navigation Links */}
          <div className="md:col-span-2 flex flex-col gap-gutter-md">
            <span className="font-headline text-headline-md text-text-secondary uppercase leading-none">
              Explore
            </span>
            <nav aria-label="Footer navigation" className="flex flex-col gap-gutter-sm">
              <Link
                href={`${prefix}#parampara`}
                className="font-label text-label-lg text-on-surface-variant hover:text-white focus-visible:outline focus-visible:outline-1 focus-visible:outline-border-muted transition-colors duration-state-change"
              >
                About
              </Link>
              <Link
                href={`${prefix}#adhikari`}
                className="font-label text-label-lg text-on-surface-variant hover:text-white focus-visible:outline focus-visible:outline-1 focus-visible:outline-border-muted transition-colors duration-state-change"
              >
                Programs
              </Link>
              <Link
                href={`${prefix}#viveka`}
                className="font-label text-label-lg text-on-surface-variant hover:text-white focus-visible:outline focus-visible:outline-1 focus-visible:outline-border-muted transition-colors duration-state-change"
              >
                Mentors
              </Link>
              <Link
                href={`${prefix}#process`}
                className="font-label text-label-lg text-on-surface-variant hover:text-white focus-visible:outline focus-visible:outline-1 focus-visible:outline-border-muted transition-colors duration-state-change"
              >
                Process
              </Link>
              {variant === 'landing' && (
                <>
                  <Link
                    href="#google-reviews"
                    className="font-label text-label-lg text-on-surface-variant hover:text-white focus-visible:outline focus-visible:outline-1 focus-visible:outline-border-muted transition-colors duration-state-change"
                  >
                    Reviews
                  </Link>
                  <Link
                    href="#faq"
                    className="font-label text-label-lg text-on-surface-variant hover:text-white focus-visible:outline focus-visible:outline-1 focus-visible:outline-border-muted transition-colors duration-state-change"
                  >
                    FAQ
                  </Link>
                </>
              )}
            </nav>
          </div>

          {/* Contact */}
          <div className="md:col-span-3 flex flex-col gap-gutter-md">
            <span className="font-headline text-headline-md text-text-secondary uppercase leading-none">
              Contact
            </span>
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-body text-body-md text-white">
                {SITE_CONTACT.email}
              </span>
              <p className="font-body text-body-md text-on-surface-variant">
                {SITE_CONTACT.location}
              </p>
              {variant === 'landing' && (
                <p className="font-mono text-mono-md text-on-surface-variant">
                  {SITE_CONTACT.hours}
                </p>
              )}
            </div>
          </div>

          {/* Socials */}
          <div className="md:col-span-2 flex flex-col gap-gutter-md">
            <span className="font-headline text-headline-md text-text-secondary uppercase leading-none">
              Socials
            </span>
            <div className="flex flex-col gap-gutter-sm">
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-on-surface-variant hover:text-border-muted focus-visible:outline focus-visible:outline-1 focus-visible:outline-border-muted transition-colors duration-state-change"
              >
                <span>YouTube</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-on-surface-variant hover:text-border-muted focus-visible:outline focus-visible:outline-1 focus-visible:outline-border-muted transition-colors duration-state-change"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-on-surface-variant hover:text-border-muted focus-visible:outline focus-visible:outline-1 focus-visible:outline-border-muted transition-colors duration-state-change"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
              </a>
              {variant === 'landing' && (
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-on-surface-variant hover:text-border-muted focus-visible:outline focus-visible:outline-1 focus-visible:outline-border-muted transition-colors duration-state-change"
                >
                  <span>X</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
          <span className="font-mono text-label-sm text-on-surface-variant uppercase">
            © 2027 D&apos;Code Gurukul · All Rights Reserved
          </span>
          <span className="font-mono text-label-sm text-on-surface-variant uppercase">
            Discipline · Inquiry · Craft
          </span>
        </div>
      </div>
    </footer>
  );
}
