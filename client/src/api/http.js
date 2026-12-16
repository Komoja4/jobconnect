const API_URL = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://127.0.0.1:4000/api' : '/api');
let csrfToken = '';
export const setCsrfToken = token => { csrfToken = token || ''; };
export async function request(path, options = {}) {
  const csrf = csrfToken || document.cookie.split('; ').find(part => part.startsWith('jobconnect_csrf='))?.split('=')[1];
  const method = (options.method || 'GET').toUpperCase();
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, { credentials: 'include', ...options, headers: { ...(options.body && !(options.body instanceof FormData) ? { 'Content-Type': 'application/json' } : {}), ...(csrf && !['GET','HEAD','OPTIONS'].includes(method) ? { 'X-CSRF-Token': decodeURIComponent(csrf) } : {}), ...options.headers } });
  } catch {
    throw new Error("Can't connect to JobConnect. Start the Express API and check its database connection.");
  }
  const payload = response.status === 204 ? null : await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(payload?.message || 'Something went wrong. Please try again.');
  return payload;
}
export async function download(path) {
  let response;
  try { response = await fetch(`${API_URL}${path}`, { credentials: 'include' }); }
  catch { throw new Error("Can't connect to JobConnect. Start the Express API and check its database connection."); }
  if (!response.ok) { const payload = await response.json().catch(() => ({})); throw new Error(payload.message || 'The file could not be downloaded.'); }
  return URL.createObjectURL(await response.blob());
}