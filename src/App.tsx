import { memo, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { useStores } from './stores/StoreContext';
import { metaFor } from './seo';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ChiselPrivacyPage } from './pages/ChiselPrivacyPage';
import { ChiselTermsPage } from './pages/ChiselTermsPage';
import { ShubriPrivacyPage } from './pages/ShubriPrivacyPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { DesignSystemPanel } from './design-system/DesignSystemPanel';

export interface AppProps {
  isDev?: boolean;
}

/** On every route change: scroll to the section a nav click asked for, or to the top of the new page. */
function ScrollManager() {
  const { pathname } = useLocation();
  const { navigationStore } = useStores();

  useEffect(() => {
    document.title = metaFor(pathname).title;
    const pending = navigationStore.pendingSection;
    if (pathname === '/' && pending) {
      const frame = requestAnimationFrame(() => {
        navigationStore.setPendingSection(null);
        navigationStore.navigateToSection(pending);
      });
      return () => cancelAnimationFrame(frame);
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    return undefined;
  }, [pathname, navigationStore]);

  return null;
}

export const App = memo(function App({ isDev = import.meta.env.DEV }: AppProps) {
  return (
    <div className="bg-shubri-grid flex min-h-screen flex-col text-[#E1E2EB]">
      <ScrollManager />
      <Navbar isDev={isDev} />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/privacy" element={<ShubriPrivacyPage />} />
          <Route path="/chisel3d/privacy" element={<ChiselPrivacyPage />} />
          <Route path="/chisel3d/terms" element={<ChiselTermsPage />} />
          {isDev && <Route path="/design-system" element={<DesignSystemPanel />} />}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
      <Footer isDev={isDev} />
    </div>
  );
});

App.displayName = 'App';

export default App;
