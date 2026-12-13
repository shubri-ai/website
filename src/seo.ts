// Per-page title and description. scripts/prerender.mjs writes one static HTML file per entry
// (so search engines and AI assistants that don't run JavaScript see the full page) and the sitemap.
// A new route must be added here too, or it is served as the 404 page.
export const SITE_URL = 'https://shubri.ai';

export interface PageMeta {
  path: string;
  /** Output file inside dist/. */
  file: string;
  title: string;
  description: string;
  noindex?: boolean;
}

export const PAGES: PageMeta[] = [
  {
    path: '/',
    file: 'index.html',
    title: 'ShubriAI — Universal Intelligence | Makers of Chisel 3D',
    description:
      'ShubriAI builds focused AI-driven applications and custom Small & Large Language Models (SLMs & LLMs). Makers of Chisel 3D, a precise offline 3D CAD app.',
  },
  {
    path: '/privacy',
    file: 'privacy.html',
    title: 'Privacy Policy | ShubriAI',
    description: 'How the ShubriAI website handles information, and how to contact us about privacy.',
  },
  {
    path: '/chisel3d/privacy',
    file: 'chisel3d/privacy.html',
    title: 'Chisel 3D Privacy Policy | ShubriAI',
    description:
      'How the Chisel 3D CAD app handles your data: designs stay on your device, usage analytics and crash reports only with consent, purchases through the app store.',
  },
  {
    path: '/chisel3d/terms',
    file: 'chisel3d/terms.html',
    title: 'Chisel 3D Terms of Use | ShubriAI',
    description: 'Terms for using the Chisel 3D CAD app, including subscriptions, acceptable use and liability.',
  },
  {
    path: '/404',
    file: '404.html',
    title: 'Page not found | ShubriAI',
    description: 'This page does not exist on ShubriAI.',
    noindex: true,
  },
];

export function metaFor(pathname: string): PageMeta {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  return PAGES.find((p) => p.path === path) ?? PAGES[PAGES.length - 1];
}
