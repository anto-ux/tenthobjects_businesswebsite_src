import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HomeOverview } from './components/HomeOverview';
import { CapabilitiesMatrix } from './components/CapabilitiesMatrix';
import { PlatformSection } from './components/PlatformSection';
import { WorkflowSection } from './components/WorkflowSection';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { CaseStudyModal } from './components/CaseStudyModal';
import { EstimatorDrawer } from './components/EstimatorDrawer';
import { Footer } from './components/Footer';
import type { RoiSummary } from './components/RoiCalculator';
import type { CaseStudy, EstimatorTrack, PageRoute } from './data/tenthObjectsData';

const VALID_PAGES: PageRoute[] = ['home', 'services', 'platform', 'workflow', 'portfolio'];

function readRouteFromHash(): PageRoute {
  const raw = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (VALID_PAGES.includes(raw as PageRoute)) {
    return raw as PageRoute;
  }
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() => readRouteFromHash());
  const [estimatorOpen, setEstimatorOpen] = useState(false);
  const [estimatorTrack, setEstimatorTrack] = useState<EstimatorTrack['id']>('hybrid');
  const [estimatorTab, setEstimatorTab] = useState<'scope' | 'roi'>('scope');
  const [roiSummary, setRoiSummary] = useState<RoiSummary | null>(null);
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(readRouteFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageRoute) => {
    setCurrentPage(page);
    window.location.hash = page === 'home' ? '/' : `/${page}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenEstimator = (
    presetTrack?: EstimatorTrack['id'],
    tab: 'scope' | 'roi' = 'scope'
  ) => {
    if (presetTrack) {
      setEstimatorTrack(presetTrack);
    }
    setEstimatorTab(tab);
    setEstimatorOpen(true);
  };

  const handleApplyRoiFromHome = (summary: RoiSummary) => {
    setRoiSummary(summary);
    setEstimatorTab('scope');
    setEstimatorOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-zinc-950 flex flex-col">
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenEstimator={() => handleOpenEstimator('hybrid', 'scope')}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomeOverview
            onNavigate={handleNavigate}
            onOpenEstimator={() => handleOpenEstimator('hybrid', 'scope')}
            onApplyRoiToEstimator={handleApplyRoiFromHome}
          />
        )}

        {currentPage === 'services' && (
          <CapabilitiesMatrix onOpenEstimator={(track) => handleOpenEstimator(track, 'scope')} />
        )}

        {currentPage === 'platform' && (
          <PlatformSection onOpenEstimator={(track) => handleOpenEstimator(track, 'scope')} />
        )}

        {currentPage === 'workflow' && (
          <WorkflowSection onOpenEstimator={() => handleOpenEstimator('hybrid', 'scope')} />
        )}

        {currentPage === 'portfolio' && (
          <CaseStudiesSection onSelectStudy={setActiveStudy} />
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenEstimator={() => handleOpenEstimator('hybrid', 'scope')}
      />

      <CaseStudyModal
        study={activeStudy}
        onClose={() => setActiveStudy(null)}
        onScopeSimilar={(track) => handleOpenEstimator(track, 'scope')}
      />

      <EstimatorDrawer
        isOpen={estimatorOpen}
        initialTrack={estimatorTrack}
        initialTab={estimatorTab}
        initialRoi={roiSummary}
        onClose={() => setEstimatorOpen(false)}
      />
    </div>
  );
}
