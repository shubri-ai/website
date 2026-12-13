import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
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

    // Hero + attached logo asset
    expect(
      screen.getByRole('heading', { name: /focused ai software/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByAltText(/shubriai universal intelligence brand emblem/i),
    ).toBeInTheDocument();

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

  it('navigates between Home and /chisel3d/privacy and supports mobile menu', async () => {
    const user = userEvent.setup();
    renderApp(['/']);

    // Open mobile menu and navigate to privacy page
    await user.click(screen.getByRole('button', { name: /open navigation menu/i }));
    const mobileMenu = screen.getByTestId('mobile-menu');
    await user.click(within(mobileMenu).getByRole('link', { name: /chisel 3d privacy policy/i }));

    expect(
      screen.getByRole('heading', { name: /chisel 3d privacy policy/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/13 december 2026/i)).toBeInTheDocument();
    expect(screen.getByText(/eu\.i\.posthog\.com/i)).toBeInTheDocument();
    expect(screen.getAllByText(/revenuecat/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/bambu lab in lan mode/i)).toBeInTheDocument();

    // Navigate from Privacy Policy to Terms of Use
    await user.click(screen.getByRole('link', { name: /view terms of use/i }));
    expect(
      screen.getByRole('heading', { name: /chisel 3d terms of use/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/5 designs in total; deleting a design does not free a slot/i),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /11\. indemnity/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /12\. general/i })).toBeInTheDocument();

    // Clicking a section nav button from /chisel3d/terms returns to Home
    const nav = screen.getByRole('navigation', { name: /primary navigation/i });
    await user.click(within(nav).getByRole('button', { name: 'Chisel 3D' }));
    expect(
      screen.getByRole('heading', { name: /focused ai software/i }),
    ).toBeInTheDocument();
  });

  it('renders /chisel3d/privacy and /chisel3d/terms directly and handles unknown routes with 404', () => {
    const { unmount } = renderApp(['/chisel3d/privacy']);
    expect(
      screen.getByRole('heading', { name: /chisel 3d privacy policy/i }),
    ).toBeInTheDocument();
    unmount();

    const { unmount: unmountTerms } = renderApp(['/chisel3d/terms']);
    expect(
      screen.getByRole('heading', { name: /chisel 3d terms of use/i }),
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
});
