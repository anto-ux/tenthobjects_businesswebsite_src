import { useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { PLATFORM_MODULES, type EstimatorTrack } from '../data/tenthObjectsData';

interface PlatformSectionProps {
  onOpenEstimator: (presetTrack?: EstimatorTrack['id']) => void;
}

export function PlatformSection({ onOpenEstimator }: PlatformSectionProps) {
  const [selectedId, setSelectedId] = useState(PLATFORM_MODULES[0].id);
  const [showTechNote, setShowTechNote] = useState(false);

  const active =
    PLATFORM_MODULES.find((m) => m.id === selectedId) ?? PLATFORM_MODULES[0];

  const handleSelect = (id: string) => {
    setSelectedId(id);
    setShowTechNote(false);
  };

  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="border-b border-zinc-200 blueprint-grid">
        <div className="max-w-[1200px] mx-auto px-6 py-14 lg:py-20">
          <p className="font-mono text-xs text-blue-700 mb-3">
            Platform · Visual Overview
          </p>
          <h1
            className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-zinc-950 max-w-3xl mb-5 leading-[1.1]"
            style={{ textWrap: 'balance' }}
          >
            How Our Private Building Blocks Work Together
          </h1>
          <p className="text-base sm:text-lg text-zinc-600 max-w-2xl leading-relaxed">
            Every system we deliver is assembled from simple, private modules installed inside your
            own environment. Pick any module below to see visually what goes in, how your data is
            protected, and what your team gets out.
          </p>
        </div>
      </section>

      {/* Module Selector Tabs */}
      <section className="border-b border-zinc-200 bg-zinc-50/70">
        <div className="max-w-[1200px] mx-auto px-6 py-5">
          <div
            role="tablist"
            aria-label="Select platform module"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2"
          >
            {PLATFORM_MODULES.map((mod) => {
              const isSelected = mod.id === active.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelect(mod.id)}
                  className={`text-left p-4 border transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-white border-blue-700 text-zinc-950'
                      : 'bg-white/60 border-zinc-200 text-zinc-600 hover:bg-white hover:border-zinc-300'
                  }`}
                >
                  <p className="font-mono text-xs text-zinc-400 tabular-nums mb-1">
                    <span className={isSelected ? 'text-blue-700 font-semibold' : ''}>
                      {mod.index}.
                    </span>{' '}
                    · {mod.category}
                  </p>
                  <p className="font-display text-base font-semibold text-zinc-950">
                    {mod.name}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Visual Presentation Stage */}
      <section className="border-b border-zinc-200 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 py-14 lg:py-20">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-12"
          >
            {/* Module Intro */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7">
                <p className="font-mono text-xs text-blue-700 mb-2">
                  Module {active.index} · {active.category}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-950 mb-4">
                  {active.name}
                </h2>
                <p className="text-lg font-medium text-zinc-800 mb-4 leading-snug">
                  {active.oneLiner}
                </p>
                <p className="text-base text-zinc-600 leading-relaxed max-w-[62ch]">
                  {active.description}
                </p>
              </div>

              <div className="lg:col-span-5 border border-zinc-200 bg-zinc-50 p-6 space-y-4">
                <div className="flex items-center gap-2 text-blue-700">
                  <ShieldCheck className="w-4 h-4" />
                  <p className="font-mono text-xs font-semibold">Where It Lives</p>
                </div>
                <p className="text-sm font-medium text-zinc-950 leading-relaxed">
                  {active.hostingNote}
                </p>
                <button
                  type="button"
                  onClick={() => onOpenEstimator('private-ai')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium bg-blue-700 text-white hover:bg-blue-800 transition-colors cursor-pointer"
                >
                  <span>Discuss {active.name} for Your Team</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Visual Flow Blueprint (Inspired by visual step presentations — plain English!) */}
            <div className="border border-zinc-200 bg-zinc-50/60 blueprint-grid-fine p-6 sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-6 mb-8 border-b border-zinc-200">
                <p className="font-mono text-xs text-zinc-600">
                  Visual Flow · How {active.name} works inside your private boundary
                </p>
                <p className="font-mono text-xs text-blue-700">
                  Zero data leaves your company
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                {/* Stage 1: Your Inputs */}
                <div className="lg:col-span-3 flex flex-col justify-between bg-white border border-zinc-200 p-5">
                  <div>
                    <p className="font-mono text-xs text-zinc-500 mb-3">
                      1. Your Existing Sources
                    </p>
                    <ul className="space-y-2.5">
                      {active.inputs.map((input) => (
                        <li
                          key={input}
                          className="text-xs font-medium text-zinc-800 bg-zinc-50 border border-zinc-200 px-3 py-2.5"
                        >
                          {input}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Connector Arrow Desktop */}
                <div className="hidden lg:flex lg:col-span-1 items-center justify-center">
                  <svg viewBox="0 0 40 20" className="w-full h-5" aria-hidden="true">
                    <line x1="0" y1="10" x2="32" y2="10" stroke="#1D4ED8" strokeWidth="1.5" />
                    <polygon points="30,5 40,10 30,15" fill="#1D4ED8" />
                  </svg>
                </div>

                {/* Stage 2: Private Core Boundary */}
                <div className="lg:col-span-4 bg-white border-2 border-blue-700 p-6 flex flex-col justify-between">
                  <div>
                    <p className="font-mono text-xs text-blue-700 font-semibold mb-1">
                      2. Inside Your Private Space
                    </p>
                    <p className="font-display text-lg font-semibold text-zinc-950 mb-4">
                      {active.name} Engine
                    </p>
                    <div className="space-y-3">
                      {active.coreSteps.map((step, idx) => (
                        <div
                          key={step.label}
                          className="p-3.5 bg-blue-50/40 border border-blue-100"
                        >
                          <p className="text-xs font-semibold text-zinc-950 mb-0.5">
                            Step {idx + 1} · {step.label}
                          </p>
                          <p className="text-xs text-zinc-600 leading-relaxed">
                            {step.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Connector Arrow Desktop */}
                <div className="hidden lg:flex lg:col-span-1 items-center justify-center">
                  <svg viewBox="0 0 40 20" className="w-full h-5" aria-hidden="true">
                    <line x1="0" y1="10" x2="32" y2="10" stroke="#1D4ED8" strokeWidth="1.5" />
                    <polygon points="30,5 40,10 30,15" fill="#1D4ED8" />
                  </svg>
                </div>

                {/* Stage 3: Everyday Outputs */}
                <div className="lg:col-span-3 flex flex-col justify-between bg-zinc-950 text-white p-5">
                  <div>
                    <p className="font-mono text-xs text-zinc-400 mb-3">
                      3. What Your Team Gets
                    </p>
                    <ul className="space-y-2.5">
                      {active.outputs.map((out) => (
                        <li
                          key={out}
                          className="text-xs font-medium text-white bg-zinc-900 border border-zinc-800 px-3 py-2.5"
                        >
                          {out}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Plain-English Business Outcomes */}
            <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-zinc-200">
              {active.businessOutcomes.map((outcome, i) => (
                <div
                  key={outcome}
                  className="p-6 sm:p-7 border-r border-b border-zinc-200 bg-white"
                >
                  <p className="font-mono text-xs text-blue-700 font-semibold tabular-nums mb-2">
                    Outcome 0{i + 1}
                  </p>
                  <p className="text-sm font-medium text-zinc-900 leading-relaxed">
                    {outcome}
                  </p>
                </div>
              ))}
            </div>

            {/* Optional Technical Note (Collapsed by default so business readers stay calm) */}
            <div className="border border-zinc-200 bg-zinc-50/50">
              <button
                type="button"
                onClick={() => setShowTechNote((prev) => !prev)}
                className="w-full px-6 py-4 flex items-center justify-between text-left cursor-pointer"
              >
                <span className="text-xs font-medium text-zinc-700">
                  For technical teams: view brief architecture note
                </span>
                {showTechNote ? (
                  <ChevronUp className="w-4 h-4 text-zinc-500" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-zinc-500" />
                )}
              </button>
              {showTechNote && (
                <div className="px-6 pb-5 pt-1 border-t border-zinc-200 bg-white">
                  <p className="text-xs font-mono text-zinc-700 leading-relaxed">
                    {active.technicalSummary}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
