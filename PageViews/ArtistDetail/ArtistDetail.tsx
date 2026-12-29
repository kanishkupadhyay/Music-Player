import LinkButton from "@/Components/Atoms/LinkButton/LinkButton";
import Avatar from "@/Components/Molecules/Avatar/Avatar";
import Breadcrumb from "@/Components/Molecules/BreadCrumb/BreadCrumb";
import {
  getSocialLinks,
  IArtistDetailData,
} from "./ArtistDetail.Data";
import { getSongsByArtist } from "@/services/Backend/get-songs-by-singer";
import MusicDetail from "@/Components/Organisms/MusicDetail/MusicDetail";
import { cookies } from "next/headers";

const ArtistDetail = async ({
  artistDetail,
}: {
  artistDetail: IArtistDetailData;
}) => {
  const socialLinks = getSocialLinks(artistDetail);
  const cookieStore = await cookies();
  const authToken = cookieStore.get("authToken")?.value ?? "";

  const artistSongs = await getSongsByArtist(artistDetail?._id, authToken);
  console.log('artistSongs', artistSongs)

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Home", href: "" },
          { label: "Artists", href: "/artists" },
          { label: artistDetail.name, href: "" },
        ]}
      />
      <div className="px-10">
        <Avatar
          headline={artistDetail.name}
          imageUrl={artistDetail.profileImage}
          subText={artistDetail.bio}
        />
        <p className="my-7 text-md text-[#ff0b25]">
          Stage Name: {artistDetail.stageName}
        </p>
        <h6 className="text-[#3a3a70] text-xl font-bold mb-10">
          Connect with Artist
        </h6>
        <div className="flex gap-[24px]">
          {socialLinks.map((link, index) => (
            <LinkButton
              key={`${link.icon}-${index}`}
              url={link.url}
              icon={link.icon}
              isVisible={!!link.isVisible}
            />
          ))}
        </div>
        <h3 className="text-[#3a3a70] text-xl font-bold my-10">
          {artistDetail.name}
          {"'s"} Songs
        </h3>
        <div className="flex flex-col gap-[20px]">
          <MusicDetail
            artistName={artistDetail.name}
            songs={artistSongs?.data}
          />
        </div>
        <h3 className="text-[#3a3a70] text-xl font-bold my-10">
          {artistDetail.name}
          {"'s"} Albums
        </h3>
        <p>Coming soon</p>
        {/* <TrackRow
          index={0}
          title={"52 Bars"}
          liked
          artist={"Karan Aujla"}
          duration={"3"}
          cover={
            "https://i1.sndcdn.com/artworks-zMYJY7yihtuqUtKA-VhJyFw-t1080x1080.jpg"
          }
        /> */}
      </div>
    </>
  );
};

export default ArtistDetail;
