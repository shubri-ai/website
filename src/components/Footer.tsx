import { memo } from 'react';
import { Link } from 'react-router-dom';
import { Container } from '../design-system';
import { ShubriLogo } from './ShubriLogo';

export interface FooterProps {
  isDev?: boolean;
}

export const Footer = memo(function Footer({ isDev = import.meta.env.DEV }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-[#080B10] py-12">
      <Container className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
        <div>
          <ShubriLogo variant="horizontal" showTagline />
          <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#94A3B8]">
            Independent AI software &amp; custom SLM/LLM engineering studio. Makers of Chisel 3D.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-[#94A3B8]">
          <Link to="/" className="transition hover:text-[#22E5FF]">
            Home
          </Link>
          <Link to="/chisel3d/privacy" className="transition hover:text-[#22E5FF]">
            Chisel 3D Privacy Policy
          </Link>
          <Link to="/chisel3d/terms" className="transition hover:text-[#22E5FF]">
            Chisel 3D Terms of Use
          </Link>
          {isDev && (
            <Link
              to="/design-system"
              className="font-mono text-[#E4C5FF] transition hover:text-[#22E5FF]"
            >
              Design System (Dev)
            </Link>
          )}
          <a href="mailto:support@shubri.com" className="transition hover:text-[#22E5FF]">
            support@shubri.com
          </a>
          <span className="hidden text-slate-700 sm:inline">·</span>
          <span>© {year} ShubriAI. All rights reserved.</span>
        </div>
      </Container>
    </footer>
  );
});

Footer.displayName = 'Footer';
