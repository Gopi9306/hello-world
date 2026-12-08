import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { vi } from 'vitest';
import { App } from './App';

describe('App', () => {
  it('renders Hello World as the primary heading on initial load', () => {
    render(<App />);
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toHaveTextContent('Hello World');
    expect(heading).toHaveAttribute('lang', 'en');
    expect(heading).toHaveAttribute('dir', 'ltr');
  });

  it('switches script when selecting another tab or clicking Next script', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('tab', { name: 'Arabic' }));
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toHaveTextContent('مرحبا بالعالم');
    expect(heading).toHaveAttribute('lang', 'ar');
    expect(heading).toHaveAttribute('dir', 'rtl');

    fireEvent.click(screen.getByRole('button', { name: /next script/i }));
    expect(heading).toHaveTextContent('Hello World');
    expect(heading).toHaveAttribute('lang', 'en');
  });

  it('copies the active JSX snippet to the clipboard', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, {
      clipboard: { writeText },
    });

    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /copy jsx/i }));

    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith(
        'export function App() {\n  return <h1 lang="en">Hello World</h1>;\n}'
      );
      expect(screen.getByRole('button', { name: /copied jsx/i })).toBeInTheDocument();
    });
  });
});
