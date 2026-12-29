'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, BookOpen, Check, X } from 'lucide-react';
import { SITE_CONTACT } from '@/data/site';
import { trackEvent, trackJoinClick } from '@/lib/analytics';

export function PrashnaSection() {
  const [statusMessage, setStatusMessage] = useState(SITE_CONTACT.cohortNotice);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    track: 'Web Development',
    note: '',
  });
  const [formError, setFormError] = useState('');
  const modalRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isModalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const previousFocus = document.activeElement as HTMLElement | null;
    const panel = modalRef.current;

    // Move focus to the first interactive element inside the dialog after mount
    const raf = window.requestAnimationFrame(() => {
      const firstFocusable = modalRef.current?.querySelector<HTMLElement>(
        'input:not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      firstFocusable?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsModalOpen(false);
        return;
      }
      if (e.key === 'Tab' && modalRef.current) {
        const focusables = Array.from(
          modalRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.cancelAnimationFrame(raf);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      // Restore focus back to the trigger button or prior element
      (triggerRef.current ?? previousFocus)?.focus?.();
      void panel;
    };
  }, [isModalOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.includes('@')) {
      setFormError('Please enter your name and a valid email address.');
      return;
    }
    setFormError('');
    setSubmitted(true);
    trackEvent('join_form_submit', { track: formState.track });
    setStatusMessage(
      `Application received for ${formState.track} · Diagnostic invite dispatched.`
    );
  };

  return (
    <section
      id="prashna"
      data-chapter="prashna"
      className="relative border-t border-border-default py-section-lg bg-surface/72 overflow-hidden"
    >
      {/* Subtle Concentric Temple Geometry SVG */}
      <svg
        viewBox="0 0 800 400"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl text-white opacity-12"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.75"
        aria-hidden="true"
      >
        <circle cx="400" cy="200" r="180" />
        <circle cx="400" cy="200" r="130" />
        <circle cx="400" cy="200" r="80" />
        <line x1="160" y1="200" x2="640" y2="200" />
        <line x1="400" y1="10" x2="400" y2="390" />
      </svg>

      <div className="relative z-10 max-w-3xl mx-auto px-gutter-md sm:px-gutter-lg text-center flex flex-col items-center gap-gutter-lg">
        <span className="font-headline text-headline-md text-text-secondary uppercase">
          05 Prashna · Admissions
        </span>

        <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-white uppercase text-balance">
          Step Across the Threshold
        </h2>

        <p className="font-body text-body-lg text-on-surface-variant max-w-xl text-pretty">
          Applications are open across Web Development, Data Science, and AI/ML. [Cohort size and start date placeholder.]
        </p>

        <div className="flex flex-wrap items-center justify-center gap-gutter-md pt-gutter-sm">
          <button
            ref={triggerRef}
            type="button"
            onClick={() => {
              trackJoinClick('prashna_apply');
              setStatusMessage(
                'Cohort V Application Portal · Seats allocated by diagnostic interview.'
              );
              setSubmitted(false);
              setFormError('');
              setIsModalOpen(true);
            }}
            className="inline-flex items-center gap-gutter-md bg-white text-text-inverse pl-gutter-md pr-gutter-xs py-gutter-xs rounded-sm border border-white font-label text-label-lg transition-colors duration-state-change ease-state-change hover:border-border-muted focus-visible:outline focus-visible:outline-1 focus-visible:outline-border-muted cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Apply for Cohort V</span>
            <span
              className="inline-flex items-center justify-center w-7 h-7 bg-surface text-white rounded-xs"
              aria-hidden="true"
            >
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setStatusMessage(
                '[Prospectus Placeholder] — PDF link will be attached once provided.'
              );
            }}
            className="inline-flex items-center gap-gutter-sm bg-transparent text-white border border-border-default px-gutter-lg py-gutter-sm rounded-sm font-label text-label-lg transition-colors duration-state-change ease-state-change hover:border-border-muted hover:text-border-muted focus-visible:outline focus-visible:outline-1 focus-visible:outline-border-muted cursor-pointer whitespace-nowrap shrink-0"
          >
            <BookOpen className="w-4 h-4 text-white" strokeWidth={1.75} aria-hidden="true" />
            <span>Download Prospectus</span>
          </button>
        </div>

        <p className="font-mono text-mono-md text-on-surface-variant pt-gutter-sm">
          {statusMessage}
        </p>
      </div>

      {/* Framer Motion Application Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-surface/90 p-gutter-md overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cohort-apply-title"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setIsModalOpen(false);
              }
            }}
          >
            <motion.div
              ref={modalRef}
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-surface border border-border-muted rounded-md p-gutter-lg sm:p-gutter-xl text-left"
            >
              <div className="flex items-start justify-between gap-gutter-md pb-gutter-md border-b border-border-default">
                <div>
                  <span className="font-headline text-headline-md text-text-secondary uppercase">
                    Cohort V · Inquiry
                  </span>
                  <h3
                    id="cohort-apply-title"
                    className="font-display text-headline-md text-white uppercase mt-gutter-xs"
                  >
                    Request Diagnostic Conversation
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  aria-label="Close application modal"
                  className="inline-flex items-center justify-center w-9 h-9 border border-border-default rounded-sm text-white hover:border-border-muted hover:text-border-muted focus-visible:outline focus-visible:outline-1 focus-visible:outline-border-muted cursor-pointer"
                >
                  <X className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>

              {submitted ? (
                <div className="py-gutter-xl flex flex-col items-start gap-gutter-md">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-border-muted text-border-muted">
                    <Check className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <h4 className="font-title text-title-lg text-white">
                    Inquiry Logged
                  </h4>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    Thank you, {formState.name}. Our admissions desk will reach out to{' '}
                    <span className="text-white">{formState.email}</span> to schedule
                    your diagnostic conversation for the {formState.track} track.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="mt-gutter-sm inline-flex items-center gap-gutter-sm bg-white text-text-inverse border border-white px-gutter-lg py-gutter-xs rounded-sm font-label text-label-lg hover:border-border-muted focus-visible:outline focus-visible:outline-1 focus-visible:outline-border-muted transition-colors cursor-pointer"
                  >
                    Return to Gurukul
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="pt-gutter-lg flex flex-col gap-gutter-md">
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-mono text-label-sm text-on-surface-variant uppercase">
                      Full Name
                    </span>
                    <input
                      type="text"
                      aria-invalid={Boolean(formError && !formState.name.trim()) || undefined}
                      aria-describedby={formError ? 'cohort-form-error' : undefined}
                      value={formState.name}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, name: e.target.value }))
                      }
                      placeholder="Your name"
                      className="bg-surface border border-border-default rounded-sm px-gutter-md py-gutter-sm font-body text-body-md text-white focus:outline-none focus:border-border-muted"
                    />
                  </label>
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-mono text-label-sm text-on-surface-variant uppercase">
                      Email Address
                    </span>
                    <input
                      type="email"
                      aria-invalid={Boolean(formError && !formState.email.includes('@')) || undefined}
                      aria-describedby={formError ? 'cohort-form-error' : undefined}
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, email: e.target.value }))
                      }
                      placeholder="you@domain.com"
                      className="bg-surface border border-border-default rounded-sm px-gutter-md py-gutter-sm font-body text-body-md text-white focus:outline-none focus:border-border-muted"
                    />
                  </label>
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-mono text-label-sm text-on-surface-variant uppercase">
                      Discipline Track
                    </span>
                    <select
                      value={formState.track}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, track: e.target.value }))
                      }
                      className="bg-surface border border-border-default rounded-sm px-gutter-md py-gutter-sm font-body text-body-md text-white focus:outline-none focus:border-border-muted [color-scheme:dark]"
                    >
                      <option className="bg-surface text-white" value="Web Development">
                        Web Development
                      </option>
                      <option className="bg-surface text-white" value="Data Science">
                        Data Science
                      </option>
                      <option className="bg-surface text-white" value="AI & Machine Learning">
                        AI &amp; Machine Learning
                      </option>
                    </select>
                  </label>
                  <label className="flex flex-col gap-gutter-xs">
                    <span className="font-mono text-label-sm text-on-surface-variant uppercase">
                      What are you building? (Optional)
                    </span>
                    <textarea
                      rows={3}
                      value={formState.note}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, note: e.target.value }))
                      }
                      placeholder="Brief background or engineering goal"
                      className="bg-surface border border-border-default rounded-sm px-gutter-md py-gutter-sm font-body text-body-md text-white focus:outline-none focus:border-border-muted resize-none"
                    />
                  </label>

                  {formError && (
                    <p
                      id="cohort-form-error"
                      role="alert"
                      className="font-mono text-mono-md text-white border-l-2 border-border-muted pl-gutter-sm"
                    >
                      {formError}
                    </p>
                  )}

                  <div className="pt-gutter-xs flex items-center justify-end gap-gutter-sm">
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(false)}
                      className="px-gutter-md py-gutter-xs border border-border-default rounded-sm font-label text-label-lg text-white hover:border-border-muted hover:text-border-muted focus-visible:outline focus-visible:outline-1 focus-visible:outline-border-muted cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-gutter-sm bg-white text-text-inverse border border-white px-gutter-lg py-gutter-xs rounded-sm font-label text-label-lg hover:border-border-muted focus-visible:outline focus-visible:outline-1 focus-visible:outline-border-muted transition-colors cursor-pointer"
                    >
                      Submit Inquiry
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
