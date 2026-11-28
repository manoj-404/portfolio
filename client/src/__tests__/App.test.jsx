import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import App from '../App';
import { projects } from '../data/portfolio.js';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
const activeProjects = projects.filter((p) => p.active);

function renderApp() {
  return render(<App />);
}

// ---------------------------------------------------------------------------
// 1. Navigation
// ---------------------------------------------------------------------------
describe('Navigation', () => {
  it('renders all 6 chapter nav items in the desktop nav', () => {
    renderApp();
    const nav = screen.getByRole('navigation', { name: /primary navigation/i });
    const buttons = Array.from(nav.querySelectorAll('button'));
    const labels = buttons.map((b) => b.textContent.toLowerCase());
    expect(labels).toContain('explore');
    expect(labels).toContain('universe');
    expect(labels).toContain('builds');
    expect(labels).toContain('arsenal');
    expect(labels).toContain('journey');
    expect(labels).toContain('connect');
    expect(buttons).toHaveLength(6);
  });
});

// ---------------------------------------------------------------------------
// 2. Projects filtering
// ---------------------------------------------------------------------------
describe('Projects section', () => {
  it('only renders active projects', () => {
    renderApp();
    const projectSection = document.getElementById('builds');
    const cards = projectSection.querySelectorAll('article.project-card');
    expect(cards).toHaveLength(activeProjects.length);
  });
});

// ---------------------------------------------------------------------------
// Contact form tests — shared fetch mock helpers
// ---------------------------------------------------------------------------
describe('Contact form', () => {
  let originalFetch;

  beforeEach(() => {
    originalFetch = global.fetch;
  });

  afterEach(() => {
    global.fetch = originalFetch;
    vi.restoreAllMocks();
  });

  // Helper: fill all contact fields with valid data
  async function fillValidForm(user) {
    await user.type(screen.getByRole('textbox', { name: /name/i }), 'Alice');
    await user.type(screen.getByRole('textbox', { name: /email/i }), 'alice@example.com');
    await user.type(screen.getByRole('textbox', { name: /subject/i }), 'Hello there');
    await user.type(screen.getByRole('textbox', { name: /message/i }), 'This is a test message long enough.');
  }

  // ---- 3. Empty fields validation ----
  it('shows error when all fields are empty on submit', async () => {
    renderApp();
    const submitBtn = screen.getByRole('button', { name: /send message/i });
    fireEvent.click(submitBtn);
    expect(await screen.findByRole('status')).toHaveTextContent(/complete every field/i);
  });

  // ---- 4. Invalid email validation ----
  it('shows error for invalid email', async () => {
    const user = userEvent.setup();
    renderApp();
    await user.type(screen.getByRole('textbox', { name: /name/i }), 'Alice');
    await user.type(screen.getByRole('textbox', { name: /email/i }), 'not-an-email');
    await user.type(screen.getByRole('textbox', { name: /subject/i }), 'Hello there');
    await user.type(screen.getByRole('textbox', { name: /message/i }), 'Valid message text here');
    fireEvent.click(screen.getByRole('button', { name: /send message/i }));
    expect(await screen.findByRole('status')).toHaveTextContent(/valid email/i);
  });

  // ---- 5. Short message validation ----
  it('shows error when message is under 10 characters', async () => {
    const user = userEvent.setup();
    renderApp();
    await user.type(screen.getByRole('textbox', { name: /name/i }), 'Alice');
    await user.type(screen.getByRole('textbox', { name: /email/i }), 'alice@example.com');
    await user.type(screen.getByRole('textbox', { name: /subject/i }), 'Hello');
    await user.type(screen.getByRole('textbox', { name: /message/i }), 'Short');
    fireEvent.click(screen.getByRole('button', { name: /send message/i }));
    expect(await screen.findByRole('status')).toHaveTextContent(/at least 10 characters/i);
  });

  // ---- 6. "Sending..." during pending fetch ----
  it('shows "Sending..." while fetch is pending', async () => {
    // fetch never resolves
    vi.stubGlobal('fetch', () => new Promise(() => {}));
    const user = userEvent.setup();
    renderApp();
    await fillValidForm(user);
    fireEvent.click(screen.getByRole('button', { name: /send message/i }));
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /sending/i })).toBeInTheDocument();
    });
  });

  // ---- 7. Success message after 201 ----
  it('shows success message after a 201 response', async () => {
    vi.stubGlobal('fetch', () =>
      Promise.resolve({
        ok: true,
        status: 201,
        json: async () => ({ message: 'Message sent successfully.' }),
      }),
    );
    const user = userEvent.setup();
    renderApp();
    await fillValidForm(user);
    fireEvent.click(screen.getByRole('button', { name: /send message/i }));
    expect(await screen.findByRole('status')).toHaveTextContent(/message sent successfully/i);
  });

  // ---- 8. Error message and preserved input after failed response ----
  it('shows error and preserves input after a failed fetch response', async () => {
    vi.stubGlobal('fetch', () =>
      Promise.resolve({
        ok: false,
        status: 500,
        json: async () => ({ error: 'Server error, please try again.' }),
      }),
    );
    const user = userEvent.setup();
    renderApp();
    await fillValidForm(user);
    const nameInput = screen.getByRole('textbox', { name: /name/i });
    fireEvent.click(screen.getByRole('button', { name: /send message/i }));

    await waitFor(() => {
      expect(screen.getByRole('status')).toHaveTextContent(/server error/i);
    });

    // Input should still hold its value (not reset)
    expect(nameInput).toHaveValue('Alice');
  });
});
