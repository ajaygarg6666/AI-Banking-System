import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import HomePage from '../../app/page';

describe('Home Page', () => {
  it('should render the hero section', () => {
    render(<HomePage />);

    expect(screen.getByText(/Corporate Treasury & Spend Management Platform/i)).toBeInTheDocument();
  });

  it('should display navigation and brand', () => {
    render(<HomePage />);

    expect(screen.getAllByText(/LedgerX/i).length).toBeGreaterThan(0);
    expect(screen.getByRole('button', { name: /Sign In/i })).toBeInTheDocument();
  });

  it('should show CTA buttons', () => {
    render(<HomePage />);

    expect(screen.getAllByRole('button', { name: /Start Free Trial/i }).length).toBeGreaterThan(0);
    expect(screen.getByRole('button', { name: /View Demo/i })).toBeInTheDocument();
  });
});
