"use client";

import { useCallback, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock3, Music2, Play } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import Breadcrumb from "@/Components/Molecules/BreadCrumb/BreadCrumb";
import { setSong } from "@/store/slice/current-song-slice";
import { RootState } from "@/store/store";
import {
  EMPTY_RECENTLY_PLAYED,
  getRecentlyPlayedSnapshot,
  RecentlyPlayedSong,
} from "@/services/RecentlyPlayed/recently-played";

const formatDuration = (duration?: string | number): string => {
  if (typeof duration === "string") {
    if (duration.includes(":")) return duration;
    duration = Number(duration);
  }
  if (typeof duration !== "number" || !Number.isFinite(duration)) return "--:--";

  const minutes = Math.floor(duration / 60);
  const seconds = Math.floor(duration % 60);
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
};

const formatPlayedAt = (timestamp: number): string => {
  const playedDate = new Date(timestamp);
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  if (playedDate.toDateString() === today.toDateString()) {
    return `Today, ${playedDate.toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit",
    })}`;
  }
  if (playedDate.toDateString() === yesterday.toDateString()) {
    return `Yesterday, ${playedDate.toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit",
    })}`;
  }
  return playedDate.toLocaleDateString([], {
    month: "short",
    day: "numeric",
    year: playedDate.getFullYear() === today.getFullYear() ? undefined : "numeric",
  });
};

const RecentlyPlayed = () => {
  const userId = useSelector((state: RootState) => state.auth.user?._id);
  const dispatch = useDispatch();

  const subscribe = useCallback((onStoreChange: () => void) => {
    window.addEventListener("recently-played-updated", onStoreChange);
    window.addEventListener("storage", onStoreChange);
    return () => {
      window.removeEventListener("recently-played-updated", onStoreChange);
      window.removeEventListener("storage", onStoreChange);
    };
  }, []);

  const getSnapshot = useCallback(
    () => getRecentlyPlayedSnapshot(userId),
    [userId],
  );
  const songs = useSyncExternalStore(
    subscribe,
    getSnapshot,
    () => EMPTY_RECENTLY_PLAYED,
  );

  const handlePlay = (entry: RecentlyPlayedSong) => {
    dispatch(setSong(entry.song));
  };

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Recently Played", href: "" },
        ]}
      />

      <section className="px-5 pb-10 sm:px-8 lg:px-10">
        <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 flex items-center gap-2 text-sm font-medium text-indigo-500">
              <Clock3 size={16} />
              YOUR LISTENING HISTORY
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-[#24243f] sm:text-4xl">
              Recently Played
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Pick up where your music journey left off.
            </p>
          </div>
          {songs.length > 0 && (
            <span className="rounded-full bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-600">
              {songs.length} {songs.length === 1 ? "song" : "songs"}
            </span>
          )}
        </header>

        {songs.length === 0 ? (
          <div className="flex min-h-[330px] flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white/70 px-6 text-center">
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50 text-indigo-500">
              <Music2 size={30} />
            </div>
            <h2 className="text-xl font-semibold text-[#24243f]">
              No listening history yet
            </h2>
            <p className="mt-2 max-w-md text-sm text-gray-500">
              Songs you play will show up here, so you can easily find them
              again.
            </p>
            {userId ? (
              <Link
                href="/browse"
                className="mt-6 rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
              >
                Discover music
              </Link>
            ) : (
              <Link
                href="/login"
                className="mt-6 rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
              >
                Log in to get started
              </Link>
            )}
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
            <div className="hidden grid-cols-[minmax(0,1fr)_minmax(130px,0.45fr)_90px_52px] items-center gap-4 border-b border-gray-100 px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-400 sm:grid">
              <span>Song</span>
              <span>Played</span>
              <span className="text-right">Duration</span>
              <span />
            </div>
            <ul>
              {songs.map((entry, index) => (
                <li
                  key={`${entry.song.audioUrl}-${entry.playedAt}`}
                  className="group grid grid-cols-[minmax(0,1fr)_52px] items-center gap-3 border-b border-gray-100 px-4 py-3 last:border-b-0 hover:bg-indigo-50/50 sm:grid-cols-[minmax(0,1fr)_minmax(130px,0.45fr)_90px_52px] sm:gap-4 sm:px-5"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="hidden w-5 text-sm text-gray-400 sm:inline">
                      {index + 1}
                    </span>
                    <Image
                      src={entry.song.coverImage || "/default-cover.jpg"}
                      alt=""
                      width={52}
                      height={52}
                      className="h-12 w-12 shrink-0 rounded-lg object-cover"
                    />
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-[#282842]">
                        {entry.song.title}
                      </p>
                      <p className="truncate text-sm text-gray-500">
                        {entry.song.artist || "Unknown artist"}
                      </p>
                      <p className="mt-1 text-xs text-gray-400 sm:hidden">
                        {formatPlayedAt(entry.playedAt)}
                        <span className="mx-1.5">·</span>
                        {formatDuration(entry.song.duration)}
                      </p>
                    </div>
                  </div>
                  <span className="hidden text-sm text-gray-500 sm:inline">
                    {formatPlayedAt(entry.playedAt)}
                  </span>
                  <span className="hidden text-right text-sm text-gray-500 sm:inline">
                    {formatDuration(entry.song.duration)}
                  </span>
                  <button
                    type="button"
                    aria-label={`Play ${entry.song.title}`}
                    onClick={() => handlePlay(entry)}
                    className="flex h-10 w-10 items-center justify-center rounded-full text-indigo-600 transition hover:bg-indigo-100 sm:opacity-70 sm:group-hover:opacity-100"
                  >
                    <Play size={19} fill="currentColor" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </>
  );
};

export default RecentlyPlayed;
