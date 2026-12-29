import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slice/auth-slice";
import currentSongReducer from "./slice/current-song-slice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    currentSong: currentSongReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
