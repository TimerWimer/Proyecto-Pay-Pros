import api from './api';

const TOKEN_KEY = 'todo_token';

export function setToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function logout() {
  localStorage.removeItem(TOKEN_KEY);
}

export async function loginRequest(email: string, password: string) {
  const res = await api.post('/auth/login', { email, password });
  return res.data; // { accessToken, user }
}

export async function registerRequest(name: string, email: string, password: string) {
  const res = await api.post('/auth/register', { name, email, password });
  return res.data;
}