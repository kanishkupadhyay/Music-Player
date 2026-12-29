import CreateSongForm from "@/Pages/CreateSongForm/CreateSongForm";
import { getArtistsList } from "@/services/Backend/artists-list";

export default async function page() {
  const artistsData = await getArtistsList();
  const artistOptions = artistsData?.data?.map((artist) => ({
    id: artist.id,
    name: artist.name,
  }));

  return <CreateSongForm artists={artistOptions} />;
}
