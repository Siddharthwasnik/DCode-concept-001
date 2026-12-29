'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { FAQS } from '@/data/faqs';

export function FaqSection() {
  const [openIds, setOpenIds] = useState<string[]>(['faq-panel-1']);

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="faq"
      className="relative border-t border-border-default py-section-lg bg-surface/90"
    >
      <div className="max-w-4xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-page-margin">
        <div className="flex flex-col gap-gutter-xs mb-gutter-xl">
          <span className="font-headline text-headline-md text-text-secondary uppercase">
            Jijnasa · Questions
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-white uppercase">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="border-t border-border-default divide-y divide-border-default">
          {FAQS.map((item) => {
            const isExpanded = openIds.includes(item.id);
            return (
              <div key={item.id} className="py-gutter-md">
                <button
                  id={`${item.id}-trigger`}
                  type="button"
                  aria-expanded={isExpanded}
                  aria-controls={item.id}
                  onClick={() => toggleItem(item.id)}
                  className="w-full flex items-center justify-between gap-gutter-md text-left py-gutter-xs focus-visible:outline focus-visible:outline-1 focus-visible:outline-border-muted cursor-pointer"
                >
                  <span className="font-title text-title-lg text-white">
                    {item.question}
                  </span>
                  {isExpanded ? (
                    <Minus className="w-5 h-5 text-border-muted shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  ) : (
                    <Plus className="w-5 h-5 text-white shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  )}
                </button>
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      id={item.id}
                      role="region"
                      aria-labelledby={`${item.id}-trigger`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pt-gutter-sm pr-gutter-xl">
                        <p className="font-body text-body-md text-on-surface-variant text-pretty">
                          {item.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
