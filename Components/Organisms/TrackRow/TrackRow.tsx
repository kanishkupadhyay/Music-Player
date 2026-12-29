'use client';
import { useDispatch } from "react-redux";
import { ITrackRowProps } from "./TrackRow.Model";
import Image from "next/image";
import { setSong } from "@/store/slice/current-song-slice";
import { MouseEvent } from "react";

const formatLikes = (num?: number) => {
  if (!num) return 0;
  if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
  if (num >= 1000) return (num / 1000).toFixed(1) + "K";
  return num;
};

const TrackRow = ({
  index,
  title,
  artist,
  duration,
  cover,
  audioUrl,
  liked = false,
  likesCount = 0,
  onHeartClicked,
}: ITrackRowProps) => {
  const dispatch = useDispatch();

  const handleSongClick = () => {
    if (!audioUrl) return;

    dispatch(
      setSong({
        _id: index.toString(),
        title,
        artist,
        audioUrl,
        coverImage: cover,
        duration,
      }),
    );
  };

  const handleHeartButtonClicked = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    onHeartClicked?.();
  };

  return (
    <div
      className="flex items-center justify-between cursor-pointer
      rounded-xl
      bg-white/5
      px-4 py-3
      transition
      hover:bg-white/10
      shadow-[0_1px_7px_rgba(0,0,0,0.25)]
      hover:shadow-[0_12px_32px_rgba(0,0,0,0.35)]"
      onClick={handleSongClick}
    >
      {/* Left */}
      <div className="flex items-center gap-4">
        <span className="w-6 text-sm text-gray-400">{index}</span>

        <Image
          src={cover}
          alt={title}
          height={48}
          width={48}
          className="rounded-lg object-cover"
        />

        <div>
          <p className="text-sm font-semibold">{title}</p>
          <p className="text-xs text-gray-400">{artist}</p>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-6">

        {/* 🔥 Likes Section */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-400">
            {formatLikes(likesCount)}
          </span>

          <button
            onClick={handleHeartButtonClicked}
            className={`text-lg transition-all duration-200
              ${liked
                ? "text-red-500 scale-110"
                : "text-gray-400 hover:text-red-400 hover:scale-110"
              }`}
          >
            {liked ? "❤️" : "🤍"}
          </button>
        </div>

        <span className="text-sm text-gray-400">{duration}</span>
      </div>
    </div>
  );
};

export default TrackRow;