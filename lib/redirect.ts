import type { Role } from './types';

// Only allow redirects to paths inside this site ("/admin"), never "https://evil.com" or "//evil.com"
export function getSafeRedirect(value: string | string[] | undefined): string | null {
  if (typeof value !== 'string') {
    return null;
  }
  return value.startsWith('/') && !value.startsWith('//') ? value : null;
}

export const defaultRouteFor = (role: Role): string =>
  role === 'admin' ? '/admin/registrations' : '/';
