import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface AuthUser {
  _id: string;
  name?: string;
  imageUrl?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  isAdmin?: boolean;
  playlistsCount?: number;
  followersCount?: number;
  followingCount?: number;
  bio?: string;
}

interface AuthState {
  authToken: string | null;
  user: AuthUser | null;
  isAuthenticated: boolean;
}

const initialState: AuthState = {
  authToken: null,
  user: null,
  isAuthenticated: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginSuccess: (
      state,
      action: PayloadAction<{ user: AuthUser; authToken: string }>,
    ) => {
      state.user = action.payload.user;
      state.authToken = action.payload.authToken;
      state.isAuthenticated = true;
    },
    profileUpdated: (state, action: PayloadAction<AuthUser>) => {
      state.user = action.payload;
    },
    logout: (state) => {
      state.user = null;
      state.authToken = null;
      state.isAuthenticated = false;
    },
  },
});

export const { loginSuccess, profileUpdated, logout } = authSlice.actions;
export default authSlice.reducer;
