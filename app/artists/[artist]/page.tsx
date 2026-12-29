import ArtistDetail from "@/Pages/ArtistDetail/ArtistDetail";
import { getArtistDetail } from "@/services/Backend/artists-details";
import { notFound } from "next/navigation";

export default async function page({ params }) {
  const resolvedParams = await params;

  const artistDetail = await getArtistDetail(resolvedParams.artist);
  if(artistDetail?.status === 404) {
    return notFound();
  }

  return <ArtistDetail artistDetail={artistDetail}/>;
}
