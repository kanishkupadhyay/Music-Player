"use client";
import { useEffect, useState } from "react";
import SongCard from "@/Components/Molecules/SongCard/SongCard";
import Breadcrumb from "@/Components/Molecules/BreadCrumb/BreadCrumb";
import {
  getLikedSongsByUserId,
  IMyLikedSong,
} from "@/services/Backend/get-liked-song";
import { useDispatch, useSelector } from "react-redux";
import SongCardSkeleton from "./Dependencies/SongCardSkeletonLoaderShell/SongCardSkeletonLoaderShell";
import likeSong from "@/services/Backend/like-song";
import { pause, setSong } from "@/store/slice/current-song-slice";
import { RootState } from "@/store/store";
import { Notification } from "@/Common/notification";

const LikedSongs = () => {
  const [likedSongs, setLikedSongs] = useState<IMyLikedSong[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalLikedSongsCount, setTotalLikedSongsCount] = useState<number>(0);
  const userId = useSelector((state: RootState) => state.auth.user?._id);
  const dispatch = useDispatch();

  useEffect(() => {
    fetchLikedSongs();
  }, []);

  const fetchLikedSongs = async () => {
    if (!userId) {
      setLoading(false);
      return;
    }

    try {
      const response = await getLikedSongsByUserId(userId);
      setLikedSongs(response.data);
      setTotalLikedSongsCount(response.pagination.total);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleUnlikeSong = async (
    event: React.MouseEvent<HTMLButtonElement>,
    songId: string,
  ): Promise<void> => {
    event.stopPropagation();
    if (!userId) {
      Notification.error("Please log in to update liked songs.");
      return;
    }

    setTotalLikedSongsCount((count) => count - 1);
    setLikedSongs((songs) => songs.filter((item) => item?.song._id !== songId));
    await likeSong({ userId, songId });
  };

  const handlePlaySong = (song: IMyLikedSong["song"]): void => {
    dispatch(
      setSong({
        _id: song._id, // agar backend se id aa rahi ho to use karo
        title: song?.title,
        artist: song.artist?.name ?? "",
        audioUrl: song.audioUrl,
        coverImage: song?.coverImage,
        duration: song?.duration,
      }),
    );
  };

  const handlePauseSong = (): void => {
    dispatch(pause())
  }

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Liked Songs", href: "" },
        ]}
      />

      <section className="px-10 py-6">
        <h1 className="text-3xl font-semibold text-[#3a3a70] mb-6">
          ❤️ Liked Songs ({totalLikedSongsCount})
        </h1>

        {!loading && likedSongs.length === 0 ? (
          <div className="text-gray-400 text-center py-20">
            No liked songs yet 🎧
          </div>
        ) : (
          <div className="flex gap-6 flex-wrap">
            {loading
              ? Array.from({ length: 30 }).map((_, index) => (
                  <SongCardSkeleton key={index} />
                ))
              : likedSongs.map((item) => (
                  <SongCard
                    key={item._id}
                    title={item.song.title}
                    artist={item.song.artist?.name ?? ""}
                    image={item.song.coverImage ?? "/default-cover.jpg"}
                    showTopHeartIcon={true}
                    onPlaySong={() => handlePlaySong(item?.song)}
                    onPauseSong={handlePauseSong}
                    onHeartClick={(event) =>
                      handleUnlikeSong(event, item.song?._id)
                    }
                  />
                ))}
          </div>
        )}
      </section>
    </>
  );
};

export default LikedSongs;
