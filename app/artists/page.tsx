import { IArtistTileProps } from "@/Components/Molecules/ArtistTile/ArtistTile.Model";
import ArtistsList from "@/PageViews/ArtistsList/ArtistsList";
import { getArtistsList } from "@/services/Backend/artists-list";

export const dynamic = "force-dynamic";

export default async function page() {
  const artistsData = await getArtistsList();
  const mappedData: IArtistTileProps[] = artistsData?.data.map((artist) => ({
    image: artist.profileImage,
    name: artist.name,
    url: artist.slug,
  }));

  return <ArtistsList artists={mappedData} />;
}
