"use server";

import { BackendConstants } from "@/Common/backend-constants";
import { musicPlayerFetch } from "@/Common/fetch";

export async function getArtistsList() {
  const response = await musicPlayerFetch(
    `${BackendConstants.SINGER.LIST}?limit=50`,
  );
  return response;
}
