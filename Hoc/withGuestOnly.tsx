import { useEffect, type ComponentType } from 'react';
import { useRouter } from 'next/router';
import { useAppSelector } from '@/store/hooks';
import { defaultRouteFor, getSafeRedirect } from '@/lib/redirect';

/**
 * Opposite of withAccessPermission: for pages like /login that logged-in users should not see.
 * It is also the single place that redirects after a successful login.
 */
export function withGuestOnly<P extends object>(WrappedComponent: ComponentType<P>) {
  function GuestOnly(props: P) {
    const router = useRouter();
    const hydrated = useAppSelector((state) => state.auth.hydrated);
    const user = useAppSelector((state) => state.auth.user);

    useEffect(() => {
      if (hydrated && user) {
        void router.replace(getSafeRedirect(router.query.redirect) ?? defaultRouteFor(user.role));
      }
    }, [hydrated, user, router]);

    if (!hydrated || user) {
      return <p className="py-24 text-center text-sm text-muted-foreground">Loading…</p>;
    }
    return <WrappedComponent {...props} />;
  }

  GuestOnly.displayName = `withGuestOnly(${WrappedComponent.displayName ?? WrappedComponent.name})`;
  return GuestOnly;
}
