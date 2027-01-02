const DEFAULT_WORKER_ORIGIN = 'https://discover-yourself-mailer.one497303.workers.dev';

function isStaticGitHubPagesHost(hostname: string): boolean {
  const host = hostname.toLowerCase();
  return (
    host === 'trueselfid.shop' ||
    host === 'www.trueselfid.shop' ||
    host.endsWith('.github.io')
  );
}

export function getApiBaseUrl(): string {
  const envBase = (import.meta.env.VITE_API_BASE_URL ?? '').trim().replace(/\/+$/, '');
  if (envBase) {
    return envBase;
  }
  if (typeof window !== 'undefined' && isStaticGitHubPagesHost(window.location.hostname)) {
    return DEFAULT_WORKER_ORIGIN;
  }
  return '';
}

export function apiUrl(path: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${getApiBaseUrl()}${normalizedPath}`;
}
