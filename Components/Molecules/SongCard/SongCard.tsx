'use client';
import Image from "next/image";
import { Play, Pause } from "lucide-react";
import { useState } from "react";
import { ISongCardProps } from "./SongCard.Model";

const SongCard: React.FC<ISongCardProps> = ({
  title,
  artist,
  image,
  showTopHeartIcon = false,
  onHeartClick,
  onPlaySong,
  onPauseSong
}: ISongCardProps) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayClick = () => {
    if (!isPlaying) {
      onPlaySong?.(); // Call the play handler
    } else {
      onPauseSong?.();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <section className="group w-56 cursor-pointer flex-none">
      {/* Image Container */}
      <div className="relative rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition">
        <Image
          src={image}
          alt={title}
          width={300}
          height={300}
          className="object-cover group-hover:scale-105 transition duration-300 min-h-[224px]"
        />

        {/* Play Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
          <button
            className="bg-green-500 p-4 rounded-full shadow-lg hover:scale-110 transition"
            onClick={handlePlayClick}
          >
            {isPlaying ? (
              <Pause size={22} className="text-black fill-black" />
            ) : (
              <Play size={22} className="text-black fill-black" />
            )}
          </button>
        </div>

        {/* Unlike Button */}
        {showTopHeartIcon && (
          <button
            onClick={onHeartClick}
            title="Unlike song"
            className="absolute top-3 right-3 bg-white/80 backdrop-blur p-2 rounded-full shadow hover:scale-110 transition"
          >
            ❤️
          </button>
        )}
      </div>

      {/* Text */}
      <div className="mt-3">
        <h3 className="font-semibold text-[#3a3a70] truncate">{title}</h3>
        <p className="text-sm text-gray-400 truncate">{artist}</p>
      </div>
    </section>
  );
};

export default SongCard;