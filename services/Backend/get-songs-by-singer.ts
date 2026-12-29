"use server";

import { BackendConstants } from "@/Common/backend-constants";
import { musicPlayerFetch } from "@/Common/fetch";

export async function getSongsByArtist(artistId: string, token: string) {
  const response = await musicPlayerFetch(
    `${BackendConstants.SONG.GET_SONGS_BY_SINGER}/${artistId}?limit=50`,
    token
  );
  return response;
}
