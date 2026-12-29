import Image from "next/image";
import { IArtistTileProps } from "./ArtistTile.Model";
import Link from "next/link";

const ArtistTile: React.FC<IArtistTileProps> = ({ name, image, url = "" }) => {
  return (
    <Link href={url} className="flex flex-col items-center group">
      <div className="overflow-hidden rounded-full w-[130px] min-h-[130px]">
        <Image
          className="object-cover h-[130px] rounded-full transform transition-transform duration-300 ease-in-out group-hover:scale-105"
          src={image}
          alt={name}
          height={130}
          width={130}
        />
      </div>
      <h4 className="text-[#3a3a70] mt-2">{name}</h4>
    </Link>
  );
};

export default ArtistTile;
