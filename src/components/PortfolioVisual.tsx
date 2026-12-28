interface PortfolioVisualProps {
  pattern: 'vault' | 'grid' | 'ledger';
  index: string;
  label: string;
  industry: string;
}

export function PortfolioVisual({ pattern, index, label, industry }: PortfolioVisualProps) {
  return (
    <div className="w-full h-full min-h-[260px] bg-zinc-50 blueprint-grid-fine p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-zinc-200">
      <div className="flex items-center justify-between text-xs font-mono text-zinc-500">
        <span>Case Study {index}</span>
        <span>{industry}</span>
      </div>

      {/* Clean Minimal Architectural SVG Diagram (No people, no desk clutter) */}
      <div className="my-6 flex items-center justify-center">
        {pattern === 'vault' && (
          <svg viewBox="0 0 280 140" className="w-full max-w-[260px] h-auto" aria-hidden="true">
            <rect x="20" y="20" width="240" height="100" fill="#FFFFFF" stroke="#E4E4E7" strokeWidth="1.5" />
            <rect x="44" y="42" width="60" height="56" fill="#F4F4F5" stroke="#A1A1AA" strokeWidth="1" />
            <line x1="54" y1="58" x2="94" y2="58" stroke="#71717A" strokeWidth="1.5" />
            <line x1="54" y1="70" x2="88" y2="70" stroke="#71717A" strokeWidth="1.5" />
            <line x1="54" y1="82" x2="82" y2="82" stroke="#71717A" strokeWidth="1.5" />
            <line x1="104" y1="70" x2="140" y2="70" stroke="#1D4ED8" strokeWidth="1.5" />
            <circle cx="164" cy="70" r="24" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.5" />
            <rect x="155" y="61" width="18" height="18" fill="#1D4ED8" />
            <line x1="188" y1="70" x2="220" y2="70" stroke="#1D4ED8" strokeWidth="1.5" />
            <rect x="220" y="54" width="20" height="32" fill="#FFFFFF" stroke="#09090B" strokeWidth="1.5" />
          </svg>
        )}

        {pattern === 'grid' && (
          <svg viewBox="0 0 280 140" className="w-full max-w-[260px] h-auto" aria-hidden="true">
            <rect x="18" y="48" width="58" height="44" fill="#FFFFFF" stroke="#09090B" strokeWidth="1.5" />
            <rect x="111" y="18" width="58" height="32" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.5" />
            <rect x="111" y="54" width="58" height="32" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.5" />
            <rect x="111" y="90" width="58" height="32" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.5" />
            <rect x="204" y="48" width="58" height="44" fill="#09090B" />
            <line x1="76" y1="70" x2="111" y2="34" stroke="#A1A1AA" strokeWidth="1.2" />
            <line x1="76" y1="70" x2="111" y2="70" stroke="#1D4ED8" strokeWidth="1.5" />
            <line x1="76" y1="70" x2="111" y2="106" stroke="#A1A1AA" strokeWidth="1.2" />
            <line x1="169" y1="34" x2="204" y2="70" stroke="#A1A1AA" strokeWidth="1.2" />
            <line x1="169" y1="70" x2="204" y2="70" stroke="#1D4ED8" strokeWidth="1.5" />
            <line x1="169" y1="106" x2="204" y2="70" stroke="#A1A1AA" strokeWidth="1.2" />
          </svg>
        )}

        {pattern === 'ledger' && (
          <svg viewBox="0 0 280 140" className="w-full max-w-[260px] h-auto" aria-hidden="true">
            <rect x="24" y="20" width="232" height="100" fill="#FFFFFF" stroke="#09090B" strokeWidth="1.5" />
            <rect x="24" y="20" width="232" height="22" fill="#F4F4F5" stroke="#E4E4E7" strokeWidth="1" />
            <rect x="44" y="80" width="26" height="24" fill="#E4E4E7" />
            <rect x="86" y="66" width="26" height="38" fill="#A1A1AA" />
            <rect x="128" y="54" width="26" height="50" fill="#1D4ED8" />
            <rect x="170" y="60" width="26" height="44" fill="#09090B" />
            <rect x="212" y="48" width="26" height="56" fill="#1D4ED8" />
          </svg>
        )}
      </div>

      <div className="pt-4 border-t border-zinc-200 flex items-center justify-between text-xs">
        <span className="font-medium text-zinc-900">{label}</span>
        <span className="font-mono text-zinc-400">Private Blueprint</span>
      </div>
    </div>
  );
}
