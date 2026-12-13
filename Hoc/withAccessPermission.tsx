import { useEffect, type ComponentType } from 'react';
import { useRouter } from 'next/router';
import type { Role } from '@/lib/types';
import { useAppSelector } from '@/store/hooks';

function Message({ title, text }: { title: string; text: string }) {
  return (
    <div className="mx-auto max-w-md py-24 text-center">
      <h2 className="text-xl font-semibold">{title}</h2>
      <p className="mt-2 text-sm text-muted-foreground">{text}</p>
    </div>
  );
}

export function withAccessPermission<P extends object>(
  WrappedComponent: ComponentType<P>,
  allowedRoles: readonly Role[],
) {
  function Guarded(props: P) {
    const router = useRouter();
    const hydrated = useAppSelector((state) => state.auth.hydrated);
    const user = useAppSelector((state) => state.auth.user);

    useEffect(() => {
      // Wait until localStorage has been read, otherwise a logged-in user would be bounced.
      if (hydrated && !user) {
        void router.replace(`/login?redirect=${encodeURIComponent(router.asPath)}`);
      }
    }, [hydrated, user, router]);

    if (!hydrated) {
      return <Message title="Checking access…" text="Please wait a moment." />;
    }
    if (!user) {
      return <Message title="Redirecting…" text="Please log in to continue." />;
    }
    if (!allowedRoles.includes(user.role)) {
      return <Message title="403 – Forbidden" text="You do not have permission to view this page." />;
    }
    return <WrappedComponent {...props} />;
  }

  Guarded.displayName = `withAccessPermission(${WrappedComponent.displayName ?? WrappedComponent.name})`;
  return Guarded;
}
