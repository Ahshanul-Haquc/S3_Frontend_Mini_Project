import { Input } from '@/components/ui/input';
import { CATEGORIES } from '@/lib/constants';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setCategoryFilter, setSearch, type CategoryFilter } from '@/store/slices/uiSlice';

const isCategoryFilter = (value: string): value is CategoryFilter =>
  value === 'all' || CATEGORIES.some((category) => category === value);

export function RegistrationFilters() {
  const dispatch = useAppDispatch();
  const categoryFilter = useAppSelector((state) => state.ui.categoryFilter);
  const search = useAppSelector((state) => state.ui.search);

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <Input
        placeholder="Search by name, student ID or department…"
        value={search}
        onChange={(event) => dispatch(setSearch(event.target.value))}
        className="sm:max-w-sm"
      />
      <select
        aria-label="Filter by category"
        value={categoryFilter}
        onChange={(event) => {
          if (isCategoryFilter(event.target.value)) {
            dispatch(setCategoryFilter(event.target.value));
          }
        }}
        className="h-10 rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <option value="all">All categories</option>
        <option value="regular">Regular</option>
        <option value="VIP">VIP</option>
      </select>
    </div>
  );
}
