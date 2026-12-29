"use server";

import { BackendConstants } from "@/Common/backend-constants";
import { musicPlayerFetch } from "@/Common/fetch";

export async function getLikedSongsByUserId(userId: string) {
  const response = await musicPlayerFetch(
    `${BackendConstants.SONG_LIKE.BY_USER}/${userId}?limit=50`,
  );
  return response;
}
