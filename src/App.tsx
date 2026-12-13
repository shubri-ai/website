import { memo } from 'react';
import { Route, Routes } from 'react-router-dom';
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

export const App = memo(function App({ isDev = import.meta.env.DEV }: AppProps) {
  return (
    <div className="bg-shubri-grid flex min-h-screen flex-col text-[#E1E2EB]">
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
