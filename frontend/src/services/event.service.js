const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/$/, '');

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || data.error || 'Request failed');
  }
  return data;
}

export const getEvents = () => request('/api/events');

export const createEvent = (event) =>
  request('/api/events', { method: 'POST', body: JSON.stringify(event) });

export const deleteEvent = (id) =>
  request(`/api/events/${id}`, { method: 'DELETE' });
