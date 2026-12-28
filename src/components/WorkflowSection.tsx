import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { OVERSEAS_DELIVERY_REGIONS, WORKFLOW_PHASES } from '../data/tenthObjectsData';

interface WorkflowSectionProps {
  onOpenEstimator: () => void;
}

export function WorkflowSection({ onOpenEstimator }: WorkflowSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stepRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedRegionId, setSelectedRegionId] = useState(OVERSEAS_DELIVERY_REGIONS[0].id);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start center', 'end center'],
  });

  const progressScaleY = useTransform(scrollYProgress, [0, 1], [0.08, 1]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    stepRefs.current.forEach((el, index) => {
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveIndex(index);
            }
          });
        },
        {
          rootMargin: '-38% 0px -42% 0px',
          threshold: 0.1,
        }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  const activePhase = WORKFLOW_PHASES[activeIndex];
  const activeRegion =
    OVERSEAS_DELIVERY_REGIONS.find((r) => r.id === selectedRegionId) ??
    OVERSEAS_DELIVERY_REGIONS[0];

  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="border-b border-zinc-200 blueprint-grid">
        <div className="max-w-[1200px] mx-auto px-6 py-14 lg:py-20">
          <p className="font-mono text-xs text-blue-700 mb-3">
            Workflow · How We Work
          </p>
          <h1
            className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-zinc-950 max-w-3xl mb-5 leading-[1.1]"
            style={{ textWrap: 'balance' }}
          >
            Five Clear Steps From Idea to Working AI Workforce
          </h1>
          <p className="text-base sm:text-lg text-zinc-600 max-w-2xl leading-relaxed">
            No guesswork and no black-box surprises. Scroll through each stage below to see what
            happens, how your team stays informed, and how your data stays protected.
          </p>
        </div>
      </section>

      {/* Scroll-Triggered Workflow */}
      <section ref={sectionRef} className="border-b border-zinc-200 bg-zinc-50/60">
        <div className="max-w-[1200px] mx-auto px-6 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Rail */}
            <div className="lg:col-span-5 relative pl-6">
              <div
                aria-hidden="true"
                className="absolute left-0 top-2 bottom-2 w-px bg-zinc-200"
              >
                <motion.div
                  style={{ scaleY: progressScaleY, transformOrigin: 'top' }}
                  className="w-full h-full bg-blue-700"
                />
              </div>

              <div className="space-y-3">
                {WORKFLOW_PHASES.map((phase, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={phase.id}
                      ref={(el) => {
                        stepRefs.current[idx] = el;
                      }}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`w-full text-left p-5 border transition-colors duration-150 cursor-pointer ${
                        isActive
                          ? 'bg-white border-blue-700'
                          : 'bg-white/70 border-zinc-200 hover:border-zinc-300 hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-4 mb-1.5">
                        <span
                          className={`font-mono text-xs tabular-nums ${
                            isActive ? 'text-blue-700 font-semibold' : 'text-zinc-500'
                          }`}
                        >
                          Step {phase.step} · {phase.duration}
                        </span>
                      </div>
                      <h2 className="font-display text-base font-semibold text-zinc-950">
                        {phase.title}
                      </h2>
                      <p className="text-sm text-zinc-600 mt-1.5 leading-relaxed line-clamp-2">
                        {phase.summary}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Sticky Stage Detail */}
            <div className="lg:col-span-7 lg:sticky lg:top-24">
              <motion.div
                key={activePhase.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white border border-zinc-200 p-8 sm:p-10"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-zinc-200">
                  <div>
                    <p className="font-mono text-xs text-blue-700 tabular-nums mb-1">
                      Step {activePhase.step} of 05 · {activePhase.duration}
                    </p>
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-zinc-950">
                      {activePhase.title}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-zinc-500">
                    {activePhase.milestoneLabel}
                  </span>
                </div>

                <p className="text-base text-zinc-700 leading-relaxed mt-6 mb-8">
                  {activePhase.summary}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-y border-zinc-200 mb-6">
                  <div>
                    <p className="font-mono text-xs text-zinc-500 mb-1.5">
                      How We Stay Aligned
                    </p>
                    <p className="text-sm text-zinc-900 leading-relaxed">
                      {activePhase.clientCadence}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-xs text-zinc-500 mb-1.5">
                      Privacy &amp; Safety Check
                    </p>
                    <p className="text-sm text-zinc-900 leading-relaxed">
                      {activePhase.safetyCheck}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="font-mono text-xs text-zinc-500 mb-3">
                    What You Receive
                  </p>
                  <ul className="space-y-2.5">
                    {activePhase.deliverables.map((item, i) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-zinc-800">
                        <span className="font-mono text-xs text-blue-700 tabular-nums mt-0.5">
                          0{i + 1}.
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* International Timezone Overlap */}
      <section className="border-b border-zinc-200 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs text-zinc-500 mb-2">Global Delivery</p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 mb-4">
                Working Smoothly Across Timezones
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed mb-6">
                You speak directly with the engineers building your system—with guaranteed daily
                overlapping hours for quick decisions and steady progress.
              </p>
              <button
                type="button"
                onClick={onOpenEstimator}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium bg-blue-700 text-white hover:bg-blue-800 transition-colors cursor-pointer"
              >
                <span>Schedule a Call</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="lg:col-span-7 border border-zinc-200 bg-zinc-50/50 p-6 sm:p-8">
              <div
                role="tablist"
                aria-label="Select region"
                className="flex flex-wrap items-center gap-1 p-1 bg-zinc-100 border border-zinc-200 mb-6 w-fit"
              >
                {OVERSEAS_DELIVERY_REGIONS.map((region) => {
                  const isActive = region.id === activeRegion.id;
                  return (
                    <button
                      key={region.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedRegionId(region.id)}
                      className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-white text-zinc-950 border border-zinc-200'
                          : 'text-zinc-600 hover:text-zinc-950 border border-transparent'
                      }`}
                    >
                      {region.name}
                    </button>
                  );
                })}
              </div>

              <div className="bg-white border border-zinc-200 p-6">
                <p className="font-mono text-xs text-blue-700 mb-1">{activeRegion.cities}</p>
                <h3 className="font-display text-xl font-semibold text-zinc-950 mb-3">
                  {activeRegion.name} Working Hours
                </h3>
                <p className="text-sm text-zinc-600 leading-relaxed mb-5">
                  {activeRegion.deliverySummary}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-zinc-200 text-xs">
                  <div>
                    <p className="font-mono text-zinc-500 mb-1">Daily Overlap</p>
                    <p className="font-medium text-zinc-950">{activeRegion.overlapWindow}</p>
                  </div>
                  <div>
                    <p className="font-mono text-zinc-500 mb-1">Sync Time</p>
                    <p className="font-medium text-zinc-950">{activeRegion.standupTime}</p>
                  </div>
                  <div>
                    <p className="font-mono text-zinc-500 mb-1">Responsiveness</p>
                    <p className="font-medium text-zinc-950">{activeRegion.responseSla}</p>
                  </div>
                  <div>
                    <p className="font-mono text-zinc-500 mb-1">Privacy Alignment</p>
                    <p className="font-medium text-zinc-950">
                      {activeRegion.complianceAlignment}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
