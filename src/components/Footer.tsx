import { memo, useCallback } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Container } from '../design-system';
import { useStores } from '../stores/StoreContext';
import type { SectionId } from '../stores/NavigationStore';
import { ShubriLogo } from './ShubriLogo';

export interface FooterProps {
  isDev?: boolean;
}

export const Footer = memo(function Footer({ isDev = import.meta.env.DEV }: FooterProps) {
  const { navigationStore } = useStores();
  const location = useLocation();
  const navigate = useNavigate();

  const handleAnchor = useCallback(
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

  return (
    <footer className="mt-auto border-t border-[#3B494C]/50 bg-[#0B0E14] py-10">
      <Container className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
        <div>
          <Link
            to="/"
            onClick={() => handleAnchor('about')}
            className="inline-block rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22E5FF]"
            aria-label="ShubriAI Home"
          >
            <ShubriLogo variant="horizontal" showTagline />
          </Link>
          <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#94A3B8]">
            Independent AI software &amp; custom SLM/LLM engineering studio. Makers of Chisel 3D.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs text-[#94A3B8]">
          <button
            type="button"
            onClick={() => handleAnchor('about')}
            className="cursor-pointer transition hover:text-[#22E5FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22E5FF] rounded"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => handleAnchor('expertise')}
            className="cursor-pointer transition hover:text-[#22E5FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22E5FF] rounded"
          >
            Expertise
          </button>
          <button
            type="button"
            onClick={() => handleAnchor('chisel-3d')}
            className="cursor-pointer transition hover:text-[#22E5FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22E5FF] rounded"
          >
            Chisel 3D
          </button>
          <Link
            to="/chisel3d/privacy"
            className="transition hover:text-[#22E5FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22E5FF] rounded"
          >
            Chisel 3D Privacy Policy
          </Link>
          <Link
            to="/chisel3d/terms"
            className="transition hover:text-[#22E5FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22E5FF] rounded"
          >
            Chisel 3D Terms
          </Link>
          <Link
            to="/privacy"
            className={`transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22E5FF] rounded ${
              location.pathname === '/privacy'
                ? 'font-semibold text-[#22E5FF]'
                : 'hover:text-[#22E5FF]'
            }`}
          >
            Privacy Policy
          </Link>
          {isDev && (
            <Link
              to="/design-system"
              className="font-mono text-[#E4C5FF] transition hover:text-[#22E5FF]"
            >
              Design System (Dev)
            </Link>
          )}
          <a
            href="mailto:support@shubri.ai"
            className="transition hover:text-[#22E5FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22E5FF] rounded"
          >
            support@shubri.ai
          </a>
          <span className="hidden text-slate-700 sm:inline">·</span>
          <span>© 2026 ShubriAI. All rights reserved.</span>
        </div>
      </Container>
    </footer>
  );
});

Footer.displayName = 'Footer';
