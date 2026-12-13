import { useMemo } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getErrorMessage } from '@/lib/errors';
import type { Registration } from '@/lib/types';
import { useGetRegistrationsQuery } from '@/store/api/eventApi';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { openCreateModal } from '@/store/slices/uiSlice';
import { DeleteRegistrationDialog } from './DeleteRegistrationDialog';
import { RegistrationFilters } from './RegistrationFilters';
import { RegistrationFormDialog } from './RegistrationFormDialog';
import { RegistrationTable } from './RegistrationTable';

const NO_ROWS: Registration[] = [];

/**
 * Shared by the public page (canManage = false, read-only)
 * and the admin page (canManage = true, shows add/edit/delete + dialogs).
 */
export function RegistrationsView({ canManage }: { canManage: boolean }) {
  const dispatch = useAppDispatch();
  const categoryFilter = useAppSelector((state) => state.ui.categoryFilter);
  const search = useAppSelector((state) => state.ui.search);

  // RTK Query: fetches, caches and tracks loading/error state. A new filter = a new cache entry.
  const { data, isLoading, isFetching, isError, error, refetch } = useGetRegistrationsQuery(
    categoryFilter === 'all' ? undefined : categoryFilter,
  );
  const registrations = data ?? NO_ROWS;

  // Search is done in the browser on the already-fetched list
  const visible = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) {
      return registrations;
    }
    return registrations.filter((item) =>
      [item.name, item.studentId, item.department].some((field) => field.toLowerCase().includes(term)),
    );
  }, [registrations, search]);

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">{canManage ? 'Manage registrations' : 'Event registrations'}</h1>
          <p className="text-sm text-muted-foreground">
            {canManage
              ? 'Add, edit or delete student registrations.'
              : 'Students who applied for the university event.'}
          </p>
        </div>
        {canManage && (
          <Button onClick={() => dispatch(openCreateModal())}>
            <Plus className="mr-2 h-4 w-4" />
            Add registration
          </Button>
        )}
      </div>

      <RegistrationFilters />

      <div className="rounded-lg border bg-background">
        {isLoading ? (
          <p className="p-8 text-center text-sm text-muted-foreground">Loading registrations…</p>
        ) : isError ? (
          <div className="space-y-3 p-8 text-center">
            <p className="text-sm text-destructive">{getErrorMessage(error)}</p>
            <Button variant="outline" size="sm" onClick={() => void refetch()}>
              Retry
            </Button>
          </div>
        ) : (
          <RegistrationTable registrations={visible} canManage={canManage} />
        )}
      </div>

      {isFetching && !isLoading && <p className="text-xs text-muted-foreground">Refreshing…</p>}

      {canManage && (
        <>
          <RegistrationFormDialog registrations={registrations} />
          <DeleteRegistrationDialog registrations={registrations} />
        </>
      )}
    </div>
  );
}
