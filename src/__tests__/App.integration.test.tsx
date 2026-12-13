import { describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { StoreProvider } from '../stores/StoreContext';
import { RootStore } from '../stores/RootStore';
import App from '../App';

function renderApp(initialEntries: string[] = ['/'], isDev = false) {
  const store = new RootStore();
  return {
    store,
    ...render(
      <StoreProvider store={store}>
        <MemoryRouter initialEntries={initialEntries}>
          <App isDev={isDev} />
        </MemoryRouter>
      </StoreProvider>,
    ),
  };
}

describe('ShubriAI Website Integration', () => {
  it('renders homepage, supports interactive Chisel 3D exploration, waitlist, and contact flows', async () => {
    const user = userEvent.setup();
    renderApp(['/']);

    // Hero + attached logo asset + Chisel 3D vector app icon
    expect(screen.getByRole('heading', { name: /focused ai software/i })).toBeInTheDocument();
    expect(
      screen.getByAltText(/shubriai universal intelligence brand emblem/i),
    ).toBeInTheDocument();
    expect(screen.getByAltText(/chisel 3d app icon/i)).toBeInTheDocument();

    // Filter Chisel 3D capabilities
    await user.click(screen.getByRole('tab', { name: /print & export/i }));
    expect(screen.getByTestId('capability-print-preview')).toBeInTheDocument();
    expect(screen.getByTestId('capability-multi-export')).toBeInTheDocument();
    expect(screen.queryByTestId('capability-sketch-constraints')).not.toBeInTheDocument();

    // Inspect export format DXF
    await user.click(screen.getByRole('button', { name: '.DXF' }));
    const exportDetail = screen.getByTestId('export-format-detail');
    expect(within(exportDetail).getByText(/drawing exchange format/i)).toBeInTheDocument();

    // Switch plan highlight to Pro
    await user.click(screen.getByTestId('plan-card-pro'));
    expect(screen.getByTestId('plan-card-pro').className).toContain('border-[#22E5FF]/60');

    // Submit Chisel 3D waitlist with invalid then valid email
    await user.click(screen.getByRole('button', { name: /app store \(ios\)/i }));
    await user.type(screen.getByLabelText(/email address for chisel 3d launch alert/i), 'bad');
    await user.click(screen.getByRole('button', { name: /notify me on release/i }));
    expect(screen.getByRole('alert')).toHaveTextContent(/valid email/i);

    await user.clear(screen.getByLabelText(/email address for chisel 3d launch alert/i));
    await user.type(
      screen.getByLabelText(/email address for chisel 3d launch alert/i),
      'designer@cad.io',
    );
    await user.click(screen.getByRole('button', { name: /notify me on release/i }));
    expect(screen.getByRole('status')).toHaveTextContent(/on the list/i);

    // Submit Contact form (first invalid to verify error alert, then valid)
    await user.click(screen.getByRole('button', { name: /send message/i }));
    expect(screen.getByRole('alert')).toHaveTextContent(/name or organization/i);

    await user.type(screen.getByLabelText(/name or organization/i), 'Horizon Labs');
    await user.type(screen.getByLabelText(/^email address$/i), 'team@horizon.ai');
    await user.selectOptions(screen.getByLabelText(/topic/i), 'custom-llm');
    await user.type(
      screen.getByLabelText(/project details/i),
      'Interested in building a compact on-device SLM for field diagnostics.',
    );
    await user.click(screen.getByRole('button', { name: /send message/i }));
    expect(screen.getByText(/your note has been recorded/i)).toBeInTheDocument();

    // Hero CTA buttons trigger section navigation cleanly
    await user.click(screen.getByRole('button', { name: /explore chisel 3d/i }));
    await user.click(screen.getByRole('button', { name: /our capabilities/i }));
  });

  it('supports Products dropdown, Escape closing, mobile drawer, and cross-page legal flows', async () => {
    const user = userEvent.setup();
    renderApp(['/']);

    // Open desktop Products dropdown, test Escape closing; the menu has exactly one product
    const productsBtn = screen.getByRole('button', { name: /products/i });
    await user.click(productsBtn);
    expect(screen.getByRole('menu')).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();

    await user.click(productsBtn);
    const menu = screen.getByRole('menu');
    // One product, with its legal pages grouped under it
    const items = within(menu).getAllByRole('menuitem');
    expect(items).toHaveLength(3);
    expect(items[0]).toHaveTextContent(/chisel 3d/i);
    expect(within(menu).getByRole('menuitem', { name: /privacy policy/i })).toHaveAttribute(
      'href',
      '/chisel3d/privacy',
    );
    expect(within(menu).getByRole('menuitem', { name: /terms of use/i })).toHaveAttribute(
      'href',
      '/chisel3d/terms',
    );
    await user.click(items[0]);
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();

    // Privacy and Terms live inside the Chisel 3D section
    const legal = screen.getByTestId('chisel-legal');
    await user.click(within(legal).getByRole('link', { name: /privacy policy/i }));

    expect(
      screen.getByRole('heading', { name: /chisel 3d — privacy policy/i }),
    ).toBeInTheDocument();
    expect(screen.getByAltText(/chisel 3d app icon/i)).toBeInTheDocument();
    expect(screen.getByTestId('header-back-home')).toBeInTheDocument();
    expect(screen.getByText(/13 december 2026/i)).toBeInTheDocument();
    expect(screen.getByText(/eu\.i\.posthog\.com/i)).toBeInTheDocument();
    expect(screen.getAllByText(/revenuecat/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/bambu lab in lan mode/i)).toBeInTheDocument();

    // Navigate from Chisel 3D Privacy Policy to Terms of Use
    await user.click(screen.getByRole('link', { name: /view terms of use/i }));
    expect(
      screen.getByRole('heading', { name: /chisel 3d — terms of use/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/5 designs in total; deleting a design does not free a slot/i),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /11\. indemnity/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /12\. general/i })).toBeInTheDocument();

    // Open mobile menu on legal page and verify grouped Products sub-list
    await user.click(screen.getByRole('button', { name: /open navigation menu/i }));
    const mobileMenu = screen.getByTestId('mobile-menu');
    expect(within(mobileMenu).getByRole('button', { name: 'Chisel 3D' })).toBeInTheDocument();
    expect(within(mobileMenu).getByRole('link', { name: /privacy policy/i })).toHaveAttribute(
      'href',
      '/chisel3d/privacy',
    );
    expect(within(mobileMenu).getByRole('link', { name: /terms of use/i })).toHaveAttribute(
      'aria-current',
      'page',
    );

    // Products › Privacy Policy opens the policy from the terms page
    await user.click(screen.getByRole('button', { name: /products/i }));
    await user.click(
      within(screen.getByRole('menu')).getByRole('menuitem', { name: /privacy policy/i }),
    );
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /chisel 3d — privacy policy/i }),
    ).toBeInTheDocument();

    // Clicking Back to Home returns to Landing Page
    await user.click(screen.getByTestId('header-back-home'));
    expect(screen.getByRole('heading', { name: /focused ai software/i })).toBeInTheDocument();
  });

  it('renders /privacy (ShubriAI Privacy Policy) and navigates cleanly to Chisel 3D Privacy', async () => {
    const user = userEvent.setup();
    renderApp(['/privacy']);

    expect(
      screen.getByRole('heading', { name: /shubriai — privacy policy/i }),
    ).toBeInTheDocument();
    expect(screen.getByTestId('header-back-home')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /overview & scope/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /information we collect/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /cookies & analytics/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /your rights & contact/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /email privacy team/i })).toHaveAttribute(
      'href',
      'mailto:support@shubri.ai',
    );

    await user.click(screen.getByRole('link', { name: /read chisel 3d — privacy policy/i }));
    expect(
      screen.getByRole('heading', { name: /chisel 3d — privacy policy/i }),
    ).toBeInTheDocument();
  });

  it('renders /chisel3d/privacy, /chisel3d/terms directly and handles unknown routes with 404', () => {
    const { unmount } = renderApp(['/chisel3d/privacy']);
    expect(
      screen.getByRole('heading', { name: /chisel 3d — privacy policy/i }),
    ).toBeInTheDocument();
    unmount();

    const { unmount: unmountTerms } = renderApp(['/chisel3d/terms']);
    expect(
      screen.getByRole('heading', { name: /chisel 3d — terms of use/i }),
    ).toBeInTheDocument();
    unmountTerms();

    renderApp(['/unknown-route']);
    expect(screen.getByRole('heading', { name: /page not found/i })).toBeInTheDocument();
  });

  it('mounts DesignSystemPanel only in dev mode and keeps it completely off in production', () => {
    // Production mode: no DS link and /design-system falls through to 404
    const { unmount: unmountProd } = renderApp(['/design-system'], false);
    expect(screen.queryByTestId('design-system-panel')).not.toBeInTheDocument();
    expect(screen.queryByTestId('dev-design-system-link')).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /page not found/i })).toBeInTheDocument();
    unmountProd();

    // Dev mode: DS link visible and /design-system renders Obsidian Telemetry panel
    renderApp(['/design-system'], true);
    expect(screen.getByTestId('dev-design-system-link')).toBeInTheDocument();
    expect(screen.getByTestId('design-system-panel')).toBeInTheDocument();
  });

  it('scrolls to the top on a route change and to the chosen section when leaving a legal page', async () => {
    const user = userEvent.setup();
    const scrollTo = vi.mocked(window.scrollTo);
    const scrollIntoView = vi.fn();
    window.HTMLElement.prototype.scrollIntoView = scrollIntoView;
    const { store } = renderApp(['/']);

    scrollTo.mockClear();
    await user.click(within(screen.getByTestId('chisel-legal')).getByRole('link', { name: /terms of use/i }));
    expect(screen.getByRole('heading', { name: /chisel 3d — terms of use/i })).toBeInTheDocument();
    expect(scrollTo).toHaveBeenCalledWith(expect.objectContaining({ top: 0 }));

    await user.click(screen.getByRole('button', { name: /products/i }));
    await user.click(within(screen.getByRole('menu')).getByRole('menuitem', { name: /^chisel 3d/i }));
    await waitFor(() => expect(scrollIntoView).toHaveBeenCalled());
    expect(store.navigationStore.activeSection).toBe('chisel-3d');
    expect(store.navigationStore.pendingSection).toBeNull();
    expect(scrollIntoView.mock.contexts.at(-1)).toHaveProperty('id', 'chisel-3d');
  });
});
