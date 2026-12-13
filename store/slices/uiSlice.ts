import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Category } from '@/lib/types';

export type CategoryFilter = Category | 'all';
export type ModalMode = 'create' | 'edit' | 'delete';

// Local UI state only. Server data (the registrations list) lives in RTK Query's cache, not here.
export interface UiState {
  categoryFilter: CategoryFilter;
  search: string;
  selectedId: number | null;
  modal: ModalMode | null;
}

const initialState: UiState = {
  categoryFilter: 'all',
  search: '',
  selectedId: null,
  modal: null,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setCategoryFilter(state, action: PayloadAction<CategoryFilter>) {
      state.categoryFilter = action.payload;
    },
    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload;
    },
    selectRow(state, action: PayloadAction<number | null>) {
      state.selectedId = action.payload;
    },
    openCreateModal(state) {
      state.modal = 'create';
    },
    openEditModal(state, action: PayloadAction<number>) {
      state.selectedId = action.payload;
      state.modal = 'edit';
    },
    openDeleteModal(state, action: PayloadAction<number>) {
      state.selectedId = action.payload;
      state.modal = 'delete';
    },
    closeModal(state) {
      state.modal = null;
    },
  },
});

export const {
  setCategoryFilter,
  setSearch,
  selectRow,
  openCreateModal,
  openEditModal,
  openDeleteModal,
  closeModal,
} = uiSlice.actions;
export default uiSlice.reducer;
