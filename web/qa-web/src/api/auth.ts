import { API_BASE_URL } from './config';
import type { Patient } from '../store';

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface PatientLoginResult extends Patient {
  username: string;
}

export async function loginPatient(username: string, password: string): Promise<PatientLoginResult> {
  const response = await fetch(`${API_BASE_URL}/api/auth/patient/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ username, password }),
  });

  const body = (await response.json()) as ApiResponse<PatientLoginResult>;
  if (!response.ok || !body.success || !body.data) {
    throw new Error(body.message || 'Login failed');
  }
  return body.data;
}
