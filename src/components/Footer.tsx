import { Link } from 'react-router-dom';
import { ShubriLogo } from './ShubriLogo';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/80 bg-[#080B10] py-12">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
        <div>
          <ShubriLogo variant="horizontal" showTagline />
          <p className="mt-3 max-w-sm text-xs leading-relaxed text-slate-400">
            Independent AI software &amp; custom SLM/LLM engineering studio. Makers of Chisel 3D.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-slate-400">
          <Link to="/" className="transition hover:text-cyan-300">
            Home
          </Link>
          <Link to="/chisel3d/privacy" className="transition hover:text-cyan-300">
            Chisel 3D Privacy Policy
          </Link>
          <Link to="/chisel3d/terms" className="transition hover:text-cyan-300">
            Chisel 3D Terms of Use
          </Link>
          <a href="mailto:support@shubri.com" className="transition hover:text-cyan-300">
            support@shubri.com
          </a>
          <span className="text-slate-600">·</span>
          <span>© {year} ShubriAI. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
