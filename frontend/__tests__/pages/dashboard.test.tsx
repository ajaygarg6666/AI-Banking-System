import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import axios from 'axios';
import DashboardPage from '../../app/dashboard/page';

vi.mock('axios');

describe('Dashboard Page', () => {
  it('should render dashboard layout and stat cards', () => {
    vi.mocked(axios.get).mockResolvedValue({ data: {} });
    render(<DashboardPage />);

    expect(screen.getByText(/Current Balance/i)).toBeInTheDocument();
    expect(screen.getByText(/This Month's Spending/i)).toBeInTheDocument();
    expect(screen.getByText(/Risk Alerts/i)).toBeInTheDocument();
  });
});
