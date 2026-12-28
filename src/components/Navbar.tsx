import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { PageRoute } from '../data/tenthObjectsData';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onOpenEstimator: () => void;
}

const NAV_LINKS: { label: string; route: Exclude<PageRoute, 'home'> }[] = [
  { label: 'Services', route: 'services' },
  { label: 'Platform', route: 'platform' },
  { label: 'Workflow', route: 'workflow' },
  { label: 'Portfolio', route: 'portfolio' },
];

export function TenthObjectsLogo() {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="1.5" y="1.5" width="7" height="7" stroke="#09090B" strokeWidth="1.5" />
        <rect x="11.5" y="1.5" width="7" height="7" stroke="#1D4ED8" strokeWidth="1.5" />
        <rect x="1.5" y="11.5" width="7" height="7" fill="#09090B" />
        <rect x="11.5" y="11.5" width="7" height="7" stroke="#09090B" strokeWidth="1.5" />
        <rect x="14" y="14" width="2" height="2" fill="#1D4ED8" />
      </svg>
      <span className="font-display text-sm sm:text-[15px] font-semibold tracking-[0.14em] text-zinc-950">
        TENTHOBJECTS
      </span>
    </span>
  );
}

export function Navbar({ currentPage, onNavigate, onOpenEstimator }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (route: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-zinc-200">
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Subtle geometric mark + TENTHOBJECTS wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
        >
          <TenthObjectsLogo />
        </button>

        {/* Zone 2: 4 clean single-line page navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600"
        >
          {NAV_LINKS.map((link) => {
            const isActive = currentPage === link.route;
            return (
              <button
                key={link.route}
                type="button"
                onClick={() => handleNav(link.route)}
                className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 ${
                  isActive
                    ? 'text-zinc-950 border-blue-700'
                    : 'border-transparent hover:text-zinc-950 hover:border-zinc-950'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenEstimator}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-medium bg-blue-700 text-white hover:bg-blue-800 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            Scope Project
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 border border-zinc-200 text-zinc-900 hover:bg-zinc-50 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation sheet */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-zinc-200 bg-white px-6 py-5 space-y-4">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-2">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className={`text-left text-sm font-medium py-2 border-b border-zinc-100 ${
                currentPage === 'home' ? 'text-blue-700' : 'text-zinc-700'
              }`}
            >
              Overview
            </button>
            {NAV_LINKS.map((link) => (
              <button
                key={link.route}
                type="button"
                onClick={() => handleNav(link.route)}
                className={`text-left text-sm font-medium py-2 border-b border-zinc-100 ${
                  currentPage === link.route ? 'text-blue-700' : 'text-zinc-700'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenEstimator();
            }}
            className="w-full py-2.5 px-4 text-sm font-medium bg-blue-700 text-white hover:bg-blue-800 transition-colors cursor-pointer"
          >
            Scope Project &amp; Book Call
          </button>
        </div>
      )}
    </header>
  );
}
