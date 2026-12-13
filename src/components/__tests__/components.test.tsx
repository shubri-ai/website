import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { StoreProvider } from '../../stores/StoreContext';
import { RootStore } from '../../stores/RootStore';
import { ShubriLogo } from '../ShubriLogo';
import { LeadershipSection } from '../LeadershipSection';
import { ExpertiseSection } from '../ExpertiseSection';
import { Footer } from '../Footer';

describe('ShubriLogo', () => {
  it('renders horizontal, stacked, and mark variants cleanly', () => {
    const { rerender } = render(<ShubriLogo variant="horizontal" showTagline />);
    expect(screen.getByRole('img', { name: /shubriai logo mark/i })).toBeInTheDocument();
    expect(screen.getByText(/universal intelligence/i)).toBeInTheDocument();

    rerender(<ShubriLogo variant="stacked" showTagline />);
    expect(screen.getByText('Shubri')).toBeInTheDocument();
    expect(screen.getByText('AI')).toBeInTheDocument();

    rerender(<ShubriLogo variant="mark" />);
    expect(screen.queryByText('Shubri')).not.toBeInTheDocument();
  });
});

describe('ExpertiseSection', () => {
  it('presents AI/SLM/LLM, Mobile, and Full-Stack capabilities', () => {
    render(<ExpertiseSection />);
    expect(screen.getByText(/ai apps & custom slms \/ llms/i)).toBeInTheDocument();
    expect(screen.getByText(/mobile & graphics engineering/i)).toBeInTheDocument();
    expect(screen.getByText(/full-stack product engineering/i)).toBeInTheDocument();
  });
});

describe('LeadershipSection', () => {
  it('highlights international pedigree anonymously without personal identifiers', async () => {
    const user = userEvent.setup();
    const store = new RootStore();
    const { container } = render(
      <StoreProvider store={store}>
        <LeadershipSection />
      </StoreProvider>,
    );

    expect(screen.getAllByText('Ex-Canva').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('Ex-BILL')).toBeInTheDocument();
    expect(screen.getByText('Ex-Carl Zeiss')).toBeInTheDocument();
    // Academic background stays anonymous: no institution, degree title or home city
    expect(screen.queryByText('RWTH Aachen MSc')).not.toBeInTheDocument();

    // Verify strict anonymity: no personal name, phone, or personal email rendered
    const fullText = container.textContent ?? '';
    expect(fullText).not.toMatch(/sughosh/i);
    expect(fullText).not.toMatch(/9986386667/);
    expect(fullText).not.toMatch(/k\.sughosh/i);
    expect(fullText).not.toMatch(/rwth|aachen|media informatics|\bmsc\b|gaze-contingent|salzburg/i);

    // Filter by Europe and verify milestone updates
    await user.click(screen.getByRole('button', { name: 'Europe' }));
    expect(screen.getByTestId('milestone-ex-loop-zeiss')).toBeInTheDocument();
    expect(screen.queryByTestId('milestone-ex-canva')).not.toBeInTheDocument();

    // Collapse the milestone
    const toggleBtn = screen.getByRole('button', { name: /mobile, wearables ux & research/i });
    await user.click(toggleBtn);
    expect(screen.queryByTestId('milestone-impact-ex-loop-zeiss')).not.toBeInTheDocument();
  });
});

describe('Footer', () => {
  it('links to ShubriAI Privacy Policy, Chisel 3D Privacy Policy, and Chisel 3D Terms', () => {
    const store = new RootStore();
    render(
      <StoreProvider store={store}>
        <MemoryRouter>
          <Footer />
        </MemoryRouter>
      </StoreProvider>,
    );
    expect(screen.getByRole('link', { name: /^privacy policy$/i })).toHaveAttribute(
      'href',
      '/privacy',
    );
    expect(screen.getByRole('link', { name: /chisel 3d privacy policy/i })).toHaveAttribute(
      'href',
      '/chisel3d/privacy',
    );
    expect(screen.getByRole('link', { name: /chisel 3d terms/i })).toHaveAttribute(
      'href',
      '/chisel3d/terms',
    );
    expect(screen.getByText(/© 2026 ShubriAI\. All rights reserved\./i)).toBeInTheDocument();
  });
});
