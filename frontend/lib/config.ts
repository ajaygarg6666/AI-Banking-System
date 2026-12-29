export const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export function isBackendAvailable(): boolean {
  if (typeof window === 'undefined') return Boolean(process.env.NEXT_PUBLIC_API_URL);
  const onLocalhost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
  if (onLocalhost) return true;
  return Boolean(process.env.NEXT_PUBLIC_API_URL) && !BACKEND_URL.includes('localhost') && !BACKEND_URL.includes('127.0.0.1');
}

export const config = {
  apiUrl: BACKEND_URL,
  wsUrl: process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:5000',
  auth: {
    google: `${BACKEND_URL}/api/auth/google`,
  },
  frontend: {
    url: process.env.NEXTAUTH_URL || 'http://localhost:3000',
  }
};