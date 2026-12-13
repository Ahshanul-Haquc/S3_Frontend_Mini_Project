import { configureStore } from '@reduxjs/toolkit';
import { eventApi } from '../../store/api/eventApi';
import authReducer from '../../store/slices/authSlice';
import uiReducer from '../../store/slices/uiSlice';

export const store = configureStore({
  reducer: {
    [eventApi.reducerPath]: eventApi.reducer,
    auth: authReducer,
    ui: uiReducer,
  },
  // RTK Query needs its middleware for caching, invalidation and polling
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(eventApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
