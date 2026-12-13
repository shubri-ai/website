import { useCallback, useEffect, useRef } from 'react';
import { observer } from 'mobx-react-lite';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronDown, ChevronRight, FileText, Menu, Palette, ShieldCheck, X } from 'lucide-react';
import { useStores } from '../stores/StoreContext';
import type { SectionId } from '../stores/NavigationStore';
import { Container } from '../design-system';
import { ShubriLogo } from './ShubriLogo';

// Chisel 3D legal pages, reachable from the Products menu (Stitch nav spec, 2026-12-13).
const CHISEL_LEGAL_LINKS = [
  {
    to: '/chisel3d/privacy',
    label: 'Privacy Policy',
    caption: 'How Chisel 3D handles your data',
    Icon: ShieldCheck,
    iconClass: 'text-[#22E5FF]',
  },
  {
    to: '/chisel3d/terms',
    label: 'Terms of Use',
    caption: 'Licence, subscriptions and your rights',
    Icon: FileText,
    iconClass: 'text-[#E4C5FF]',
  },
] as const;

export interface NavbarProps {
  isDev?: boolean;
}

export const Navbar = observer(function Navbar({ isDev = import.meta.env.DEV }: NavbarProps) {
  const { navigationStore } = useStores();
  const location = useLocation();
  const navigate = useNavigate();
  const productsDropdownRef = useRef<HTMLDivElement | null>(null);

  const isHome = location.pathname === '/';
  const isChiselSection = isHome && navigationStore.activeSection === 'chisel-3d';
  const isProductRoute =
    isChiselSection || CHISEL_LEGAL_LINKS.some((link) => link.to === location.pathname);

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
        // The section only exists once the home page renders; ScrollManager scrolls to it then.
        navigationStore.setPendingSection(section);
        navigationStore.setActiveSection(section);
        navigationStore.closeAllMenus();
        navigate('/');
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
                className="absolute left-0 top-full z-50 w-80 pt-3"
              >
                <div className="flex flex-col rounded-xl border border-[#334155] bg-[#0B0E14] p-2 shadow-[0_16px_40px_rgba(0,0,0,0.6)]">
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => handleSectionClick('chisel-3d')}
                    className={`group flex w-full items-center gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22E5FF] ${
                      isChiselSection
                        ? 'border-[#22E5FF]/30 bg-[#22E5FF]/10'
                        : 'border-transparent hover:border-[#22E5FF]/30 hover:bg-[#161B24]'
                    }`}
                  >
                    <img
                      src="/chisel-3d-app-icon.svg"
                      alt=""
                      aria-hidden="true"
                      className="h-9 w-9 shrink-0 rounded-lg"
                    />
                    <span className="flex min-w-0 flex-col">
                      <span className="text-sm font-semibold text-white group-hover:text-[#22E5FF]">
                        Chisel 3D
                      </span>
                      <span className="text-xs text-[#94A3B8]">Offline 3D CAD for tablets &amp; phones</span>
                    </span>
                    <ChevronRight
                      className="ml-auto h-4 w-4 shrink-0 text-[#64748B] group-hover:text-[#22E5FF]"
                      aria-hidden="true"
                    />
                  </button>

                  <div className="mx-1 my-2 border-t border-[#1E293B]" role="separator" />
                  <p className="pb-1 pl-14 font-mono text-[11px] uppercase tracking-wider text-[#859396]">
                    Legal
                  </p>
                  {CHISEL_LEGAL_LINKS.map(({ to, label, caption, Icon, iconClass }) => {
                    const active = location.pathname === to;
                    return (
                      <Link
                        key={to}
                        to={to}
                        role="menuitem"
                        aria-current={active ? 'page' : undefined}
                        onClick={handleCloseAll}
                        className={`group flex items-start gap-3 rounded-lg py-2 pl-5 pr-3 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22E5FF] ${
                          active ? 'bg-[#22E5FF]/10' : 'hover:bg-[#1D2026]'
                        }`}
                      >
                        <Icon className={`ml-1.5 mt-0.5 h-4 w-4 shrink-0 ${iconClass}`} aria-hidden="true" />
                        <span className="flex flex-col pl-2">
                          <span
                            className={`text-sm font-medium ${
                              active ? 'text-[#22E5FF]' : 'text-[#E1E2EB] group-hover:text-[#22E5FF]'
                            }`}
                          >
                            {label}
                          </span>
                          <span className="text-xs text-[#94A3B8]">{caption}</span>
                        </span>
                      </Link>
                    );
                  })}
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
          className="border-t border-[#334155] bg-[#0B0E14] px-6 py-4 md:hidden"
          data-testid="mobile-menu"
        >
          <div className="flex flex-col space-y-2.5">
            <button
              type="button"
              onClick={() => handleSectionClick('about')}
              className="min-h-11 rounded-lg px-3 py-2 text-left text-sm font-medium text-[#BAC9CC] transition-colors hover:bg-white/[0.05] hover:text-[#22E5FF]"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => handleSectionClick('expertise')}
              className="min-h-11 rounded-lg px-3 py-2 text-left text-sm font-medium text-[#BAC9CC] transition-colors hover:bg-white/[0.05] hover:text-[#22E5FF]"
            >
              Expertise
            </button>

            <div className="flex flex-col space-y-1.5 px-3 py-1">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#859396]">
                Products
              </span>
              <button
                type="button"
                onClick={() => handleSectionClick('chisel-3d')}
                className="flex min-h-11 items-center gap-3 rounded-lg py-1 text-left text-sm font-medium text-[#E1E2EB] transition-colors hover:text-[#22E5FF]"
              >
                <img
                  src="/chisel-3d-app-icon.svg"
                  alt=""
                  aria-hidden="true"
                  className="h-7 w-7 shrink-0 rounded-md"
                />
                Chisel 3D
              </button>
              <div className="ml-3.5 flex flex-col border-l border-[#334155] pl-4">
                {CHISEL_LEGAL_LINKS.map(({ to, label, Icon, iconClass }) => (
                  <Link
                    key={to}
                    to={to}
                    onClick={handleCloseAll}
                    aria-current={location.pathname === to ? 'page' : undefined}
                    className={`flex min-h-11 items-center gap-2.5 text-sm transition-colors hover:text-[#22E5FF] ${
                      location.pathname === to ? 'text-[#22E5FF]' : 'text-[#BAC9CC]'
                    }`}
                  >
                    <Icon className={`h-4 w-4 shrink-0 ${iconClass}`} aria-hidden="true" />
                    {label}
                  </Link>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleSectionClick('leadership')}
              className="min-h-11 rounded-lg px-3 py-2 text-left text-sm font-medium text-[#BAC9CC] transition-colors hover:bg-white/[0.05] hover:text-[#22E5FF]"
            >
              Leadership
            </button>
            <button
              type="button"
              onClick={() => handleSectionClick('contact')}
              className="min-h-11 rounded-lg px-3 py-2 text-left text-sm font-medium text-[#BAC9CC] transition-colors hover:bg-white/[0.05] hover:text-[#22E5FF]"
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
