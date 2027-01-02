// Runtime environment helper for GitHub Pages (/agencia-yuuki/) + Cloud Run dual compatibility

export const PROD_API_ORIGIN = 'https://agencia-yuuki-166693765891.us-east1.run.app';
export const IS_GH_PAGES =
  typeof window !== 'undefined' && window.location.hostname.endsWith('github.io');

export const API_BASE = IS_GH_PAGES ? PROD_API_ORIGIN : '';
export const SITE_HOME = IS_GH_PAGES ? './' : '/';
export const STUDIO_URL = IS_GH_PAGES ? './estudio.html' : '/estudio';
export const LOGIN_URL = IS_GH_PAGES ? './login.html' : '/login';
export const LOGO_URL = IS_GH_PAGES
  ? 'https://okunogabriel.github.io/agencia-yuuki/logo-yuuki.png'
  : './logo-yuuki.png';

export function apiUrl(path) {
  const s = String(path || '');
  if (!s) return API_BASE;
  if (/^https?:\/\//i.test(s)) return s;
  return `${API_BASE}${s.startsWith('/') ? s : `/${s}`}`;
}

export function getAppOriginBase() {
  if (typeof window === 'undefined') return 'https://okunogabriel.github.io/agencia-yuuki';
  if (IS_GH_PAGES) {
    const dir = window.location.pathname.replace(/\/[^/]*$/, '');
    return `${window.location.origin}${dir}`;
  }
  return window.location.origin;
}

export function buildStudioUrl(query = '') {
  const base = getAppOriginBase();
  const page = IS_GH_PAGES ? '/estudio.html' : '/estudio';
  return `${base}${page}${query ? (query.startsWith('?') ? query : `?${query}`) : ''}`;
}
