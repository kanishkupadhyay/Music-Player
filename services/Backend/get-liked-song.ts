"use server";

import { BackendConstants } from "@/Common/backend-constants";
import { musicPlayerFetch } from "@/Common/fetch";

export interface IMyLikedSong {
  _id: string;
  song: {
    _id: string;
    title: string;
    artist?: { name?: string };
    audioUrl: string;
    coverImage?: string;
    duration?: number;
  };
}

interface LikedSongsResponse {
  data: IMyLikedSong[];
  pagination: { total: number };
}

export async function getLikedSongsByUserId(
  userId: string,
): Promise<LikedSongsResponse> {
  const response = await musicPlayerFetch(
    `${BackendConstants.SONG_LIKE.BY_USER}/${userId}?limit=50`,
  );
  return response;
}
