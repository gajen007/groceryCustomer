import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AuthState {
  value: boolean;
  uEmail: string | null;
  uName: string | null;
  cartCount: number;
  authToken: string | null;  // 👈 string
}

interface LoginPayload {
  uEmail: string;
  uName: string;
}

interface RootState {
  isLoggedIn: AuthState;
}

export const auth = createSlice({
  name: 'isLoggedIn',
initialState: {
    value: false,
    uEmail: null,
    uName: null,
    cartCount: 0,
    authToken: null,  // 👈 null until logged in
} as AuthState,
  reducers: {
    login: (state, action: PayloadAction<LoginPayload>) => {
      state.value = true;
      state.uEmail = action.payload.uEmail;
      state.uName = action.payload.uName;
    },
    logout: (state) => {
      state.value = false;
      state.uEmail = null;
      state.uName = null;
      state.cartCount = 0;
      state.authToken = null;
    },
    setCartCount: (state, action: PayloadAction<number>) => {
      state.cartCount = action.payload;
    },
    resetCart: (state) => {
      state.cartCount = 0;
    },
    setAuthToken: (state, action: PayloadAction<string | null>) => {
      state.authToken = action.payload;
    },
  },
});

export const selectLoginStatus = (state: RootState) => state.isLoggedIn?.value;
export const selectUserEmail = (state: RootState) => state.isLoggedIn?.uEmail;
export const selectUserName = (state: RootState) => state.isLoggedIn?.uName;
export const selectCartCount = (state: RootState) => state.isLoggedIn?.cartCount;
export const selectAuthToken = (state: RootState) => state.isLoggedIn?.authToken; // string | null

export const { login, logout, setCartCount, resetCart, setAuthToken } = auth.actions;

export default auth.reducer;