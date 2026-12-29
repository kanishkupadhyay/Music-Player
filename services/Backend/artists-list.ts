"use server";

import { BackendConstants } from "@/Common/backend-constants";
import { musicPlayerFetch } from "@/Common/fetch";

interface ArtistListItem {
  id: string;
  name: string;
  profileImage: string;
  slug: string;
}

interface ArtistsListResponse {
  data: ArtistListItem[];
}

export async function getArtistsList(): Promise<ArtistsListResponse> {
  const response = await musicPlayerFetch(
    `${BackendConstants.SINGER.LIST}?limit=50`,
  );
  return response;
}
