import { fireEvent, render, screen } from '@testing-library/react';
import { App } from './App';

describe('App', () => {
  it('renders Hello World as the primary heading on initial load', () => {
    render(<App />);
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toHaveTextContent('Hello World');
    expect(heading).toHaveAttribute('lang', 'en');
    expect(heading).toHaveAttribute('dir', 'ltr');
  });

  it('switches script when selecting another tab', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('tab', { name: 'Arabic' }));
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toHaveTextContent('مرحبا بالعالم');
    expect(heading).toHaveAttribute('lang', 'ar');
    expect(heading).toHaveAttribute('dir', 'rtl');
  });
});
