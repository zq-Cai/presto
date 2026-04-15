import type { PrestoStore } from '../types/store';
import { BACKEND_PORT } from '../config';

const BASE = `http://localhost:${BACKEND_PORT}`;

const apiRequest = async <T>(
  path: string,
  method: string,
  body?: unknown,
  token?: string,
): Promise<T> => {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) {
    const data = await res.json() as { error: string };
    throw new Error(data.error ?? 'An error occurred');
  }
  if (method === 'DELETE' || res.status === 204) {
    return undefined as T;
  }
  return res.json() as Promise<T>;
};

export const register = async (
  email: string,
  password: string,
  name: string,
): Promise<string> => {
  const data = await apiRequest<{ token: string }>(
    '/admin/auth/register',
    'POST',
    { email, password, name },
  );
  return data.token;
};

export const login = async (
  email: string,
  password: string,
): Promise<string> => {
  const data = await apiRequest<{ token: string }>(
    '/admin/auth/login',
    'POST',
    { email, password },
  );
  return data.token;
};

export const logout = async (token: string): Promise<void> => {
  await apiRequest<void>('/admin/auth/logout', 'POST', undefined, token);
};

export const getStore = async (token: string): Promise<PrestoStore> => {
  const data = await apiRequest<{ store: PrestoStore }>('/store', 'GET', undefined, token);
  const store = data.store;
  if (!store || typeof store !== 'object') {
    return { presentations: {} };
  }
  if (!store.presentations) {
    return { presentations: {} };
  }
  return store;
};

export const putStore = async (token: string, store: PrestoStore): Promise<void> => {
  await apiRequest<void>('/store', 'PUT', { store }, token);
};
