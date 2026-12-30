import { IArtistTileProps } from "@/Components/Molecules/ArtistTile/ArtistTile.Model";
import ArtistsList from "@/PageViews/ArtistsList/ArtistsList";
import { getArtistsList } from "@/services/Backend/artists-list";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Artists | Music App",
  description:
    "Discover artists, explore their profiles, and find music from your favorite performers.",
  alternates: {
    canonical: "/artists",
  },
  keywords: ["music artists", "artist profiles", "music"],
};

export default async function page() {
  const artistsData = await getArtistsList();
  const mappedData: IArtistTileProps[] = artistsData?.data.map((artist) => ({
    image: artist.profileImage,
    name: artist.name,
    url: artist.slug,
  }));

  return <ArtistsList artists={mappedData} />;
}
