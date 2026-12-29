"use server";

import { BackendConstants } from "@/Common/backend-constants";
import { musicPlayerFetch } from "@/Common/fetch";

interface ArtistSong {
  _id: string;
  title: string;
  duration?: number;
  coverImage?: string;
  audioUrl: string;
  likesCount?: number;
  isLikedByCurrentUser?: boolean;
}

interface ArtistSongsResponse {
  data: ArtistSong[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export async function getSongsByArtist(
  artistId: string,
  token: string,
): Promise<ArtistSongsResponse> {
  return musicPlayerFetch<ArtistSongsResponse>(
    `${BackendConstants.SONG.GET_SONGS_BY_SINGER}/${artistId}?limit=50`,
    token,
  );
}
