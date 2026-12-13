import { useEffect, type ComponentType } from 'react';
import { useRouter } from 'next/router';
import { defaultRouteFor, getSafeRedirect } from '@/lib/redirect';
import { useAppSelector } from '@/store/hooks';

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
