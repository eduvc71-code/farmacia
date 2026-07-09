import { request } from './api';

const TOKEN_KEY = 'farmacia_token';
const USER_KEY = 'farmacia_user';

const login = async ({ identifier, password }) => {
  const body = identifier.includes('@')
    ? { email: identifier, password }
    : { username: identifier, password };

  const response = await request('/auth/login', {
    method: 'POST',
    body: JSON.stringify(body),
  });

  localStorage.setItem(TOKEN_KEY, response.token);
  localStorage.setItem(USER_KEY, JSON.stringify(response.user));

  return response.user;
};

const logout = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
};

const getCurrentUser = () => {
  const rawUser = localStorage.getItem(USER_KEY);
  if (!rawUser) return null;

  try {
    return JSON.parse(rawUser);
  } catch (error) {
    logout();
    return null;
  }
};

const isAuthenticated = () => Boolean(localStorage.getItem(TOKEN_KEY));

export { login, logout, getCurrentUser, isAuthenticated };
