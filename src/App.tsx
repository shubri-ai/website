import { Route, Routes } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ChiselPrivacyPage } from './pages/ChiselPrivacyPage';
import { ChiselTermsPage } from './pages/ChiselTermsPage';
import { NotFoundPage } from './pages/NotFoundPage';

export function App() {
  return (
    <div className="bg-shubri-grid flex min-h-screen flex-col text-slate-100">
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/chisel3d/privacy" element={<ChiselPrivacyPage />} />
          <Route path="/chisel3d/terms" element={<ChiselTermsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;
