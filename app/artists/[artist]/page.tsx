import ArtistDetail from "@/PageViews/ArtistDetail/ArtistDetail";
import { getArtistDetail } from "@/services/Backend/artists-details";
import { notFound } from "next/navigation";

export default async function ArtistPage({
  params,
}: {
  params: Promise<{ artist: string }>;
}) {
  const resolvedParams = await params;

  const artistDetail = await getArtistDetail(resolvedParams.artist);
  if(artistDetail?.status === 404) {
    return notFound();
  }

  return <ArtistDetail artistDetail={artistDetail}/>;
}
