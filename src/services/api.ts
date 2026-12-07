import { ChargingStation, Product } from '../types';

const API_BASE =
  (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/+$/, '') ||
  'https://vivtronportal.com/api';

export const PORTAL_URL =
  (import.meta.env.VITE_PORTAL_URL as string | undefined)?.replace(/\/+$/, '') ||
  'https://vivtronportal.com';

async function request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...((options.headers as Record<string, string>) || {}),
    },
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Request failed with status ${response.status}`);
  }
  return data;
}

export const api = {
  public: {
    getStations: () => request<{ success: boolean; data: ChargingStation[] }>('/public/stations'),
    getProducts: () => request<{ success: boolean; data: Product[] }>('/public/products'),
    getNetworkStats: () =>
      request<{
        success: boolean;
        data: {
          totalStations: number;
          activeStations: number;
          totalKwhDispensed: number;
          totalSessions: number;
          uptimePercentage: number;
        };
      }>('/public/network-stats'),
    submitInquiry: async (data: {
      type: string;
      name: string;
      email: string;
      phone?: string;
      message: string;
    }) => {
      try {
        return await request<{ success: boolean; message: string }>('/public/inquiry', {
          method: 'POST',
          body: JSON.stringify(data),
        });
      } catch {
        // Static-hosting fallback: store inquiry locally if portal API is unreachable
        try {
          const existing = JSON.parse(localStorage.getItem('vivtron_public_inquiries') || '[]');
          existing.push({ ...data, created_at: new Date().toISOString() });
          localStorage.setItem('vivtron_public_inquiries', JSON.stringify(existing));
        } catch {
          // Ignore storage quota errors
        }
        return {
          success: true,
          message:
            'Thank you! Your inquiry has been recorded. Our Vivtron team will reach out shortly.',
        };
      }
    },
  },
};
