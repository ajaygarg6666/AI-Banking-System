import { describe, it, expect } from 'vitest';
import { API_BASE_URL, API_ENDPOINTS } from '../../lib/api-endpoints';

describe('API Endpoints', () => {
  it('should have correct base URL', () => {
    expect(API_BASE_URL).toBeDefined();
    expect(typeof API_BASE_URL).toBe('string');
  });

  it('should have auth endpoints', () => {
    expect(API_ENDPOINTS.AUTH.LOGIN).toContain('/api/users/login');
    expect(API_ENDPOINTS.AUTH.REGISTER).toContain('/api/users/register');
    expect(API_ENDPOINTS.AUTH.ME).toContain('/api/users/me');
    expect(API_ENDPOINTS.AUTH.GOOGLE).toContain('/api/auth/google');
  });

  it('should have transaction endpoints', () => {
    expect(API_ENDPOINTS.TRANSACTIONS.ALL).toContain('/api/transactions/all');
    expect(API_ENDPOINTS.TRANSACTIONS.CREATE).toContain('/api/transactions/create');
    expect(API_ENDPOINTS.TRANSACTIONS.GET('abc')).toContain('/api/transactions/abc');
  });

  it('should have account endpoints', () => {
    expect(API_ENDPOINTS.ACCOUNTS.ME).toContain('/api/accounts/me');
    expect(API_ENDPOINTS.ACCOUNTS.CREATE).toContain('/api/accounts');
  });

  it('should have analytics, nlp, and reversal endpoints', () => {
    expect(API_ENDPOINTS.ANALYTICS.TOTAL).toContain('/api/analytics/total');
    expect(API_ENDPOINTS.NLP.QUERY).toContain('/api/nlp/query');
    expect(API_ENDPOINTS.REVERSAL.REVERSE('tx1')).toContain('/api/reversal/tx1/reverse');
  });
});
