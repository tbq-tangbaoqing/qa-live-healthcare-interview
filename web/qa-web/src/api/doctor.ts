import { API_BASE_URL } from './config';
import type { Doctor } from '../store';

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export async function fetchDoctors(): Promise<Doctor[]> {
  const response = await fetch(`${API_BASE_URL}/api/doctors`);
  if (!response.ok) {
    throw new Error(`Failed to fetch doctors: ${response.status}`);
  }
  const body = (await response.json()) as ApiResponse<Doctor[]>;
  if (!body.success) {
    throw new Error(body.message || 'Failed to fetch doctors');
  }
  return (body.data || []).map((item) => ({
    ...item,
    password: '',
  }));
}
