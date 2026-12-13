import type { AuthResult } from './types';

const STORAGE_KEY = 'event-tracker-auth';

const isStoredAuth = (value: unknown): value is AuthResult =>
  typeof value === 'object' &&
  value !== null &&
  'token' in value &&
  'user' in value &&
  typeof value.token === 'string' &&
  typeof value.user === 'object' &&
  value.user !== null;

// localStorage only exists in the browser, so these must only run inside useEffect.
export function loadStoredAuth(): AuthResult | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return null;
    }
    const parsed: unknown = JSON.parse(raw);
    return isStoredAuth(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function saveStoredAuth(auth: AuthResult | null): void {
  try {
    if (auth) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(auth));
    } else {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // storage can be blocked (private mode); the app still works for this session
  }
}
