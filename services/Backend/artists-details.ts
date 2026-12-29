"use server";

import { BackendConstants } from "@/Common/backend-constants";
import { musicPlayerFetch } from "@/Common/fetch";
import { IArtistDetailData } from "@/PageViews/ArtistDetail/ArtistDetail.Data";

export async function getArtistDetail(
  slug: string,
): Promise<IArtistDetailData & { status?: number; message?: string }> {
  return musicPlayerFetch<IArtistDetailData & { status?: number; message?: string }>(
    `${BackendConstants.SINGER.DETAILS}/${slug}`,
  );
}
