import axios from 'axios';

/** Trailing slash → `//jobs/...` → nginx 404. Strip before join. */
export const API_URL = String(
  (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_URL) ||
    'http://localhost:3004',
).replace(/\/+$/, '');

/** Axios client for Express API. Same cookie + Bearer contract as former fetch helper. */
export const http = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  validateStatus: () => true,
});

/** In-memory access token only — never persist to localStorage (XSS surface). Refresh cookie is HttpOnly. */
let memoryAccessToken = null;

export function authToken() {
  return memoryAccessToken;
}

export function setAuthToken(token) {
  memoryAccessToken = token || null;
  if (typeof window !== 'undefined') {
    // Clear any legacy persisted token from older builds
    localStorage.removeItem('access_token');
  }
}

function headersToObject(headers) {
  if (!headers) return {};
  if (typeof Headers !== 'undefined' && headers instanceof Headers) {
    const out = {};
    headers.forEach((v, k) => {
      out[k] = v;
    });
    return out;
  }
  return { ...headers };
}

function shouldSkipRefresh(path) {
  return (
    path === '/auth/login' ||
    path === '/auth/refresh' ||
    path === '/auth/mfa/verify-login' ||
    path === '/auth/forgot-password' ||
    path === '/auth/reset-password'
  );
}

let isRefreshing = false;
let refreshPromise = null;

export async function refreshAccessToken() {
  if (isRefreshing) return refreshPromise;
  isRefreshing = true;
  refreshPromise = http
    .post('/auth/refresh', null, {
      headers: { 'X-Requested-With': 'XMLHttpRequest' },
      responseType: 'json',
    })
    .then((res) => {
      if (res.status < 200 || res.status >= 300) {
        setAuthToken(null);
        throw new Error('Session expired');
      }
      const data = res.data || {};
      setAuthToken(data.access_token);
      if (data.user?.role) localStorage.setItem('user_role', data.user.role);
      const fullName = `${data.user?.firstName || ''} ${data.user?.lastName || ''}`.trim();
      if (fullName) localStorage.setItem('user_name', fullName);
      return data.access_token;
    })
    .finally(() => {
      isRefreshing = false;
      refreshPromise = null;
    });
  return refreshPromise;
}

/** Restore session after reload via HttpOnly refresh cookie. */
export async function ensureSession() {
  if (memoryAccessToken) return memoryAccessToken;
  return refreshAccessToken();
}

export async function api(path, init = {}) {
  const headers = headersToObject(init.headers);
  const access = authToken();
  if (access) headers.Authorization = `Bearer ${access}`;
  if (!headers['X-Requested-With'] && !headers['x-requested-with']) {
    headers['X-Requested-With'] = 'XMLHttpRequest';
  }
  const body = init.body;
  const isForm = typeof FormData !== 'undefined' && body instanceof FormData;
  if (body && !isForm && !headers['Content-Type'] && !headers['content-type']) {
    headers['Content-Type'] = 'application/json';
  }

  const method = String(init.method || 'GET').toLowerCase();

  async function doRequest(hdrs) {
    return http.request({
      url: path,
      method,
      headers: hdrs,
      data: body,
      responseType: 'blob',
      signal: init.signal,
    });
  }

  let response;
  try {
    response = await doRequest(headers);
  } catch (networkErr) {
    const err = new Error(toUserFriendlyMessage(networkErr.message, 0));
    err.code = 'NETWORK_ERROR';
    err.raw = networkErr.message;
    throw err;
  }

  if (response.status === 401 && !shouldSkipRefresh(path)) {
    try {
      const newToken = await refreshAccessToken();
      headers.Authorization = `Bearer ${newToken}`;
      response = await doRequest(headers);
    } catch {
      // Refresh failed, proceed with error
    }
  }

  const type = String(response.headers?.['content-type'] ?? '');
  const blob = response.data instanceof Blob ? response.data : new Blob([response.data]);

  if (response.status < 200 || response.status >= 300) {
    const raw = await blob.text();
    let code = '';
    try {
      code = JSON.parse(raw)?.code || '';
    } catch {
      /* plain text */
    }
    if (
      response.status === 401 &&
      (code === 'SESSION_REVOKED' ||
        code === 'SESSION_IDLE' ||
        code === 'TOKEN_EXPIRED' ||
        code === 'REFRESH_REUSE' ||
        code === 'REFRESH_RACE')
    ) {
      setAuthToken(null);
      localStorage.removeItem('user_role');
      localStorage.removeItem('user_name');
      const pathNow = typeof window !== 'undefined' ? window.location.pathname : '';
      if (pathNow && !pathNow.startsWith('/login') && !pathNow.startsWith('/signup')) {
        window.location.assign('/login');
      }
    }
    const friendlyMessage = toUserFriendlyMessage(raw, response.status);
    const err = new Error(friendlyMessage);
    err.code = code;
    err.status = response.status;
    err.raw = raw;
    throw err;
  }
  if (
    type.includes('pdf') ||
    type.startsWith('image/') ||
    type.includes('officedocument') ||
    type.includes('text/csv') ||
    init.raw
  ) {
    return blob;
  }
  const text = await blob.text();
  if (!text) return null;
  return JSON.parse(text);
}


