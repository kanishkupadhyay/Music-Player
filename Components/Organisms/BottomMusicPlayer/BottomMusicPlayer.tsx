"use client";

import { useState, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  PlayIcon,
  PauseIcon,
  ForwardIcon,
  BackwardIcon,
  XMarkIcon,
} from "@heroicons/react/24/solid";
import Image from "next/image";
import { pause, play } from "@/store/slice/current-song-slice";
import { RootState } from "@/store/store";
import { recordRecentlyPlayedSong } from "@/services/RecentlyPlayed/recently-played";

export default function BottomMusicPlayer() {
  const dispatch = useDispatch();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  // Redux state
  const { song, isPlaying } = useSelector(
    (state: RootState) => state.currentSong,
  );
  const userId = useSelector((state: RootState) => state.auth.user?._id);

  const [isOpen, setIsOpen] = useState(false);
  const [isBottomPlayerOpen, setIsBottomPlayerOpen] = useState(false);
  const [progress, setProgress] = useState(0); // seconds
  const lastTrackedSongRef = useRef<typeof song>(null);

  useEffect(() => {
    if (!song) {
      lastTrackedSongRef.current = null;
      return;
    }
    if (lastTrackedSongRef.current === song) return;

    lastTrackedSongRef.current = song;
    if (!userId) return;

    try {
      recordRecentlyPlayedSong(userId, song);
    } catch (error) {
      console.error("Could not save recently played song.", error);
    }
  }, [song, userId]);

  // Initialize audio and event listeners
  useEffect(() => {
    if (song) {
      if (!audioRef.current) {
        audioRef.current = new Audio(song.audioUrl);
      } else {
        audioRef.current.src = song.audioUrl;
      }
      audioRef.current.play();
      setIsBottomPlayerOpen(true);

      const handleTimeUpdate = () => {
        if (audioRef.current) setProgress(audioRef.current.currentTime);
      };

      const handleEnded = () => {
        dispatch(pause());
      };

      audioRef.current.addEventListener("timeupdate", handleTimeUpdate);
      audioRef.current.addEventListener("ended", handleEnded);

      return () => {
        audioRef.current?.removeEventListener("timeupdate", handleTimeUpdate);
        audioRef.current?.removeEventListener("ended", handleEnded);
      };
    } else {
      setIsBottomPlayerOpen(false);
      audioRef.current?.pause();
      audioRef.current = null;
    }
  }, [song, dispatch]);

  // Play/pause toggle from redux state
  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) audioRef.current.play();
      else audioRef.current.pause();
    }
  }, [isPlaying]);

  const togglePlay = () => {
    if (isPlaying) dispatch(pause());
    else dispatch(play());
  };

  // Format seconds to M:SS
  const formatTime = (time: number) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  // Seek on progress bar click
  const onProgressBarClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!audioRef.current || !progressBarRef.current) return;

    const rect = progressBarRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;

    const newTime = (clickX / width) * (audioRef.current.duration || 0);
    audioRef.current.currentTime = newTime;
    setProgress(newTime);
  };

  return (
    <>
      {/* FULL SCREEN PLAYER */}
      <div
        className={`fixed inset-0 z-[100] bg-white transition-transform duration-300 ${
          isOpen ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="flex items-center justify-between p-4">
          <button onClick={() => setIsOpen(false)}>
            <XMarkIcon className="w-6 h-6" />
          </button>
          <p className="text-sm font-semibold">Now Playing</p>
          <div className="w-6" />
        </div>

        {song && (
          <div className="flex flex-col items-center mt-12">
            <Image
              src={song?.coverImage || "/default-cover.jpg"}
              alt={song?.title}
              width={260}
              height={260}
              className="rounded-full shadow-lg min-w-[260px] min-h-[260px]"
              style={{
                animation: "spin 10s linear infinite",
                animationPlayState: isPlaying ? "running" : "paused",
              }}
            />

            <style jsx>{`
              @keyframes spin {
                from {
                  transform: rotate(0deg);
                }
                to {
                  transform: rotate(360deg);
                }
              }
            `}</style>

            <h2 className="mt-6 text-xl font-bold">{song?.title}</h2>
            <p className="text-gray-400">{song?.artist}</p>

            {/* Progress */}
            <div className="flex items-center gap-3 w-[80%] mt-6 text-xs text-gray-400">
              <span>{formatTime(progress)}</span>
              <div
                ref={progressBarRef}
                onClick={onProgressBarClick}
                className="relative w-full h-1 bg-gray-300 rounded cursor-pointer"
              >
                <div
                  className="absolute h-1 bg-black rounded"
                  style={{
                    width: audioRef.current
                      ? `${(progress / (audioRef.current.duration || 1)) * 100}%`
                      : "0%",
                  }}
                />
              </div>
              <span>{formatTime(audioRef.current?.duration || 0)}</span>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-10 mt-8">
              <BackwardIcon className="w-7 h-7" />

              <button
                onClick={togglePlay}
                className="bg-black text-white rounded-full p-5"
              >
                {isPlaying ? (
                  <PauseIcon className="w-6 h-6" />
                ) : (
                  <PlayIcon className="w-6 h-6 ml-1" />
                )}
              </button>

              <ForwardIcon className="w-7 h-7" />
            </div>
          </div>
        )}
      </div>

      {/* BOTTOM MINI PLAYER */}
      {isBottomPlayerOpen && song && (
        <div
          onClick={() => setIsOpen(true)}
          className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t shadow-[0_-1px_4px_rgba(0,0,0,0.25)] cursor-pointer"
        >
          <div className="flex items-center justify-between px-4 py-3">
            {/* Left */}
            <div className="flex items-center gap-3 min-w-[200px]">
              <Image
                src={song?.coverImage || "/default-cover.jpg"}
                alt={song?.title}
                height={48}
                width={48}
                className="rounded-md"
                style={{
                  animation: "spin 10s linear infinite",
                  animationPlayState: isPlaying ? "running" : "paused",
                }}
              />
              <div>
                <p className="text-sm font-semibold leading-none">
                  {song?.title}
                </p>
                <p className="text-xs text-gray-400">{song?.artist}</p>
              </div>
            </div>

            {/* Center */}
            <div className="flex flex-col items-center gap-2 w-full max-w-xl">
              <div className="flex items-center gap-6">
                <BackwardIcon className="w-5 h-5 text-gray-400" />

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    togglePlay();
                  }}
                  className="bg-black text-white rounded-full p-2"
                >
                  {isPlaying ? (
                    <PauseIcon className="w-5 h-5" />
                  ) : (
                    <PlayIcon className="w-5 h-5 ml-0.5" />
                  )}
                </button>

                <ForwardIcon className="w-5 h-5 text-gray-400" />
              </div>

              <div className="flex items-center gap-2 w-full text-xs text-gray-400">
                <span>{formatTime(progress)}</span>
                <div
                  ref={progressBarRef}
                  onClick={onProgressBarClick}
                  className="relative w-full h-1 bg-gray-300 rounded cursor-pointer"
                >
                  <div
                    className="absolute h-1 bg-black rounded"
                    style={{
                      width: audioRef.current
                        ? `${(progress / (audioRef.current.duration || 1)) * 100}%`
                        : "0%",
                    }}
                  />
                </div>
                <span>{formatTime(audioRef.current?.duration || 0)}</span>
              </div>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsBottomPlayerOpen(false);
                dispatch(pause());
              }}
            >
              <XMarkIcon className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
