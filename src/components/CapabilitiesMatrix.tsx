import { useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import {
  COMMERCIAL_DIFFERENTIATORS,
  COMPARISON_ROWS,
  CORE_SERVICE_PILLARS,
  PHILOSOPHY_STATEMENT,
  SOFTWARE_STACK_ENTRIES,
  type EstimatorTrack,
  type StackCategoryId,
} from '../data/tenthObjectsData';

interface CapabilitiesMatrixProps {
  onOpenEstimator: (presetTrack?: EstimatorTrack['id']) => void;
}

const STACK_TABS: { id: StackCategoryId; label: string }[] = [
  { id: 'all', label: 'All Layers' },
  { id: 'ai', label: 'AI & Agents' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'databases', label: 'Databases' },
  { id: 'infra', label: 'Cloud & Security' },
];

export function CapabilitiesMatrix({ onOpenEstimator }: CapabilitiesMatrixProps) {
  const [selectedStack, setSelectedStack] = useState<StackCategoryId>('all');
  const [showTechStack, setShowTechStack] = useState(false);

  const filteredEntries =
    selectedStack === 'all'
      ? SOFTWARE_STACK_ENTRIES
      : SOFTWARE_STACK_ENTRIES.filter((entry) => entry.category === selectedStack);

  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="border-b border-zinc-200 blueprint-grid">
        <div className="max-w-[1200px] mx-auto px-6 py-14 lg:py-20">
          <p className="font-mono text-xs text-blue-700 mb-3">
            Services · Two-Pillar Outcome Model
          </p>
          <h1
            className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-zinc-950 max-w-3xl mb-5 leading-[1.1]"
            style={{ textWrap: 'balance' }}
          >
            AI Strategy &amp; AI Engineering Built for Real Business Results
          </h1>
          <p className="text-base sm:text-lg text-zinc-600 max-w-2xl leading-relaxed">
            {PHILOSOPHY_STATEMENT.extendedNote}
          </p>
        </div>
      </section>

      {/* Two Core Pillars: AI Strategy & AI Engineering */}
      <section className="border-b border-zinc-200 bg-zinc-50/50">
        <div className="max-w-[1200px] mx-auto px-6 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {CORE_SERVICE_PILLARS.map((pillar) => (
              <article
                key={pillar.id}
                className="border border-zinc-200 bg-white p-8 sm:p-10 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 pb-5 border-b border-zinc-200 mb-6">
                    <span className="font-mono text-xs text-blue-700 font-semibold tabular-nums">
                      {pillar.index}. {pillar.label}
                    </span>
                    <span className="font-mono text-xs text-zinc-500">Core Service</span>
                  </div>

                  <h2
                    className="font-display text-2xl font-semibold tracking-tight text-zinc-950 mb-2"
                    style={{ textWrap: 'balance' }}
                  >
                    {pillar.title}
                  </h2>
                  <p className="text-sm font-medium text-zinc-500 mb-5">{pillar.subtitle}</p>
                  <p className="text-sm sm:text-base text-zinc-600 leading-relaxed mb-6">
                    {pillar.summary}
                  </p>

                  <p className="text-xs text-zinc-700 bg-zinc-50 border border-zinc-200 px-4 py-3 mb-7 leading-relaxed">
                    {pillar.principle}
                  </p>

                  <div className="space-y-4 mb-8">
                    {pillar.keyFocus.map((item) => (
                      <div
                        key={item.title}
                        className="pb-4 border-b border-zinc-100 last:border-b-0 last:pb-0"
                      >
                        <h3 className="font-display text-sm font-semibold text-zinc-950 mb-1">
                          {item.title}
                        </h3>
                        <p className="text-sm text-zinc-600 leading-relaxed">{item.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-5 border-t border-zinc-200 mb-6">
                    {pillar.engagementModels.map((model) => (
                      <div key={model.name} className="bg-zinc-50 border border-zinc-200 p-4">
                        <p className="font-mono text-xs text-blue-700 tabular-nums mb-1">
                          {model.duration}
                        </p>
                        <p className="font-display text-sm font-semibold text-zinc-950 mb-1">
                          {model.name}
                        </p>
                        <p className="text-xs text-zinc-600 leading-relaxed">{model.outcome}</p>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs text-zinc-500">
                      Clear scope &amp; weekly check-ins
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenEstimator(pillar.estimatorPreset)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Scope {pillar.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Full Comparison Table */}
      <section className="border-b border-zinc-200 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 py-16 lg:py-20 space-y-16">
          <div>
            <div className="max-w-2xl mb-8">
              <p className="text-xs font-mono text-zinc-500 mb-2">How We Differ</p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950">
                Conventional AI Vendor vs. TENTHOBJECTS
              </h2>
            </div>

            <div className="border border-zinc-200 overflow-x-auto bg-white">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="border-b border-zinc-200 bg-zinc-50">
                    <th className="py-4 px-6 font-mono text-xs font-medium text-zinc-500 w-1/4">
                      Area
                    </th>
                    <th className="py-4 px-6 font-mono text-xs font-medium text-zinc-500 w-3/8">
                      Conventional AI Vendor
                    </th>
                    <th className="py-4 px-6 font-mono text-xs font-semibold text-blue-700 w-3/8">
                      TENTHOBJECTS
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.dimension} className="hover:bg-zinc-50/60 transition-colors">
                      <td className="py-4 px-6 text-xs font-medium text-zinc-500">
                        {row.dimension}
                      </td>
                      <td className="py-4 px-6 text-sm text-zinc-500">{row.conventional}</td>
                      <td className="py-4 px-6 text-sm font-semibold text-zinc-950">
                        {row.tenthObjects}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Six Commercial Differentiators */}
          <div>
            <div className="max-w-2xl mb-8">
              <p className="text-xs font-mono text-zinc-500 mb-2">Commercial Differentiators</p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950">
                Six Standards Behind Every Deployment
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-zinc-200">
              {COMMERCIAL_DIFFERENTIATORS.map((item) => (
                <div
                  key={item.index}
                  className="p-7 border-r border-b border-zinc-200 bg-white hover:bg-zinc-50/70 transition-colors"
                >
                  <p className="font-mono text-xs text-blue-700 font-semibold tabular-nums mb-3">
                    {item.index}.
                  </p>
                  <h3 className="font-display text-base font-semibold text-zinc-950 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Collapsible Full-Stack Technology Support (Optional Detail) */}
          <div className="border border-zinc-200 bg-zinc-50/50">
            <button
              type="button"
              onClick={() => setShowTechStack((prev) => !prev)}
              className="w-full px-6 sm:px-8 py-5 flex items-center justify-between text-left cursor-pointer"
            >
              <div>
                <p className="font-display text-base font-semibold text-zinc-950">
                  Full-Stack Software Engineering Support (Frontend, Backend &amp; Databases)
                </p>
                <p className="text-xs text-zinc-600 mt-1">
                  Optional view for IT and engineering leaders reviewing supported technologies.
                </p>
              </div>
              {showTechStack ? (
                <ChevronUp className="w-5 h-5 text-zinc-500 shrink-0" />
              ) : (
                <ChevronDown className="w-5 h-5 text-zinc-500 shrink-0" />
              )}
            </button>

            {showTechStack && (
              <div className="border-t border-zinc-200 bg-white p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-zinc-200">
                  <div
                    role="tablist"
                    aria-label="Filter software stack"
                    className="flex flex-wrap items-center gap-1 p-1 bg-zinc-100 border border-zinc-200"
                  >
                    {STACK_TABS.map((tab) => {
                      const isSelected = selectedStack === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={isSelected}
                          onClick={() => setSelectedStack(tab.id)}
                          className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            isSelected
                              ? 'bg-white text-zinc-950 border border-zinc-200'
                              : 'text-zinc-600 hover:text-zinc-950 border border-transparent'
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenEstimator('fullstack')}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 hover:text-blue-800 cursor-pointer"
                  >
                    <span>Configure Software Team</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="divide-y divide-zinc-200">
                  {filteredEntries.map((entry) => (
                    <div
                      key={entry.id}
                      className="grid grid-cols-1 md:grid-cols-12 gap-3 py-4 items-start"
                    >
                      <div className="md:col-span-2">
                        <span className="font-mono text-xs text-blue-700 font-medium">
                          {entry.categoryLabel}
                        </span>
                      </div>
                      <div className="md:col-span-4">
                        <p className="font-display text-sm font-semibold text-zinc-950">
                          {entry.name}
                        </p>
                        <p className="text-xs text-zinc-500 mt-0.5">{entry.role}</p>
                      </div>
                      <div className="md:col-span-6">
                        <p className="text-xs text-zinc-700 leading-relaxed">{entry.useCase}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
