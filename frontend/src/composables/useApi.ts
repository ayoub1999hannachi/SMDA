import axios from 'axios';

const BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000/api';

export function useApi() {
  const apiFetch = async (path, options = {}) => {
    const token = localStorage.getItem('mf_token');
    const headers = { ...(options.headers || {}) };
    if (token) headers.Authorization = `Bearer ${token}`;

    try {
      const res = await axios({
        url: (path.startsWith('http') ? path : BASE + path),
        method: options.method || 'GET',
        data: options.body || undefined,
        headers,
        timeout: 30_000
      });
      return res.data;
    } catch (e) {
      console.error('API error', e);
      throw e;
    }
  };

  return { apiFetch };
}
