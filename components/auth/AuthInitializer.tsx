import { useEffect } from 'react';
import { loadStoredAuth, saveStoredAuth } from '@/lib/authStorage';
import { hydrateAuth } from '@/store/slices/authSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';

export function AuthInitializer() {
  const dispatch = useAppDispatch();
  const { token, user, hydrated } = useAppSelector((state) => state.auth);

  useEffect(() => {
    dispatch(hydrateAuth(loadStoredAuth()));
  }, [dispatch]);

  useEffect(() => {
    if (!hydrated) {
      return;
    }
    saveStoredAuth(token && user ? { token, user } : null);
  }, [token, user, hydrated]);

  return null;
}
