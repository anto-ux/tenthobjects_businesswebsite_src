import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, X } from 'lucide-react';
import {
  DEPLOYMENT_BOUNDARIES,
  ESTIMATOR_TRACKS,
  POD_TIERS,
  type EstimatorTrack,
} from '../data/tenthObjectsData';
import { RoiCalculator, type RoiSummary } from './RoiCalculator';

interface EstimatorDrawerProps {
  isOpen: boolean;
  initialTrack?: EstimatorTrack['id'];
  initialTab?: 'scope' | 'roi';
  initialRoi?: RoiSummary | null;
  onClose: () => void;
}

export function EstimatorDrawer({
  isOpen,
  initialTrack = 'hybrid',
  initialTab = 'scope',
  initialRoi = null,
  onClose,
}: EstimatorDrawerProps) {
  const [activeTab, setActiveTab] = useState<'scope' | 'roi'>(initialTab);
  const [roiSnapshot, setRoiSnapshot] = useState<RoiSummary | null>(initialRoi);

  const [trackId, setTrackId] = useState<EstimatorTrack['id']>(initialTrack);
  const [boundaryId, setBoundaryId] = useState<'vpc' | 'airgap' | 'hybrid'>('vpc');
  const [podId, setPodId] = useState<'focused' | 'standard' | 'accelerated'>('standard');
  const [region, setRegion] = useState('North America (EST / PST)');

  const [fullName, setFullName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [callWindow, setCallWindow] = useState('This Week · Morning Overlap');
  const [notes, setNotes] = useState('');

  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setTrackId(initialTrack);
  }, [initialTrack]);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab, isOpen]);

  useEffect(() => {
    if (initialRoi) {
      setRoiSnapshot(initialRoi);
    }
  }, [initialRoi]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedTrack =
    ESTIMATOR_TRACKS.find((t) => t.id === trackId) ?? ESTIMATOR_TRACKS[0];
  const selectedBoundary =
    DEPLOYMENT_BOUNDARIES.find((b) => b.id === boundaryId) ?? DEPLOYMENT_BOUNDARIES[0];
  const selectedPod = POD_TIERS.find((p) => p.id === podId) ?? POD_TIERS[1];

  const estimatedWeeks = Math.max(
    3,
    selectedTrack.baseWeeks +
      selectedPod.timelineDelta +
      (selectedBoundary.id === 'airgap' ? 2 : 0)
  );
  const weeklyInvestment = Math.round(
    selectedTrack.weeklyRateUsd * selectedBoundary.multiplier * selectedPod.multiplier
  );
  const totalLow = Math.round((weeklyInvestment * estimatedWeeks * 0.92) / 500) * 500;
  const totalHigh = Math.round((weeklyInvestment * estimatedWeeks * 1.08) / 500) * 500;

  const handleApplyRoi = (summary: RoiSummary) => {
    setRoiSnapshot(summary);
    setActiveTab('scope');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !organization.trim()) {
      setFormError('Please enter your name and company name.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(workEmail.trim())) {
      setFormError('Please enter a valid work email address.');
      return;
    }

    setFormError('');
    setSubmitted(true);
  };

  const buildBriefSummary = () => {
    const lines = [
      'TENTHOBJECTS — PROJECT BRIEF',
      `Service: ${selectedTrack.label}`,
      `Hosting: ${selectedBoundary.label}`,
      `Team Size: ${selectedPod.label} (${selectedTrack.includedRoles})`,
      `Region: ${region}`,
      `Timeline: ${estimatedWeeks} Weeks`,
      `Budget Range: $${totalLow.toLocaleString()} – $${totalHigh.toLocaleString()} USD`,
    ];

    if (roiSnapshot) {
      lines.push(
        `ROI Estimate: $${roiSnapshot.annualSavings.toLocaleString()}/yr net savings · ${roiSnapshot.hoursFreedPerYear.toLocaleString()} hrs freed/yr · ${roiSnapshot.paybackMonths} mo payback`
      );
    }

    lines.push(`Contact: ${fullName} (${workEmail}) · ${organization}`);
    lines.push(`Preferred Call: ${callWindow}`);
    if (notes.trim()) {
      lines.push(`Notes: ${notes.trim()}`);
    }

    return lines.join('\n');
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildBriefSummary());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-zinc-950/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="estimator-drawer-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white h-full overflow-y-auto border-l border-zinc-200 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Header + Tabs */}
        <div className="sticky top-0 z-10 bg-white border-b border-zinc-200 px-6 sm:px-8 pt-5 pb-4">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <p className="font-mono text-xs text-blue-700 mb-0.5">
                TENTHOBJECTS · Planning Tools
              </p>
              <h2
                id="estimator-drawer-title"
                className="font-display text-xl font-semibold tracking-tight text-zinc-950"
              >
                Scope Estimator &amp; Savings Calculator
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close drawer"
              className="w-9 h-9 flex items-center justify-center border border-zinc-200 text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div
            role="tablist"
            aria-label="Drawer mode"
            className="flex items-center gap-1 p-1 bg-zinc-100 border border-zinc-200 w-fit"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'scope'}
              onClick={() => setActiveTab('scope')}
              className={`px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                activeTab === 'scope'
                  ? 'bg-white text-zinc-950 border border-zinc-200'
                  : 'text-zinc-600 hover:text-zinc-950 border border-transparent'
              }`}
            >
              Scope &amp; Book Call
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'roi'}
              onClick={() => setActiveTab('roi')}
              className={`px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                activeTab === 'roi'
                  ? 'bg-white text-zinc-950 border border-zinc-200'
                  : 'text-zinc-600 hover:text-zinc-950 border border-transparent'
              }`}
            >
              ROI Calculator
            </button>
          </div>
        </div>

        {/* Drawer Content */}
        <div className="p-6 sm:p-8 flex-1">
          {activeTab === 'roi' ? (
            <div className="space-y-4">
              <p className="text-sm text-zinc-600 leading-relaxed">
                Calculate expected annual savings from automating repetitive work inside a private
                environment, then attach the result to your project brief.
              </p>
              <RoiCalculator compact onApplyToEstimate={handleApplyRoi} />
            </div>
          ) : (
            <div className="space-y-8">
              {/* Attached ROI Snapshot if present */}
              {roiSnapshot && (
                <div className="border border-blue-200 bg-blue-50/40 p-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-xs text-blue-700 font-semibold">
                      Attached Savings Estimate
                    </p>
                    <p className="text-xs text-zinc-800 mt-0.5 tabular-nums">
                      ${roiSnapshot.annualSavings.toLocaleString()}/yr saved ·{' '}
                      {roiSnapshot.hoursFreedPerYear.toLocaleString()} hrs freed ·{' '}
                      {roiSnapshot.paybackMonths} mo payback
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('roi')}
                    className="text-xs font-medium text-blue-700 hover:text-blue-800 cursor-pointer"
                  >
                    Edit ROI
                  </button>
                </div>
              )}

              {/* Step 1: Service */}
              <div>
                <p className="font-mono text-xs text-zinc-500 mb-3">01. What do you need?</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {ESTIMATOR_TRACKS.map((track) => {
                    const isActive = track.id === trackId;
                    return (
                      <button
                        key={track.id}
                        type="button"
                        onClick={() => setTrackId(track.id)}
                        className={`text-left p-4 border transition-colors cursor-pointer ${
                          isActive
                            ? 'border-blue-700 bg-blue-50/40'
                            : 'border-zinc-200 bg-white hover:border-zinc-300'
                        }`}
                      >
                        <p className="font-display text-sm font-semibold text-zinc-950">
                          {track.label}
                        </p>
                        <p className="text-xs text-zinc-600 mt-1 leading-relaxed">
                          {track.description}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Hosting */}
              <div>
                <p className="font-mono text-xs text-zinc-500 mb-3">
                  02. Where should it run?
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {DEPLOYMENT_BOUNDARIES.map((b) => {
                    const isActive = b.id === boundaryId;
                    return (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => setBoundaryId(b.id)}
                        className={`text-left p-3.5 border transition-colors cursor-pointer ${
                          isActive
                            ? 'border-blue-700 bg-blue-50/40'
                            : 'border-zinc-200 bg-white hover:border-zinc-300'
                        }`}
                      >
                        <p className="font-display text-xs font-semibold text-zinc-950">
                          {b.label}
                        </p>
                        <p className="text-xs text-zinc-500 mt-1">{b.note}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Team & Timezone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <p className="font-mono text-xs text-zinc-500 mb-2.5">03. Team Pace</p>
                  <div className="space-y-2">
                    {POD_TIERS.map((pod) => {
                      const isActive = pod.id === podId;
                      return (
                        <button
                          key={pod.id}
                          type="button"
                          onClick={() => setPodId(pod.id)}
                          className={`w-full text-left px-3.5 py-2.5 border text-xs font-medium transition-colors cursor-pointer ${
                            isActive
                              ? 'border-blue-700 bg-blue-50/40 text-zinc-950'
                              : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300'
                          }`}
                        >
                          {pod.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="estimator-region"
                    className="block font-mono text-xs text-zinc-500 mb-2.5"
                  >
                    04. Your Timezone
                  </label>
                  <select
                    id="estimator-region"
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs bg-white border border-zinc-200 text-zinc-950 focus:outline-none focus:border-blue-700"
                  >
                    <option>North America (EST / PST)</option>
                    <option>UK &amp; Europe (GMT / CET)</option>
                    <option>APAC &amp; Middle East (GST / SGT / AEST)</option>
                  </select>
                  <p className="text-xs text-zinc-500 mt-2.5 leading-relaxed">
                    Included: <span className="text-zinc-800">{selectedTrack.includedRoles}</span>
                  </p>
                </div>
              </div>

              {/* Estimate Readout */}
              <div className="bg-zinc-950 text-white p-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <p className="font-mono text-xs text-zinc-400">Timeline</p>
                  <p className="font-display text-2xl font-semibold tabular-nums mt-1">
                    {estimatedWeeks} Weeks
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs text-zinc-400">Weekly Rate</p>
                  <p className="font-display text-2xl font-semibold tabular-nums mt-1">
                    ${weeklyInvestment.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs text-zinc-400">Estimated Total</p>
                  <p className="font-display text-xl font-semibold tabular-nums mt-1 text-blue-400">
                    ${totalLow.toLocaleString()} – ${totalHigh.toLocaleString()}
                  </p>
                </div>
              </div>

              {/* Booking Form */}
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-4 pt-2 border-t border-zinc-200">
                  <p className="font-mono text-xs text-zinc-500 pt-2">
                    05. Book a 30-minute discovery call
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="client-name"
                        className="block text-xs font-medium text-zinc-700 mb-1"
                      >
                        Full Name *
                      </label>
                      <input
                        id="client-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Alex Mercer"
                        className="w-full px-3.5 py-2.5 text-sm border border-zinc-200 bg-white text-zinc-950 focus:outline-none focus:border-blue-700"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="client-email"
                        className="block text-xs font-medium text-zinc-700 mb-1"
                      >
                        Work Email *
                      </label>
                      <input
                        id="client-email"
                        type="email"
                        value={workEmail}
                        onChange={(e) => setWorkEmail(e.target.value)}
                        placeholder="alex@company.com"
                        className="w-full px-3.5 py-2.5 text-sm border border-zinc-200 bg-white text-zinc-950 focus:outline-none focus:border-blue-700"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="client-org"
                        className="block text-xs font-medium text-zinc-700 mb-1"
                      >
                        Company *
                      </label>
                      <input
                        id="client-org"
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="Your Organisation"
                        className="w-full px-3.5 py-2.5 text-sm border border-zinc-200 bg-white text-zinc-950 focus:outline-none focus:border-blue-700"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="call-window"
                        className="block text-xs font-medium text-zinc-700 mb-1"
                      >
                        Preferred Slot
                      </label>
                      <select
                        id="call-window"
                        value={callWindow}
                        onChange={(e) => setCallWindow(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm border border-zinc-200 bg-white text-zinc-950 focus:outline-none focus:border-blue-700"
                      >
                        <option>This Week · Morning Overlap</option>
                        <option>This Week · Afternoon Overlap</option>
                        <option>Next Week · Morning Overlap</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="project-notes"
                      className="block text-xs font-medium text-zinc-700 mb-1"
                    >
                      What would you like to improve first? (Optional)
                    </label>
                    <textarea
                      id="project-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Briefly describe the workflow, documents, or software challenge..."
                      className="w-full px-3.5 py-2.5 text-sm border border-zinc-200 bg-white text-zinc-950 focus:outline-none focus:border-blue-700 resize-none"
                    />
                  </div>

                  {formError && (
                    <p
                      role="alert"
                      className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 px-3 py-2"
                    >
                      {formError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3 px-5 text-sm font-medium bg-blue-700 text-white hover:bg-blue-800 transition-colors cursor-pointer"
                  >
                    Book Discovery Call
                  </button>
                </form>
              ) : (
                <div className="border border-blue-700 bg-blue-50/30 p-6 space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-xs text-blue-700 font-semibold">
                        Request Received
                      </p>
                      <h3 className="font-display text-lg font-semibold text-zinc-950 mt-1">
                        Summary Ready for {organization}
                      </h3>
                    </div>
                    <span className="inline-flex items-center justify-center w-8 h-8 bg-blue-700 text-white shrink-0">
                      <Check className="w-4 h-4" />
                    </span>
                  </div>

                  <p className="text-sm text-zinc-700 leading-relaxed">
                    We will send a calendar invite to{' '}
                    <strong className="font-medium text-zinc-950">{workEmail}</strong> for{' '}
                    <strong className="font-medium text-zinc-950">{callWindow}</strong>.
                  </p>

                  <pre className="text-xs font-mono bg-white border border-zinc-200 p-4 text-zinc-800 whitespace-pre-wrap leading-relaxed">
                    {buildBriefSummary()}
                  </pre>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-zinc-950 text-white hover:bg-zinc-800 transition-colors cursor-pointer"
                    >
                      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? 'Copied Brief' : 'Copy Summary'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-4 py-2 text-xs font-medium border border-zinc-300 text-zinc-800 hover:bg-white transition-colors cursor-pointer"
                    >
                      Edit Scope
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
