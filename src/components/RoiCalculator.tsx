import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

export interface RoiSummary {
  annualManualCost: number;
  annualSavings: number;
  annualAiOperatingCost: number;
  hoursFreedPerYear: number;
  paybackMonths: number;
  threeYearNetValue: number;
  teamSize: number;
  automationRate: number;
}

interface RoiCalculatorProps {
  compact?: boolean;
  onApplyToEstimate?: (summary: RoiSummary) => void;
}

export function RoiCalculator({ compact = false, onApplyToEstimate }: RoiCalculatorProps) {
  const [teamSize, setTeamSize] = useState(12);
  const [hoursPerWeek, setHoursPerWeek] = useState(15);
  const [hourlyRate, setHourlyRate] = useState(45);
  const [automationRate, setAutomationRate] = useState(45);
  const [estimatedBuildCost, setEstimatedBuildCost] = useState(48000);

  const annualManualCost = teamSize * hoursPerWeek * 50 * hourlyRate;
  const grossAnnualSavings = Math.round(annualManualCost * (automationRate / 100));
  // Estimated private hosting + light ongoing care (fraction of cloud API seats)
  const annualAiOperatingCost = Math.round(Math.max(12000, teamSize * 1200));
  const annualNetSavings = Math.max(0, grossAnnualSavings - annualAiOperatingCost);
  const hoursFreedPerYear = Math.round(teamSize * hoursPerWeek * 50 * (automationRate / 100));
  const paybackMonths =
    annualNetSavings > 0
      ? Number(((estimatedBuildCost / annualNetSavings) * 12).toFixed(1))
      : 0;
  const threeYearNetValue = annualNetSavings * 3 - estimatedBuildCost;

  const afterAiCost = Math.max(0, annualManualCost - annualNetSavings);
  const remainingWidthPct =
    annualManualCost > 0 ? Math.max(8, Math.round((afterAiCost / annualManualCost) * 100)) : 100;

  const handleApply = () => {
    if (!onApplyToEstimate) return;
    onApplyToEstimate({
      annualManualCost,
      annualSavings: annualNetSavings,
      annualAiOperatingCost,
      hoursFreedPerYear,
      paybackMonths,
      threeYearNetValue,
      teamSize,
      automationRate,
    });
  };

  return (
    <div
      className={`border border-zinc-200 bg-white ${
        compact ? 'p-5 sm:p-6' : 'p-6 sm:p-10'
      }`}
    >
      <div
        className={`grid grid-cols-1 ${
          compact ? 'gap-6' : 'lg:grid-cols-12 gap-8 lg:gap-12 items-start'
        }`}
      >
        {/* Left: Plain-English Sliders */}
        <div className={compact ? 'space-y-4' : 'lg:col-span-6 space-y-5'}>
          {!compact && (
            <div className="pb-2">
              <p className="font-mono text-xs text-blue-700 mb-1.5">
                Interactive Savings Calculator
              </p>
              <h3 className="font-display text-2xl font-semibold tracking-tight text-zinc-950">
                Estimate Your Private AI Savings
              </h3>
              <p className="text-sm text-zinc-600 mt-1.5">
                Adjust the sliders to reflect your current team handling repetitive work.
              </p>
            </div>
          )}

          {/* Slider 1: Team Size */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <label htmlFor={`roi-team-${compact ? 'c' : 'f'}`} className="font-medium text-zinc-800">
                People doing repetitive work
              </label>
              <span className="font-mono font-semibold text-zinc-950 tabular-nums">
                {teamSize} people
              </span>
            </div>
            <input
              id={`roi-team-${compact ? 'c' : 'f'}`}
              type="range"
              min={3}
              max={100}
              step={1}
              value={teamSize}
              onChange={(e) => setTeamSize(Number(e.target.value))}
              className="w-full accent-blue-700 cursor-pointer"
            />
          </div>

          {/* Slider 2: Hours per week */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <label htmlFor={`roi-hours-${compact ? 'c' : 'f'}`} className="font-medium text-zinc-800">
                Repetitive hours per person (weekly)
              </label>
              <span className="font-mono font-semibold text-zinc-950 tabular-nums">
                {hoursPerWeek} hrs / wk
              </span>
            </div>
            <input
              id={`roi-hours-${compact ? 'c' : 'f'}`}
              type="range"
              min={4}
              max={35}
              step={1}
              value={hoursPerWeek}
              onChange={(e) => setHoursPerWeek(Number(e.target.value))}
              className="w-full accent-blue-700 cursor-pointer"
            />
          </div>

          {/* Slider 3: Average Hourly Cost */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <label htmlFor={`roi-rate-${compact ? 'c' : 'f'}`} className="font-medium text-zinc-800">
                Average hourly cost per person (USD)
              </label>
              <span className="font-mono font-semibold text-zinc-950 tabular-nums">
                ${hourlyRate} / hr
              </span>
            </div>
            <input
              id={`roi-rate-${compact ? 'c' : 'f'}`}
              type="range"
              min={15}
              max={160}
              step={5}
              value={hourlyRate}
              onChange={(e) => setHourlyRate(Number(e.target.value))}
              className="w-full accent-blue-700 cursor-pointer"
            />
          </div>

          {/* Slider 4: Share of Work Handled */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <label htmlFor={`roi-auto-${compact ? 'c' : 'f'}`} className="font-medium text-zinc-800">
                Work handled by your AI workforce
              </label>
              <span className="font-mono font-semibold text-blue-700 tabular-nums">
                {automationRate}%
              </span>
            </div>
            <input
              id={`roi-auto-${compact ? 'c' : 'f'}`}
              type="range"
              min={20}
              max={75}
              step={5}
              value={automationRate}
              onChange={(e) => setAutomationRate(Number(e.target.value))}
              className="w-full accent-blue-700 cursor-pointer"
            />
          </div>

          {/* Slider 5: Estimated Setup Cost */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <label htmlFor={`roi-setup-${compact ? 'c' : 'f'}`} className="font-medium text-zinc-800">
                Estimated one-time setup budget
              </label>
              <span className="font-mono font-semibold text-zinc-950 tabular-nums">
                ${estimatedBuildCost.toLocaleString()}
              </span>
            </div>
            <input
              id={`roi-setup-${compact ? 'c' : 'f'}`}
              type="range"
              min={20000}
              max={150000}
              step={4000}
              value={estimatedBuildCost}
              onChange={(e) => setEstimatedBuildCost(Number(e.target.value))}
              className="w-full accent-blue-700 cursor-pointer"
            />
          </div>
        </div>

        {/* Right: Clean Results Summary */}
        <div
          className={`${
            compact ? '' : 'lg:col-span-6'
          } bg-zinc-50 border border-zinc-200 p-6 sm:p-7 flex flex-col justify-between space-y-6`}
        >
          <div className="grid grid-cols-2 gap-5 pb-5 border-b border-zinc-200">
            <div>
              <p className="text-xs text-zinc-500 mb-1">Estimated Annual Net Savings</p>
              <p className="font-display text-2xl sm:text-3xl font-semibold text-blue-700 tabular-nums">
                ${annualNetSavings.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-xs text-zinc-500 mb-1">Estimated Payback</p>
              <p className="font-display text-2xl sm:text-3xl font-semibold text-zinc-950 tabular-nums">
                {paybackMonths > 0 ? `${paybackMonths} mo` : '—'}
              </p>
            </div>
            <div>
              <p className="text-xs text-zinc-500 mb-1">Hours Freed Every Year</p>
              <p className="font-display text-lg font-semibold text-zinc-950 tabular-nums">
                {hoursFreedPerYear.toLocaleString()} hrs
              </p>
            </div>
            <div>
              <p className="text-xs text-zinc-500 mb-1">3-Year Net Value</p>
              <p
                className={`font-display text-lg font-semibold tabular-nums ${
                  threeYearNetValue >= 0 ? 'text-zinc-950' : 'text-red-700'
                }`}
              >
                {threeYearNetValue >= 0 ? '+' : ''}${threeYearNetValue.toLocaleString()}
              </p>
            </div>
          </div>

          {/* Visual Cost Comparison Bars */}
          <div className="space-y-3">
            <div>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-zinc-600">Current yearly cost of this work</span>
                <span className="font-mono text-zinc-900 tabular-nums">
                  ${annualManualCost.toLocaleString()}
                </span>
              </div>
              <div className="h-2.5 w-full bg-zinc-200 overflow-hidden">
                <div className="h-full w-full bg-zinc-400" />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-zinc-800 font-medium">
                  With private AI workforce (incl. est. ${annualAiOperatingCost.toLocaleString()}/yr hosting &amp; care)
                </span>
                <span className="font-mono text-blue-700 font-semibold tabular-nums">
                  ${afterAiCost.toLocaleString()}
                </span>
              </div>
              <div className="h-2.5 w-full bg-zinc-200 overflow-hidden">
                <div
                  className="h-full bg-blue-700 transition-all duration-200"
                  style={{ width: `${remainingWidthPct}%` }}
                />
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-zinc-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs text-zinc-500 leading-relaxed">
              Directional planning estimate only. We validate exact numbers during your discovery review.
            </p>
            {onApplyToEstimate && (
              <button
                type="button"
                onClick={handleApply}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium bg-blue-700 text-white hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Use in Discovery Brief</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
