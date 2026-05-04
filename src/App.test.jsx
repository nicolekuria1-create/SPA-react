import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

function renderApp(initialEntries = ['/']) {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <App />
    </MemoryRouter>
  );
}

describe('portfolio platform', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('filters projects from the search input', async () => {
    const user = userEvent.setup();
    renderApp();

    await user.type(screen.getByLabelText(/search projects/i), 'Pulse');

    expect(screen.getByText(/Pulse Festival Campaign/i)).toBeInTheDocument();
    expect(screen.queryByText(/Atlas Rebrand System/i)).not.toBeInTheDocument();
  });

  it('adds a new project from the form', async () => {
    const user = userEvent.setup();
    renderApp();

    await user.type(screen.getByLabelText(/project title/i), 'Nova Motion Identity');
    await user.type(screen.getByLabelText(/^category$/i), 'Motion Design');
    await user.type(screen.getByLabelText(/client/i), 'Nova Labs');
    await user.type(screen.getByLabelText(/year/i), '2026');
    await user.type(screen.getByLabelText(/^description$/i), 'A launch identity with animation-first storytelling.');
    await user.type(screen.getByLabelText(/impact statement/i), 'Improved campaign recall among core audiences.');
    await user.type(screen.getByLabelText(/tags/i), 'Motion, Identity, Launch');

    await user.click(screen.getByRole('button', { name: /publish project/i }));

    expect(screen.getByText(/Nova Motion Identity/i)).toBeInTheDocument();
    expect(screen.getByText(/Motion Design/i)).toBeInTheDocument();
  });

  it('renders a project detail page for routed navigation', () => {
    renderApp(['/projects/atlas-rebrand']);

    expect(screen.getByRole('heading', { name: /Atlas Rebrand System/i })).toBeInTheDocument();
    expect(screen.getByText(/Atlas Ventures/i)).toBeInTheDocument();
  });
});
