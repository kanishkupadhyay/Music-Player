import CreateSongForm from "@/PageViews/CreateSongForm/CreateSongForm";
import { getArtistsList } from "@/services/Backend/artists-list";

export const dynamic = "force-dynamic";

export default async function page() {
  const artistsData = await getArtistsList();
  const artistOptions = artistsData?.data?.map((artist) => ({
    id: artist.id,
    name: artist.name,
  }));

  return <CreateSongForm artists={artistOptions} />;
}
