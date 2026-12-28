import { useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import type { CaseStudy } from '../data/tenthObjectsData';

interface CaseStudyModalProps {
  study: CaseStudy | null;
  onClose: () => void;
  onScopeSimilar: (track: 'private-ai' | 'agents' | 'fullstack') => void;
}

export function CaseStudyModal({
  study,
  onClose,
  onScopeSimilar,
}: CaseStudyModalProps) {
  useEffect(() => {
    if (!study) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [study, onClose]);

  if (!study) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 backdrop-blur-[2px] p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white border border-zinc-200 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white border-b border-zinc-200 px-6 sm:px-8 py-5 flex items-start justify-between gap-4 z-10">
          <div>
            <p className="font-mono text-xs text-blue-700 mb-1">
              {study.clientLabel} · {study.industry}
            </p>
            <h3
              id="case-study-modal-title"
              className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-zinc-950"
            >
              {study.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close summary"
            className="w-9 h-9 flex items-center justify-center border border-zinc-200 text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 bg-zinc-50 border border-zinc-200">
            {study.outcomes.map((outcome) => (
              <div key={outcome.label}>
                <p className="font-display text-xl font-semibold text-zinc-950 tabular-nums">
                  {outcome.value}
                </p>
                <p className="text-xs text-zinc-500 mt-0.5">{outcome.label}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h4 className="font-mono text-xs text-zinc-500 mb-2">The Challenge</h4>
              <p className="text-sm text-zinc-700 leading-relaxed">{study.problem}</p>
            </div>
            <div>
              <h4 className="font-mono text-xs text-zinc-500 mb-2">What We Built</h4>
              <p className="text-sm text-zinc-700 leading-relaxed">{study.solution}</p>
            </div>
          </div>

          <div className="border-t border-zinc-200 pt-5 space-y-3">
            <p className="text-xs text-zinc-600">
              <strong className="text-zinc-950">Privacy &amp; Control:</strong> {study.securityNote}
            </p>
            <p className="text-xs font-mono text-blue-700">{study.beforeAfter}</p>
            <p className="text-xs font-mono text-zinc-500 pt-1">{study.stack.join(' · ')}</p>
          </div>

          <div className="pt-4 border-t border-zinc-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs text-zinc-500">
              Delivery: <span className="font-mono text-zinc-900">{study.timeline}</span>
            </p>
            <button
              type="button"
              onClick={() => {
                const track = study.category;
                onClose();
                onScopeSimilar(track);
              }}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-medium bg-blue-700 text-white hover:bg-blue-800 transition-colors cursor-pointer"
            >
              <span>Scope Similar Project</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
