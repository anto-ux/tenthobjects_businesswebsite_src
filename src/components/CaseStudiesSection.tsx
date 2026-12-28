import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  CASE_STUDIES,
  type CaseStudy,
  type CaseStudyCategory,
} from '../data/tenthObjectsData';
import { PortfolioVisual } from './PortfolioVisual';

interface CaseStudiesSectionProps {
  onSelectStudy: (study: CaseStudy) => void;
}

const FILTER_TABS: { id: CaseStudyCategory; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'private-ai', label: 'Private AI' },
  { id: 'agents', label: 'AI Engineering' },
  { id: 'fullstack', label: 'Full-Stack + AI Data' },
];

export function CaseStudiesSection({ onSelectStudy }: CaseStudiesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<CaseStudyCategory>('all');

  const visibleStudies =
    activeFilter === 'all'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((study) => study.category === activeFilter);

  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="border-b border-zinc-200 blueprint-grid">
        <div className="max-w-[1200px] mx-auto px-6 py-14 lg:py-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="font-mono text-xs text-blue-700 mb-3">
                Portfolio · Case Studies
              </p>
              <h1
                className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-zinc-950 leading-[1.1]"
                style={{ textWrap: 'balance' }}
              >
                Work Presented Around Clear Outcomes
              </h1>
            </div>

            <div
              role="tablist"
              aria-label="Filter portfolio"
              className="flex flex-wrap items-center gap-1 p-1 bg-zinc-100 border border-zinc-200 shrink-0"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-white text-zinc-950 border border-zinc-200'
                        : 'text-zinc-600 hover:text-zinc-950 border border-transparent'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Clean Architectural Portfolio List */}
      <section className="border-b border-zinc-200 bg-zinc-50/50">
        <div className="max-w-[1200px] mx-auto px-6 py-16 lg:py-20 space-y-8">
          {visibleStudies.map((study) => (
            <article
              key={study.id}
              className="bg-white border border-zinc-200 grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              <div className="lg:col-span-5 flex">
                <PortfolioVisual
                  pattern={study.visualPattern}
                  index={study.index}
                  label={study.clientLabel}
                  industry={study.industry}
                />
              </div>

              <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between">
                <div>
                  <p className="font-mono text-xs text-zinc-500 mb-3 tabular-nums">
                    <span className="text-blue-700 font-semibold">{study.index}.</span>
                    <span className="mx-2 text-zinc-300">·</span>
                    <span>{study.categoryLabel}</span>
                    <span className="mx-2 text-zinc-300">·</span>
                    <span>Delivery: {study.timeline}</span>
                  </p>

                  <h2
                    className="font-display text-2xl font-semibold tracking-tight text-zinc-950 mb-3"
                    style={{ textWrap: 'balance' }}
                  >
                    {study.title}
                  </h2>

                  <p className="text-sm sm:text-base text-zinc-600 leading-relaxed mb-6">
                    {study.summary}
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-zinc-200 mb-5">
                    {study.outcomes.map((outcome) => (
                      <div key={outcome.label}>
                        <p className="font-display text-lg font-semibold text-zinc-950 tabular-nums">
                          {outcome.value}
                        </p>
                        <p className="text-xs text-zinc-500 mt-0.5">{outcome.label}</p>
                      </div>
                    ))}
                  </div>

                  <p className="text-xs font-mono text-blue-700 mb-6">{study.beforeAfter}</p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <p className="font-mono text-xs text-zinc-500">{study.stack.join(' · ')}</p>
                  <button
                    type="button"
                    onClick={() => onSelectStudy(study)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium border border-zinc-950 text-zinc-950 hover:bg-zinc-950 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>View Summary</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
