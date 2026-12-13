import { useEffect } from 'react';
import { loadStoredAuth, saveStoredAuth } from '@/lib/authStorage';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { hydrateAuth } from '@/store/slices/authSlice';

// Renders nothing. Keeps Redux auth state and localStorage in sync.
export function AuthInitializer() {
  const dispatch = useAppDispatch();
  const { token, user, hydrated } = useAppSelector((state) => state.auth);

  // 1) On first load in the browser: read the saved login from localStorage into Redux
  useEffect(() => {
    dispatch(hydrateAuth(loadStoredAuth()));
  }, [dispatch]);

  // 2) Whenever login state changes: save it (or clear it on logout)
  useEffect(() => {
    if (!hydrated) {
      return;
    }
    saveStoredAuth(token && user ? { token, user } : null);
  }, [token, user, hydrated]);

  return null;
}
