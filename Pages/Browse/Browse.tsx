import SongCard from "@/Components/Molecules/SongCard/SongCard";
import TrackRow from "@/Components/Organisms/TrackRow/TrackRow";

const Browse = () => {
  return (
    <>
      <h1 className="px-10 text-[#3a3a70] text-xl mb-6 font-bold px-10">
        Trending Songs
      </h1>
      <div className="flex gap-[30px] overflow-x-auto pl-10 no-scrollbar">
        <SongCard
          title="Coloring Book"
          artist="Chance the Rapper"
          image="https://i1.sndcdn.com/artworks-zMYJY7yihtuqUtKA-VhJyFw-t1080x1080.jpg"
        />
        <SongCard
          title="Coloring Book"
          artist="Chance the Rapper"
          image="https://i1.sndcdn.com/artworks-zMYJY7yihtuqUtKA-VhJyFw-t1080x1080.jpg"
        />
        <SongCard
          title="Coloring Book"
          artist="Chance the Rapper"
          image="https://i1.sndcdn.com/artworks-zMYJY7yihtuqUtKA-VhJyFw-t1080x1080.jpg"
        />
        <SongCard
          title="Coloring Book"
          artist="Chance the Rapper"
          image="https://i1.sndcdn.com/artworks-zMYJY7yihtuqUtKA-VhJyFw-t1080x1080.jpg"
        />
        <SongCard
          title="Coloring Book"
          artist="Chance the Rapper"
          image="https://i1.sndcdn.com/artworks-zMYJY7yihtuqUtKA-VhJyFw-t1080x1080.jpg"
        />
      </div>
      <div className="px-10 my-6">
        <h2 className=" text-[#3a3a70] text-md font-bold">Most Popular</h2>
        <span className="text-sm text-[#a7abad]">92 Songs</span>
      </div>
      <div className="flex flex-col gap-[10px] px-10 mb-6">
        <TrackRow
          index={0}
          title={"52 Bars"}
          artist={"Karan Aujla"}
          duration={"3"}
          cover={
            "https://i1.sndcdn.com/artworks-zMYJY7yihtuqUtKA-VhJyFw-t1080x1080.jpg"
          }
        />
        <TrackRow
          index={0}
          title={"52 Bars"}
          artist={"Karan Aujla"}
          duration={"3"}
          cover={
            "https://i1.sndcdn.com/artworks-zMYJY7yihtuqUtKA-VhJyFw-t1080x1080.jpg"
          }
        />
        <TrackRow
          index={0}
          title={"52 Bars"}
          artist={"Karan Aujla"}
          duration={"3"}
          cover={
            "https://i1.sndcdn.com/artworks-zMYJY7yihtuqUtKA-VhJyFw-t1080x1080.jpg"
          }
        />
        <TrackRow
          index={0}
          title={"52 Bars"}
          artist={"Karan Aujla"}
          duration={"3"}
          cover={
            "https://i1.sndcdn.com/artworks-zMYJY7yihtuqUtKA-VhJyFw-t1080x1080.jpg"
          }
        />
        <TrackRow
          index={0}
          title={"52 Bars"}
          artist={"Karan Aujla"}
          duration={"3"}
          cover={
            "https://i1.sndcdn.com/artworks-zMYJY7yihtuqUtKA-VhJyFw-t1080x1080.jpg"
          }
        />
      </div>
    </>
  );
};

export default Browse;
