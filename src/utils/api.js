const BASE = import.meta.env.VITE_API_BASE || '';

async function request(path, options = {}) {
  const url = BASE + path;
  const init = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  if (init.body && typeof init.body !== 'string') {
    init.body = JSON.stringify(init.body);
  }

  const res = await fetch(url, init);
  if (!res.ok) {
    const text = await res.text();
    const err = new Error(res.status + ' ' + res.statusText);
    err.status = res.status;
    err.body = text;
    throw err;
  }

  const contentType = res.headers.get('content-type') || '';
  if (contentType.includes('application/json')) return res.json();
  return res.text();
}

export const api = {
  get: (path) => request(path, {method: 'GET'}),
  post: (path, body) => request(path, {method: 'POST', body}),
  put: (path, body) => request(path, {method: 'PUT', body}),
  del: (path) => request(path, {method: 'DELETE'}),
};
