const BASE_URL = '/api/v1';

export const getAuthToken = () => localStorage.getItem('aasra_access_token');
export const setAuthToken = (token) => {
  if (token) localStorage.setItem('aasra_access_token', token);
  else localStorage.removeItem('aasra_access_token');
};

export const getStoredUser = () => {
  try {
    const raw = localStorage.getItem('aasra_user');
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
};
export const setStoredUser = (user) => {
  if (user) localStorage.setItem('aasra_user', JSON.stringify(user));
  else localStorage.removeItem('aasra_user');
};

export async function apiRequest(endpoint, options = {}) {
  const url = endpoint.startsWith('/') ? `${BASE_URL}${endpoint}` : `${BASE_URL}/${endpoint}`;
  const token = getAuthToken();

  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const res = await fetch(url, {
      ...options,
      headers
    });

    const data = await res.json().catch(() => ({
      success: false,
      message: 'Unexpected response from server'
    }));

    if (!res.ok) {
      if (res.status === 401 && !url.includes('/auth/login') && !url.includes('/auth/register')) {
        // FR-86: Return user to login on expired or invalid token
        setAuthToken(null);
        setStoredUser(null);
        window.location.href = '/login?expired=1';
      }
      const error = new Error(data.message || 'Request failed');
      error.status = res.status;
      error.errorCode = data.errorCode;
      throw error;
    }

    return data;
  } catch (err) {
    throw err;
  }
}
