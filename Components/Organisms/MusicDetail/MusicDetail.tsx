"use client";
import { formatDuration } from "@/Common/utils";
import TrackRow from "../TrackRow/TrackRow";
import { useSelector } from "react-redux";
import likeSong from "@/services/Backend/like-song";
import { useEffect, useState } from "react";
import { RootState } from "@/store/store";
import { Notification } from "@/Common/notification";

interface ArtistSong {
  _id: string;
  title: string;
  duration?: number;
  coverImage?: string;
  audioUrl: string;
  likesCount?: number;
  isLikedByCurrentUser?: boolean;
}

interface MusicDetailProps {
  songs?: ArtistSong[];
  artistName: string;
}

const MusicDetail = ({ songs, artistName }: MusicDetailProps) => {
  const userId = useSelector((state: RootState) => state.auth.user?._id);

  const [songList, setSongList] = useState<ArtistSong[]>(songs ?? []);

  useEffect(()=> {
    console.log('songList', songList);
  }, [songList])

  const handleLikeOrUnlikeSong = async (songId: string) => {
    if (!userId) {
      Notification.error("Please log in to like songs.");
      return;
    }

    let previousState: ArtistSong | undefined;

    setSongList((prev) =>
      prev.map((song) => {
        if (song._id === songId) {
          previousState = song;

          const newLiked = !song.isLikedByCurrentUser;

          return {
            ...song,
            isLikedByCurrentUser: newLiked,
            likesCount: newLiked
              ? (song.likesCount || 0) + 1
              : (song.likesCount || 0) - 1,
          };
        }
        return song;
      }),
    );

    try {
      await likeSong({ userId, songId });
    } catch (err) {
      console.error("Failed to like/unlike song", err);

      setSongList((prev) =>
        prev.map((song) =>
          song._id === songId && previousState ? previousState : song,
        ),
      );
    }
  };

  return songList?.map((song, index: number) => {
    return (
      <TrackRow
        key={`${song.title}-${index}`}
        index={index}
        title={song.title}
        artist={artistName}
        duration={formatDuration(song.duration ?? 0)}
        cover={song.coverImage ?? "/default-cover.jpg"}
        likesCount={song.likesCount ?? 0}
        audioUrl={song.audioUrl}
        liked={song.isLikedByCurrentUser ?? false}
        onHeartClicked={() => handleLikeOrUnlikeSong(song._id)}
      />
    );
  });
};

export default MusicDetail;
