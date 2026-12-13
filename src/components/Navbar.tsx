import { observer } from 'mobx-react-lite';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, ShieldCheck, X } from 'lucide-react';
import { useStores } from '../stores/StoreContext';
import type { SectionId } from '../stores/NavigationStore';
import { ShubriLogo } from './ShubriLogo';

const NAV_ITEMS: Array<{ id: SectionId; label: string }> = [
  { id: 'expertise', label: 'Expertise' },
  { id: 'chisel3d', label: 'Chisel 3D' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar = observer(function Navbar() {
  const { navigationStore } = useStores();
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionClick = (section: SectionId) => {
    if (location.pathname !== '/') {
      navigate('/');
      navigationStore.setActiveSection(section);
      navigationStore.closeMobileMenu();
      return;
    }
    navigationStore.navigateToSection(section);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#0B0E14]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => navigationStore.setActiveSection('home')}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-lg"
          aria-label="ShubriAI Home"
        >
          <ShubriLogo variant="horizontal" showTagline />
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive =
              location.pathname === '/' && navigationStore.activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSectionClick(item.id)}
                className={`text-sm font-medium transition-colors cursor-pointer ${
                  isActive ? 'text-cyan-300' : 'text-slate-300 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <Link
            to="/chisel3d/privacy"
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
              location.pathname === '/chisel3d/privacy'
                ? 'border-cyan-400/60 bg-cyan-500/15 text-cyan-200'
                : 'border-slate-700/80 bg-slate-900/70 text-slate-300 hover:border-cyan-400/40 hover:text-white'
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
            Chisel 3D Privacy
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => navigationStore.toggleMobileMenu()}
          className="inline-flex items-center justify-center rounded-lg border border-slate-800 bg-slate-900/70 p-2 text-slate-300 hover:text-white md:hidden"
          aria-label={navigationStore.mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={navigationStore.mobileMenuOpen}
        >
          {navigationStore.mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {navigationStore.mobileMenuOpen && (
        <div
          className="border-t border-slate-800 bg-[#0D1119] px-4 py-4 md:hidden"
          data-testid="mobile-menu"
        >
          <div className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSectionClick(item.id)}
                className="rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-200 hover:bg-slate-800/70"
              >
                {item.label}
              </button>
            ))}
            <Link
              to="/chisel3d/privacy"
              onClick={() => navigationStore.closeMobileMenu()}
              className="inline-flex items-center gap-2 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-2 text-sm font-medium text-cyan-200"
            >
              <ShieldCheck className="h-4 w-4 text-cyan-400" aria-hidden="true" />
              Chisel 3D Privacy Policy
            </Link>
          </div>
        </div>
      )}
    </header>
  );
});
