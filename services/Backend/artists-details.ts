"use server";

import { BackendConstants } from "@/Common/backend-constants";
import { musicPlayerFetch } from "@/Common/fetch";

export async function getArtistDetail(slug: string) {
  const response = await musicPlayerFetch(
    `${BackendConstants.SINGER.DETAILS}/${slug}`,
  );
  return response;
}
