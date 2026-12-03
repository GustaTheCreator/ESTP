export function apiFetch(url, options = {}) {
  const method = options.method || 'GET';
  const headers = new Headers(options.headers);
  if (!['GET', 'HEAD', 'OPTIONS'].includes(method)) {
    const csrfCookie = document.cookie.split('; ').find((cookie) => cookie.startsWith('csrftoken='));
    if (csrfCookie) {
      headers.set('X-CSRFToken', decodeURIComponent(csrfCookie.slice('csrftoken='.length)));
    }
  }
  return fetch(url, { ...options, headers });
}