export function toUserFriendlyMessage(raw, status = 0) {
  let message = '';
  let code = '';

  if (typeof raw === 'string') {
    try {
      const parsed = JSON.parse(raw);
      message = parsed.error || parsed.message || '';
      code = parsed.code || '';
    } catch {
      if (raw.trim().startsWith('<') || raw.includes('<!DOCTYPE')) {
        message = '';
      } else {
        message = raw.trim();
      }
    }
  } else if (raw && typeof raw === 'object') {
    message = raw.error || raw.message || '';
    code = raw.code || '';
  }

  const CODE_MAP = {
    AUTH_INVALID_CREDS: 'Incorrect email or password. Please try again.',
    AUTH_USER_EXISTS: 'An account with this email already exists.',
    AUTH_RATE_LIMIT: 'Too many attempts. Please wait a few minutes before trying again.',
    SESSION_REVOKED: 'Your session has ended. Please sign in again.',
    REFRESH_REUSE: 'Your session was revoked. Please sign in again.',
    REFRESH_RACE: 'Your session was refreshed elsewhere. Please sign in again.',
    SESSION_IDLE: 'You were signed out due to inactivity. Please sign in again.',
    TOKEN_EXPIRED: 'Your session has expired. Please sign in again.',
    PAYLOAD_TOO_LARGE: 'File is too large. Please choose a smaller file.',
    FORBIDDEN: "You don't have permission to perform this action.",
    NOT_FOUND: 'The requested item was not found.',
    NETWORK_ERROR: 'Unable to reach the server. Please check your internet connection.',
  };

  if (code && CODE_MAP[code]) return CODE_MAP[code];

  const lower = (message || '').toLowerCase();

  if (
    lower.includes('buffering timed out') ||
    lower.includes('findone') ||
    lower.includes('mongoose') ||
    lower.includes('mongo') ||
    lower.includes('database') ||
    lower.includes('connection timed out') ||
    lower.includes('timed out after') ||
    lower.includes('query timed out')
  ) {
    return 'Database connection timed out. Please try again in a moment.';
  }

  if (
    lower.includes('invalid credentials') ||
    lower.includes('wrong password') ||
    (lower.includes('password') && lower.includes('incorrect')) ||
    lower.includes('invalid email or password')
  ) {
    return 'Incorrect email or password. Please try again.';
  }
  if (lower.includes('already exists') || lower.includes('duplicate key') || lower.includes('unique constraint')) {
    return 'An account with this email already exists.';
  }
  if (lower.includes('rate limit') || lower.includes('too many login') || lower.includes('too many attempts') || lower.includes('too many requests')) {
    return 'Too many attempts. Please wait a few moments and try again.';
  }
  if (lower.includes('session expired') || lower.includes('unauthorized') || lower.includes('jwt expired')) {
    return 'Your session has expired. Please sign in again.';
  }
  if (lower.includes('file too large') || lower.includes('payload too large') || status === 413) {
    return 'File is too large. Please choose a smaller file.';
  }
  if (lower.includes('failed to fetch') || lower.includes('network') || lower.includes('econnrefused')) {
    return 'Unable to reach the server. Please check your internet connection.';
  }

  if (status >= 500) {
    return 'Our server encountered an issue. Please try again in a few moments.';
  }

  if (
    status === 400 &&
    message &&
    message.length <= 90 &&
    !/[{}_<>]/.test(message) &&
    !/(sql|mongo|schema|column|token|hash|buffer|syntax|nullpointer)/i.test(message)
  ) {
    return message;
  }

  if (status === 401) return 'Please sign in to continue.';
  if (status === 403) return "You don't have permission to perform this action.";
  if (status === 404) return 'The requested resource was not found.';
  if (status === 413) return 'File is too large. Please upload a smaller file.';
  if (status === 429) return 'Too many attempts. Please wait a moment.';

  return 'Something went wrong. Please try again.';
}
