import { useState, type FormEvent } from 'react';
import { ArrowRight, Check, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import {
  COMPARISON_ROWS,
  HERO_RACK_IMAGE,
  HOME_HIGHLIGHTS,
  HOME_PAGE_PREVIEWS,
  PHILOSOPHY_STATEMENT,
  type PageRoute,
} from '../data/tenthObjectsData';
import { RoiCalculator, type RoiSummary } from './RoiCalculator';

interface HomeOverviewProps {
  onNavigate: (page: PageRoute) => void;
  onOpenEstimator: () => void;
  onApplyRoiToEstimator: (summary: RoiSummary) => void;
}

export function HomeOverview({
  onNavigate,
  onOpenEstimator,
  onApplyRoiToEstimator,
}: HomeOverviewProps) {
  const [imgError, setImgError] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [subscribedEmail, setSubscribedEmail] = useState<string>(() => {
    try {
      return localStorage.getItem('tenthobjects_newsletter_email') ?? '';
    } catch {
      return '';
    }
  });

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = newsletterEmail.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleaned)) {
      setNewsletterError('Please enter a valid email address.');
      return;
    }
    setNewsletterError('');
    setSubscribedEmail(cleaned);
    setNewsletterEmail('');
    try {
      localStorage.setItem('tenthobjects_newsletter_email', cleaned);
    } catch {
      // Ignore storage quota errors
    }
  };

  return (
    <div>
      {/* 1. Calm, Jargon-Free Hero */}
      <section className="relative border-b border-zinc-200 blueprint-grid overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-6 pt-14 pb-16 lg:pt-20 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 flex flex-col justify-between bg-white border border-zinc-200 p-8 sm:p-12"
            >
              <div>
                <p className="text-xs font-mono text-zinc-500 mb-6">
                  <span>TENTHOBJECTS</span>
                  <span aria-hidden="true" className="mx-2 text-zinc-300">·</span>
                  <span>Private AI Workforces</span>
                </p>

                <h1
                  className="font-display font-semibold tracking-tight text-zinc-950 leading-[1.1] mb-6"
                  style={{
                    fontSize: 'clamp(2.15rem, 3.8vw, 3.35rem)',
                    textWrap: 'balance',
                  }}
                >
                  Private AI workforces built inside your own environment.
                </h1>

                <p className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-[54ch] mb-10">
                  We help organisations automate everyday work, cut operating costs, and keep full
                  control over company data—without hype or complicated jargon.
                </p>
              </div>

              <div className="pt-6 border-t border-zinc-200 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={onOpenEstimator}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium bg-blue-700 text-white hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Build Your AI Workforce</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href="#roi-calculator"
                  className="text-sm font-medium text-zinc-800 hover:text-blue-700 border-b border-zinc-300 hover:border-blue-700 pb-0.5 transition-colors whitespace-nowrap shrink-0"
                >
                  Calculate Savings
                </a>
              </div>
            </motion.div>

            {/* Clean Architectural Compute Rack Visual (no people, no monitor desk) */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 flex flex-col border border-zinc-200 bg-zinc-50 overflow-hidden"
            >
              <div className="relative flex-1 min-h-[280px] lg:min-h-0 bg-zinc-100">
                {!imgError ? (
                  <img
                    src={HERO_RACK_IMAGE}
                    alt="Clean white private server rack enclosure inside a secure enterprise facility"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full lg:h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full min-h-[280px] flex flex-col items-center justify-center p-8 blueprint-grid-fine text-center">
                    <ShieldCheck className="w-10 h-10 text-blue-700 mb-3" />
                    <p className="font-display text-sm font-semibold text-zinc-900">
                      Private Enterprise Hosting
                    </p>
                    <p className="text-xs text-zinc-500 mt-1">Your data stays under your control</p>
                  </div>
                )}

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-zinc-950/85 via-zinc-950/40 to-transparent p-5 pt-12 text-white">
                  <p className="font-mono text-xs text-zinc-200">
                    Your data never leaves your control.
                  </p>
                  <p className="text-xs text-zinc-300 mt-1">
                    Dedicated private cloud or on-office servers
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* 4-Column Plain-English Highlights */}
          <div className="mt-8 bg-white border border-zinc-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-zinc-200">
            {HOME_HIGHLIGHTS.map((item) => (
              <div key={item.label} className="p-6">
                <p className="text-xs text-zinc-500 mb-1.5">{item.label}</p>
                <p className="font-display text-lg font-semibold tracking-tight text-zinc-950 mb-1">
                  {item.value}
                </p>
                <p className="text-xs text-zinc-600 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Concise Philosophy Snapshot + Quick Difference */}
      <section className="border-b border-zinc-200 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-7">
              <p className="text-xs font-mono text-zinc-500 mb-3">Our Philosophy</p>
              <h2
                className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 leading-snug mb-4"
                style={{ textWrap: 'balance' }}
              >
                {PHILOSOPHY_STATEMENT.oneLiner}
              </h2>
              <p className="text-base text-zinc-600 leading-relaxed max-w-[60ch]">
                {PHILOSOPHY_STATEMENT.shortSummary}
              </p>
            </div>

            <div className="lg:col-span-5 border border-zinc-200 bg-zinc-50/70 p-6 sm:p-7">
              <p className="font-mono text-xs text-blue-700 font-medium mb-4">
                Three Simple Promises
              </p>
              <ul className="divide-y divide-zinc-200">
                {PHILOSOPHY_STATEMENT.threePillars.map((line, idx) => (
                  <li key={line} className="py-3 first:pt-0 last:pb-0 flex items-start gap-3">
                    <span className="font-mono text-xs text-zinc-400 tabular-nums mt-0.5">
                      0{idx + 1}.
                    </span>
                    <span className="font-display text-sm sm:text-base font-semibold text-zinc-950">
                      {line}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Abstract Overview Directory (Links to Dedicated Pages) */}
      <section className="border-b border-zinc-200 bg-zinc-50/50">
        <div className="max-w-[1200px] mx-auto px-6 py-16 lg:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-mono text-zinc-500 mb-2">Explore at Your Pace</p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950">
                Everything Organised Into Clear Sections
              </h2>
            </div>
            <p className="text-sm text-zinc-600 max-w-xs">
              Open any dedicated page below for full details without cluttering your screen.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-zinc-200 bg-white">
            {HOME_PAGE_PREVIEWS.map((item) => (
              <button
                key={item.route}
                type="button"
                onClick={() => onNavigate(item.route)}
                className="group text-left p-7 border-r border-b border-zinc-200 flex flex-col justify-between hover:bg-zinc-50 transition-colors duration-150 cursor-pointer"
              >
                <div>
                  <p className="font-mono text-xs text-blue-700 font-semibold tabular-nums mb-4">
                    {item.index}.
                  </p>
                  <h3 className="font-display text-xl font-semibold text-zinc-950 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed mb-8">{item.summary}</p>
                </div>

                <span className="inline-flex items-center gap-2 text-xs font-medium text-zinc-900 group-hover:text-blue-700 transition-colors">
                  <span>{item.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </button>
            ))}
          </div>

          {/* 1-Glance Comparison Preview */}
          <div className="mt-10 border border-zinc-200 bg-white overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[520px]">
              <thead>
                <tr className="border-b border-zinc-200 bg-zinc-50">
                  <th className="py-3 px-6 font-mono text-xs font-medium text-zinc-500">
                    Conventional AI Vendor
                  </th>
                  <th className="py-3 px-6 font-mono text-xs font-semibold text-blue-700">
                    TENTHOBJECTS
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 text-sm">
                {COMPARISON_ROWS.slice(0, 3).map((row) => (
                  <tr key={row.dimension}>
                    <td className="py-3 px-6 text-zinc-500">{row.conventional}</td>
                    <td className="py-3 px-6 font-semibold text-zinc-950">{row.tenthObjects}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="px-6 py-3 border-t border-zinc-200 bg-zinc-50 flex items-center justify-between">
              <span className="text-xs text-zinc-500">Showing 3 of 6 key differences</span>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="text-xs font-medium text-blue-700 hover:text-blue-800 cursor-pointer"
              >
                See full comparison on Services →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Dedicated Interactive ROI & Cost Reduction Calculator Section */}
      <section id="roi-calculator" className="border-b border-zinc-200 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 py-16 lg:py-20">
          <RoiCalculator onApplyToEstimate={onApplyRoiToEstimator} />
        </div>
      </section>

      {/* 5. Simple Newsletter Signup */}
      <section id="newsletter" className="border-b border-zinc-200 bg-zinc-50/70">
        <div className="max-w-[1200px] mx-auto px-6 py-16 lg:py-20">
          <div className="border border-zinc-200 bg-white p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs text-blue-700 mb-2">
                Newsletter
              </p>
              <h2
                className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 mb-2"
                style={{ textWrap: 'balance' }}
              >
                Practical notes on private AI, without the noise.
              </h2>
              <p className="text-sm text-zinc-600 leading-relaxed max-w-[48ch]">
                Short monthly updates covering real enterprise deployments, lessons learned, and
                simple ways teams cut operational costs safely.
              </p>
            </div>

            <div className="lg:col-span-6">
              {subscribedEmail ? (
                <div className="border border-blue-200 bg-blue-50/40 p-5 flex items-center justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <span className="inline-flex items-center justify-center w-7 h-7 bg-blue-700 text-white shrink-0 mt-0.5">
                      <Check className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-zinc-950">You are subscribed</p>
                      <p className="text-xs text-zinc-600 mt-0.5">
                        Updates will be sent to <span className="font-mono text-zinc-900">{subscribedEmail}</span>.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSubscribedEmail('');
                      try {
                        localStorage.removeItem('tenthobjects_newsletter_email');
                      } catch {
                        // Ignore storage errors
                      }
                    }}
                    className="text-xs font-medium text-zinc-600 hover:text-zinc-950 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Change
                  </button>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="space-y-3" noValidate>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <label htmlFor="overview-newsletter-email" className="sr-only">
                      Work or personal email address
                    </label>
                    <input
                      id="overview-newsletter-email"
                      type="email"
                      value={newsletterEmail}
                      onChange={(e) => {
                        setNewsletterEmail(e.target.value);
                        if (newsletterError) setNewsletterError('');
                      }}
                      placeholder="you@company.com"
                      className="flex-1 px-4 py-3 text-sm border border-zinc-200 bg-white text-zinc-950 focus:outline-none focus:border-blue-700"
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium bg-zinc-950 text-white hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Join Newsletter</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  {newsletterError ? (
                    <p role="alert" className="text-xs font-medium text-red-700">
                      {newsletterError}
                    </p>
                  ) : (
                    <p className="text-xs text-zinc-500">
                      No spam. Unsubscribe anytime.
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
