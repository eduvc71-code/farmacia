import api, { TOKEN_KEY, USER_KEY } from './api';

const login = async ({ identifier, password }) => {
  const body = identifier.includes('@')
    ? { email: identifier, password }
    : { username: identifier, password };

  const { data } = await api.post('/auth/login', body);

  localStorage.setItem(TOKEN_KEY, data.token);
  localStorage.setItem(USER_KEY, JSON.stringify(data.user));

  return data.user;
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
