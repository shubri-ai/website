// @vitest-environment node
import { render } from '../entry-server';
import { metaFor, PAGES } from '../seo';

describe('prerender', () => {
  it.each(PAGES.map((p) => [p.path, p]))('renders %s to HTML with its heading', (path, page) => {
    const html = render(path);
    expect(html).toContain('<h1');
    expect(page.title.length).toBeGreaterThan(0);
    expect(page.description.length).toBeGreaterThan(0);
  });

  it('puts the full Chisel 3D privacy text in the HTML', () => {
    const html = render('/chisel3d/privacy');
    expect(html).toContain('Chisel 3D — Privacy Policy');
    expect(html).toContain('PostHog');
  });

  it('maps paths to page meta, unknown paths to the 404 page', () => {
    expect(metaFor('/chisel3d/terms/').path).toBe('/chisel3d/terms');
    expect(metaFor('/').path).toBe('/');
    expect(metaFor('/nope').noindex).toBe(true);
  });

  it('gives every page a unique title and output file', () => {
    expect(new Set(PAGES.map((p) => p.title)).size).toBe(PAGES.length);
    expect(new Set(PAGES.map((p) => p.file)).size).toBe(PAGES.length);
  });
});
