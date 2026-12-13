import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AuthResult, User } from '@/lib/types';

export interface AuthState {
  token: string | null;
  user: User | null;
  // false until we have tried to read localStorage in the browser.
  // Guards (HOC) must wait for this, otherwise they would redirect before we know who the user is.
  hydrated: boolean;
}

const initialState: AuthState = {
  token: null,
  user: null,
  hydrated: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    hydrateAuth(state, action: PayloadAction<AuthResult | null>) {
      if (action.payload) {
        state.token = action.payload.token;
        state.user = action.payload.user;
      }
      state.hydrated = true;
    },
    setCredentials(state, action: PayloadAction<AuthResult>) {
      state.token = action.payload.token;
      state.user = action.payload.user;
      state.hydrated = true;
    },
    logout(state) {
      state.token = null;
      state.user = null;
    },
  },
});

export const { hydrateAuth, setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;
