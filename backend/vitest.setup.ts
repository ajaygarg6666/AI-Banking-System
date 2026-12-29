process.env.NODE_ENV = 'test';
process.env.JWT_SECRET ||= 'test-jwt-secret-min-32-chars-for-vitest';
process.env.DATABASE_URL ||= 'postgresql://test:test@localhost:5432/test';
process.env.FRONTEND_URL ||= 'http://localhost:3000';
