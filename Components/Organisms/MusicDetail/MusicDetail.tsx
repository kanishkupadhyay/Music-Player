"use client";
import { formatDuration } from "@/Common/utils";
import TrackRow from "../TrackRow/TrackRow";
import { useSelector } from "react-redux";
import likeSong from "@/services/Backend/like-song";
import { useEffect, useState } from "react";

const MusicDetail = ({ songs, artistName }) => {
  const userId = useSelector((state) => state.auth?.user?._id);

  const [songList, setSongList] = useState(songs);

  useEffect(()=> {
    console.log('songList', songList);
  }, [songList])

  const handleLikeOrUnlikeSong = async (songId: string) => {
    let previousState: any;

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
        prev.map((song) => (song._id === songId ? previousState : song)),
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
        duration={formatDuration(song.duration)}
        cover={song.coverImage}
        likesCount={song.likesCount}
        audioUrl={song.audioUrl}
        liked={song.isLikedByCurrentUser}
        onHeartClicked={() => handleLikeOrUnlikeSong(song._id)}
      />
    );
  });
};

export default MusicDetail;
