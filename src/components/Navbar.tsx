import { useCallback } from 'react';
import { observer } from 'mobx-react-lite';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Palette, ShieldCheck, X } from 'lucide-react';
import { useStores } from '../stores/StoreContext';
import type { SectionId } from '../stores/NavigationStore';
import { Container } from '../design-system';
import { ShubriLogo } from './ShubriLogo';

const NAV_ITEMS: Array<{ id: SectionId; label: string }> = [
  { id: 'expertise', label: 'Expertise' },
  { id: 'chisel3d', label: 'Chisel 3D' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'contact', label: 'Contact' },
];

export interface NavbarProps {
  isDev?: boolean;
}

export const Navbar = observer(function Navbar({ isDev = import.meta.env.DEV }: NavbarProps) {
  const { navigationStore } = useStores();
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionClick = useCallback(
    (section: SectionId) => {
      if (location.pathname !== '/') {
        navigate('/');
        navigationStore.setActiveSection(section);
        navigationStore.closeMobileMenu();
        return;
      }
      navigationStore.navigateToSection(section);
    },
    [location.pathname, navigate, navigationStore],
  );

  const handleHomeClick = useCallback(() => {
    navigationStore.setActiveSection('home');
  }, [navigationStore]);

  const handleToggleMobile = useCallback(() => {
    navigationStore.toggleMobileMenu();
  }, [navigationStore]);

  const handleCloseMobile = useCallback(() => {
    navigationStore.closeMobileMenu();
  }, [navigationStore]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#0B0E14]/85 backdrop-blur-xl">
      <Container className="flex items-center justify-between py-3.5">
        <Link
          to="/"
          onClick={handleHomeClick}
          className="rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22E5FF]"
          aria-label="ShubriAI Home"
        >
          <ShubriLogo variant="horizontal" showTagline />
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive =
              location.pathname === '/' && navigationStore.activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSectionClick(item.id)}
                className={`text-sm font-medium transition-colors cursor-pointer ${
                  isActive ? 'text-[#22E5FF]' : 'text-[#BAC9CC] hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}

          <Link
            to="/chisel3d/privacy"
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-medium transition-all ${
              location.pathname === '/chisel3d/privacy'
                ? 'border-[#22E5FF]/50 bg-[#22E5FF]/15 text-[#22E5FF]'
                : 'border-white/[0.12] bg-white/[0.04] text-[#BAC9CC] hover:border-[#22E5FF]/40 hover:text-white'
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#22E5FF]" aria-hidden="true" />
            Chisel 3D Privacy
          </Link>

          {isDev && (
            <Link
              to="/design-system"
              data-testid="dev-design-system-link"
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[11px] font-medium transition-all ${
                location.pathname === '/design-system'
                  ? 'border-[#A855F7]/60 bg-[#A855F7]/20 text-[#E4C5FF]'
                  : 'border-[#A855F7]/30 bg-[#A855F7]/10 text-[#E4C5FF] hover:border-[#A855F7]/60'
              }`}
            >
              <Palette className="h-3.5 w-3.5" aria-hidden="true" />
              DS Panel (Dev)
            </Link>
          )}
        </nav>

        <button
          type="button"
          onClick={handleToggleMobile}
          className="inline-flex items-center justify-center rounded-lg border border-white/[0.12] bg-white/[0.04] p-2 text-[#BAC9CC] hover:text-white md:hidden"
          aria-label={
            navigationStore.mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
          }
          aria-expanded={navigationStore.mobileMenuOpen}
        >
          {navigationStore.mobileMenuOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </Container>

      {navigationStore.mobileMenuOpen && (
        <div
          className="border-t border-white/[0.08] bg-[#10131A] px-6 py-4 md:hidden"
          data-testid="mobile-menu"
        >
          <div className="flex flex-col gap-2.5">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSectionClick(item.id)}
                className="rounded-lg px-3 py-2 text-left text-sm font-medium text-[#E1E2EB] hover:bg-white/[0.05]"
              >
                {item.label}
              </button>
            ))}
            <Link
              to="/chisel3d/privacy"
              onClick={handleCloseMobile}
              className="inline-flex items-center gap-2 rounded-lg border border-[#22E5FF]/30 bg-[#22E5FF]/10 px-3 py-2 text-sm font-medium text-[#22E5FF]"
            >
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Chisel 3D Privacy Policy
            </Link>
            <Link
              to="/chisel3d/terms"
              onClick={handleCloseMobile}
              className="inline-flex items-center gap-2 rounded-lg border border-white/[0.1] bg-white/[0.04] px-3 py-2 text-sm font-medium text-[#BAC9CC]"
            >
              Chisel 3D Terms of Use
            </Link>
            {isDev && (
              <Link
                to="/design-system"
                onClick={handleCloseMobile}
                className="inline-flex items-center gap-2 rounded-lg border border-[#A855F7]/30 bg-[#A855F7]/10 px-3 py-2 font-mono text-xs font-medium text-[#E4C5FF]"
              >
                <Palette className="h-4 w-4" aria-hidden="true" />
                Design System Panel (Dev)
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
});
