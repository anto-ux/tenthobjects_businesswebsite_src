import { TenthObjectsLogo } from './Navbar';
import type { PageRoute } from '../data/tenthObjectsData';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  onOpenEstimator: () => void;
}

export function Footer({ onNavigate, onOpenEstimator }: FooterProps) {
  return (
    <footer className="bg-white">
      <div className="max-w-[1200px] mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-zinc-200">
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="cursor-pointer"
            >
              <TenthObjectsLogo />
            </button>
            <p className="text-sm text-zinc-600 mt-3 max-w-sm leading-relaxed">
              Private AI workforces built inside your own environment—keeping company data and
              intelligence under your control.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <p className="font-mono text-xs text-zinc-500 mb-3">Pages</p>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="block text-zinc-700 hover:text-zinc-950 cursor-pointer"
            >
              Overview
            </button>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="block text-zinc-700 hover:text-zinc-950 cursor-pointer"
            >
              Services
            </button>
            <button
              type="button"
              onClick={() => onNavigate('platform')}
              className="block text-zinc-700 hover:text-zinc-950 cursor-pointer"
            >
              Platform
            </button>
            <button
              type="button"
              onClick={() => onNavigate('workflow')}
              className="block text-zinc-700 hover:text-zinc-950 cursor-pointer"
            >
              Workflow
            </button>
            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className="block text-zinc-700 hover:text-zinc-950 cursor-pointer"
            >
              Portfolio
            </button>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-sm">
            <p className="font-mono text-xs text-zinc-500 mb-3">Get in Touch</p>
            <p className="text-zinc-800 font-medium">hello@tenthobjects.com</p>
            <p className="text-xs text-zinc-500">
              Private Cloud · On-Office Servers · Global Delivery
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenEstimator}
                className="text-xs font-medium text-blue-700 hover:text-blue-800 border-b border-blue-700 pb-0.5 cursor-pointer"
              >
                Scope a Project or Calculate ROI
              </button>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} TENTHOBJECTS. All rights reserved.</p>
          <p className="font-mono">AI Strategy · AI Engineering · Private Workforces</p>
        </div>
      </div>
    </footer>
  );
}
