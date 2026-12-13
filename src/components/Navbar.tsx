import { useCallback, useEffect, useRef } from 'react';
import { observer } from 'mobx-react-lite';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronDown, Menu, Palette, X } from 'lucide-react';
import { useStores } from '../stores/StoreContext';
import type { SectionId } from '../stores/NavigationStore';
import { Container } from '../design-system';
import { ShubriLogo } from './ShubriLogo';

export interface NavbarProps {
  isDev?: boolean;
}

export const Navbar = observer(function Navbar({ isDev = import.meta.env.DEV }: NavbarProps) {
  const { navigationStore } = useStores();
  const location = useLocation();
  const navigate = useNavigate();
  const productsDropdownRef = useRef<HTMLDivElement | null>(null);

  const isHome = location.pathname === '/';
  const isProductRoute =
    location.pathname === '/chisel3d/privacy' ||
    location.pathname === '/chisel3d/terms' ||
    (isHome && navigationStore.activeSection === 'chisel-3d');

  useEffect(() => {
    const handleDocumentClick = (event: MouseEvent) => {
      if (
        productsDropdownRef.current &&
        !productsDropdownRef.current.contains(event.target as Node)
      ) {
        navigationStore.closeProductsMenu();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        navigationStore.closeAllMenus();
      }
    };

    document.addEventListener('click', handleDocumentClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('click', handleDocumentClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [navigationStore]);

  const handleSectionClick = useCallback(
    (section: SectionId) => {
      if (location.pathname !== '/') {
        navigate('/');
        navigationStore.setActiveSection(section);
        navigationStore.closeAllMenus();
        return;
      }
      navigationStore.navigateToSection(section);
    },
    [location.pathname, navigate, navigationStore],
  );

  const handleHomeClick = useCallback(() => {
    navigationStore.setActiveSection('about');
    navigationStore.closeAllMenus();
  }, [navigationStore]);

  const handleToggleMobile = useCallback(() => {
    navigationStore.toggleMobileMenu();
  }, [navigationStore]);

  const handleToggleProducts = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      event.stopPropagation();
      navigationStore.toggleProductsMenu();
    },
    [navigationStore],
  );

  const handleCloseAll = useCallback(() => {
    navigationStore.closeAllMenus();
  }, [navigationStore]);

  const navLinkClass = (active: boolean) =>
    `text-sm font-medium transition-colors duration-200 cursor-pointer rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22E5FF] ${
      active ? 'text-[#22E5FF]' : 'text-[#BAC9CC] hover:text-[#22E5FF]'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#10131A]/85 backdrop-blur-xl">
      <Container className="flex items-center justify-between py-3.5">
        <Link
          to="/"
          onClick={handleHomeClick}
          className="rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22E5FF]"
          aria-label="ShubriAI Home"
        >
          <ShubriLogo variant="horizontal" showTagline />
        </Link>

        {/* Desktop Navigation per DESIGN.md Navigation Maps */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-7 md:flex">
          <button
            type="button"
            onClick={() => handleSectionClick('about')}
            className={navLinkClass(isHome && navigationStore.activeSection === 'about')}
          >
            About
          </button>

          <button
            type="button"
            onClick={() => handleSectionClick('expertise')}
            className={navLinkClass(isHome && navigationStore.activeSection === 'expertise')}
          >
            Expertise
          </button>

          {/* Products Dropdown */}
          <div
            ref={productsDropdownRef}
            id="products-dropdown"
            className="relative"
          >
            <button
              id="products-menu-btn"
              type="button"
              aria-controls="products-menu"
              aria-expanded={navigationStore.productsMenuOpen}
              aria-haspopup="true"
              onClick={handleToggleProducts}
              className={`inline-flex items-center gap-1 ${navLinkClass(isProductRoute)}`}
            >
              <span>Products</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  navigationStore.productsMenuOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {navigationStore.productsMenuOpen && (
              <div
                id="products-menu"
                role="menu"
                className="absolute left-0 top-full z-50 w-60 pt-3"
              >
                <div className="glass-card flex flex-col gap-1 rounded-xl border border-[#3B494C]/60 p-2 shadow-xl">
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => handleSectionClick('chisel-3d')}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22E5FF] ${
                      isHome && navigationStore.activeSection === 'chisel-3d'
                        ? 'border border-[#22E5FF]/25 bg-[#22E5FF]/10 text-[#22E5FF]'
                        : 'text-[#BAC9CC] hover:bg-[#272A31]/60 hover:text-white'
                    }`}
                  >
                    <span>Chisel 3D</span>
                  </button>
                  <Link
                    to="/chisel3d/privacy"
                    role="menuitem"
                    onClick={handleCloseAll}
                    className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22E5FF] ${
                      location.pathname === '/chisel3d/privacy'
                        ? 'border border-[#22E5FF]/25 bg-[#22E5FF]/10 text-[#22E5FF]'
                        : 'text-[#BAC9CC] hover:bg-[#272A31]/60 hover:text-white'
                    }`}
                  >
                    <span>Chisel 3D — Privacy</span>
                  </Link>
                  <Link
                    to="/chisel3d/terms"
                    role="menuitem"
                    onClick={handleCloseAll}
                    className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22E5FF] ${
                      location.pathname === '/chisel3d/terms'
                        ? 'border border-[#22E5FF]/25 bg-[#22E5FF]/10 text-[#22E5FF]'
                        : 'text-[#BAC9CC] hover:bg-[#272A31]/60 hover:text-white'
                    }`}
                  >
                    <span>Chisel 3D — Terms</span>
                  </Link>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleSectionClick('leadership')}
            className={navLinkClass(isHome && navigationStore.activeSection === 'leadership')}
          >
            Leadership
          </button>

          <button
            type="button"
            onClick={() => handleSectionClick('contact')}
            className={navLinkClass(isHome && navigationStore.activeSection === 'contact')}
          >
            Contact
          </button>

          {isDev && (
            <Link
              to="/design-system"
              data-testid="dev-design-system-link"
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[11px] font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22E5FF] ${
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

        {/* Right Actions: Back to Home on sub-pages + 44x44px Mobile Menu Button */}
        <div className="flex items-center gap-3">
          {!isHome && (
            <Link
              to="/"
              onClick={handleHomeClick}
              data-testid="header-back-home"
              className="inline-flex items-center gap-2 rounded-lg border border-[#3B494C]/70 bg-[#191C22]/80 px-3.5 py-2 font-mono text-xs font-medium text-[#E1E2EB] transition-all duration-200 hover:border-[#22E5FF]/60 hover:text-[#22E5FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22E5FF]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
          )}

          <button
            id="mobile-menu-btn"
            type="button"
            onClick={handleToggleMobile}
            aria-controls="mobile-menu"
            aria-expanded={navigationStore.mobileMenuOpen}
            aria-label={
              navigationStore.mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#3B494C]/70 bg-[#191C22]/80 text-[#E1E2EB] transition-colors hover:border-[#22E5FF]/60 hover:text-[#22E5FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22E5FF] md:hidden"
          >
            {navigationStore.mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      {/* Mobile Navigation Drawer */}
      {navigationStore.mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-[#3B494C]/40 bg-[#0B0E14]/95 px-6 py-4 backdrop-blur-md md:hidden"
          data-testid="mobile-menu"
        >
          <div className="flex flex-col space-y-2.5">
            <button
              type="button"
              onClick={() => handleSectionClick('about')}
              className="rounded-lg px-3 py-2 text-left text-sm font-medium text-[#BAC9CC] transition-colors hover:bg-white/[0.05] hover:text-[#22E5FF]"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => handleSectionClick('expertise')}
              className="rounded-lg px-3 py-2 text-left text-sm font-medium text-[#BAC9CC] transition-colors hover:bg-white/[0.05] hover:text-[#22E5FF]"
            >
              Expertise
            </button>

            <div className="flex flex-col space-y-1.5 px-3 py-1">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#859396]">
                Products
              </span>
              <div className="flex flex-col space-y-1.5 border-l border-[#3B494C]/50 pl-3">
                <button
                  type="button"
                  onClick={() => handleSectionClick('chisel-3d')}
                  className="py-1 text-left text-sm font-medium text-[#BAC9CC] transition-colors hover:text-[#22E5FF]"
                >
                  Chisel 3D
                </button>
                <Link
                  to="/chisel3d/privacy"
                  onClick={handleCloseAll}
                  className={`py-1 text-sm font-medium transition-colors ${
                    location.pathname === '/chisel3d/privacy'
                      ? 'text-[#22E5FF]'
                      : 'text-[#BAC9CC] hover:text-[#22E5FF]'
                  }`}
                >
                  Chisel 3D — Privacy
                </Link>
                <Link
                  to="/chisel3d/terms"
                  onClick={handleCloseAll}
                  className={`py-1 text-sm font-medium transition-colors ${
                    location.pathname === '/chisel3d/terms'
                      ? 'text-[#22E5FF]'
                      : 'text-[#BAC9CC] hover:text-[#22E5FF]'
                  }`}
                >
                  Chisel 3D — Terms
                </Link>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleSectionClick('leadership')}
              className="rounded-lg px-3 py-2 text-left text-sm font-medium text-[#BAC9CC] transition-colors hover:bg-white/[0.05] hover:text-[#22E5FF]"
            >
              Leadership
            </button>
            <button
              type="button"
              onClick={() => handleSectionClick('contact')}
              className="rounded-lg px-3 py-2 text-left text-sm font-medium text-[#BAC9CC] transition-colors hover:bg-white/[0.05] hover:text-[#22E5FF]"
            >
              Contact
            </button>

            {isDev && (
              <Link
                to="/design-system"
                onClick={handleCloseAll}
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
