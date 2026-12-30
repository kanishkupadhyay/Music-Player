// store/slices/currentSongSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface CurrentSong {
  _id: string;
  title: string;
  artist: string;
  audioUrl: string;
  coverImage?: string;
  duration?: string | number;
}

interface CurrentSongState {
  song: CurrentSong | null;
  isPlaying: boolean;
}

const initialState: CurrentSongState = {
  song: null,
  isPlaying: false,
};

const currentSongSlice = createSlice({
  name: "currentSong",
  initialState,
  reducers: {
    setSong: (state, action: PayloadAction<CurrentSong>) => {
      state.song = action.payload;
      state.isPlaying = true; // click → play
    },
    play: (state) => {
      if (state.song) state.isPlaying = true;
    },
    pause: (state) => {
      if (state.song) state.isPlaying = false;
    },
    stop: (state) => {
      state.song = null;
      state.isPlaying = false;
    },
  },
});

export const { setSong, play, pause, stop } = currentSongSlice.actions;
export default currentSongSlice.reducer;
