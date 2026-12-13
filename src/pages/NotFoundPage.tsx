import { memo } from 'react';
import { Link } from 'react-router-dom';
import { Container } from '../design-system';

export const NotFoundPage = memo(function NotFoundPage() {
  return (
    <main className="py-24">
      <Container size="narrow" className="flex min-h-[50vh] flex-col items-center justify-center text-center">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#22E5FF]">404</p>
        <h1 className="type-headline-lg mt-3 text-white">Page not found</h1>
        <p className="mt-3 text-sm text-[#94A3B8]">
          The route you requested doesn&apos;t exist on ShubriAI.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="rounded-lg bg-gradient-to-r from-[#22E5FF] to-[#6366F1] px-5 py-2.5 text-sm font-semibold text-[#0B0E14]"
          >
            Go Home
          </Link>
          <Link
            to="/chisel3d/privacy"
            className="rounded-lg border border-white/[0.12] bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-[#E1E2EB] hover:border-[#22E5FF]/50"
          >
            Chisel 3D Privacy
          </Link>
        </div>
      </Container>
    </main>
  );
});

NotFoundPage.displayName = 'NotFoundPage';
