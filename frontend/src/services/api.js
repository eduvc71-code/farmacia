const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:3000/api';

const getToken = () => localStorage.getItem('farmacia_token');

const request = async (path, options = {}) => {
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  const token = getToken();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  const body = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(body.message || 'No se pudo completar la solicitud');
  }

  return body;
};

export { API_BASE_URL, request };
