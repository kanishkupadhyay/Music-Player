import ArtistTile from "@/Components/Molecules/ArtistTile/ArtistTile";
import { IArtistsListProps } from "./ArtistsList.Model";
import { IArtistTileProps } from "@/Components/Molecules/ArtistTile/ArtistTile.Model";
import Breadcrumb from "@/Components/Molecules/BreadCrumb/BreadCrumb";

const ArtistsList: React.FC<IArtistsListProps> = ({ artists }) => {
  return (
    <>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Artists", href: "/artists" },
        ]}
      />
      <h1 className="px-10 text-[#3a3a70] text-xl mb-6">Artists</h1>
      <section className="flex flex-wrap gap-[45px] px-10 justify-center">
        {artists.map((artist: IArtistTileProps, index: number) => {
          return (
            <ArtistTile
              key={`${artist.name}-${index}`}
              image={artist.image}
              name={artist.name}
              url={`artists/${artist.url}`}
            />
          );
        })}
      </section>
    </>
  );
};

export default ArtistsList;
