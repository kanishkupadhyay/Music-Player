"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AlertCircle, Headphones, LoaderCircle, Play, Search } from "lucide-react";
import { useDispatch } from "react-redux";
import Breadcrumb from "@/Components/Molecules/BreadCrumb/BreadCrumb";
import { formatDuration } from "@/Common/utils";
import { setSong } from "@/store/slice/current-song-slice";
import {
  BrowseSong,
  BrowseSongsResponse,
  getBrowseSongs,
} from "@/services/Backend/browse-songs";

const PAGE_SIZE = 24;

const Browse = () => {
  const dispatch = useDispatch();
  const [songs, setSongs] = useState<BrowseSong[]>([]);
  const [genres, setGenres] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("");
  const [sort, setSort] = useState<"popular" | "recent">("popular");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState<BrowseSongsResponse["pagination"]>({
    total: 0,
    page: 1,
    limit: PAGE_SIZE,
    totalPages: 0,
  });
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setSubmittedSearch(search.trim());
      setPage(1);
    }, 250);
    return () => window.clearTimeout(timeout);
  }, [search]);

  useEffect(() => {
    const controller = new AbortController();
    getBrowseSongs(
      {
        search: submittedSearch,
        genre: selectedGenre,
        sort,
        page,
        limit: PAGE_SIZE,
      },
      controller.signal,
    )
      .then((response) => {
        setSongs((currentSongs) =>
          page === 1 ? response.data : [...currentSongs, ...response.data],
        );
        setGenres(response.genres);
        setPagination(response.pagination);
      })
      .catch((requestError: unknown) => {
        if (controller.signal.aborted) return;
        setError(
          requestError instanceof Error
            ? requestError.message
            : "Could not load songs. Please try again.",
        );
      })
      .finally(() => {
        if (controller.signal.aborted) return;
        setLoading(false);
        setLoadingMore(false);
      });

    return () => controller.abort();
  }, [submittedSearch, selectedGenre, sort, page, refreshKey]);

  const featuredSongs = useMemo(
    () => songs.filter((song) => song.isTrending).slice(0, 5),
    [songs],
  );

  const playSong = (song: BrowseSong) => {
    dispatch(
      setSong({
        _id: song._id,
        title: song.title,
        artist: getArtistName(song),
        audioUrl: song.audioUrl,
        coverImage: song.coverImage,
        duration: song.duration,
      }),
    );
  };

  const handleGenreChange = (genre: string) => {
    if (selectedGenre === genre) return;
    setError("");
    setLoading(true);
    setLoadingMore(false);
    setSelectedGenre(genre);
    setPage(1);
  };

  const handleSortChange = (value: string) => {
    if (sort === (value === "recent" ? "recent" : "popular")) return;
    setError("");
    setLoading(true);
    setLoadingMore(false);
    setSort(value === "recent" ? "recent" : "popular");
    setPage(1);
  };

  const handleSearchChange = (value: string) => {
    setError("");
    setLoading(true);
    setLoadingMore(false);
    setSearch(value);
  };

  const handleLoadMore = () => {
    setLoadingMore(true);
    setPage((currentPage) => currentPage + 1);
  };

  const handleRetry = () => {
    setError("");
    if (page === 1) setLoading(true);
    else setLoadingMore(true);
    setRefreshKey((key) => key + 1);
  };

  return (
    <>
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Browse", href: "" },
        ]}
      />

      <section className="px-5 pb-12 sm:px-8 lg:px-10">
        <div className="mb-9 overflow-hidden rounded-3xl bg-gradient-to-br from-[#322c80] via-[#5143c5] to-[#8568f5] px-6 py-9 text-white shadow-lg sm:px-10 sm:py-12">
          <p className="mb-3 flex items-center gap-2 text-sm font-medium text-white/75">
            <Headphones size={17} />
            YOUR MUSIC, YOUR MOOD
          </p>
          <h1 className="max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
            Find your next favorite.
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-white/75 sm:text-base">
            Explore the latest tracks, revisit familiar sounds, and press play
            on something new.
          </p>
          <label className="mt-7 flex max-w-xl items-center gap-3 rounded-xl bg-white px-4 py-3 text-gray-500 shadow-sm">
            <Search size={19} aria-hidden="true" />
            <span className="sr-only">Search songs and artists</span>
            <input
              type="search"
              value={search}
              onChange={(event) => handleSearchChange(event.target.value)}
              placeholder="Search songs or artists"
              className="min-w-0 flex-1 bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-400"
            />
          </label>
        </div>

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex max-w-full gap-2 overflow-x-auto pb-1 no-scrollbar">
            <button
              type="button"
              onClick={() => handleGenreChange("")}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${
                selectedGenre === ""
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-indigo-50 hover:text-indigo-600"
              }`}
            >
              All genres
            </button>
            {genres.map((genre) => (
              <button
                key={genre}
                type="button"
                onClick={() => handleGenreChange(genre)}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${
                  selectedGenre === genre
                    ? "bg-indigo-600 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-indigo-50 hover:text-indigo-600"
                }`}
              >
                {genre}
              </button>
            ))}
          </div>
          <label className="flex items-center gap-2 text-sm text-gray-500">
            <span>Sort by</span>
            <select
              value={sort}
              onChange={(event) => handleSortChange(event.target.value)}
              className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 outline-none focus:border-indigo-400"
            >
              <option value="popular">Popular</option>
              <option value="recent">Recently added</option>
            </select>
          </label>
        </div>

        {featuredSongs.length > 0 && (
          <section className="mb-10" aria-labelledby="featured-heading">
            <div className="mb-4 flex items-end justify-between">
              <div>
                <h2
                  id="featured-heading"
                  className="text-xl font-bold text-[#282842] sm:text-2xl"
                >
                  Trending picks
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Tracks making a little extra noise.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {featuredSongs.map((song) => (
                <article
                  key={song._id}
                  className="group min-w-0 rounded-2xl border border-gray-100 bg-white p-3 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="relative aspect-square overflow-hidden rounded-xl bg-gray-100">
                    <Image
                      src={song.coverImage || "/default-cover.jpg"}
                      alt={`${song.title} cover`}
                      fill
                      sizes="(max-width: 640px) 45vw, (max-width: 1024px) 28vw, 18vw"
                      className="object-cover transition duration-300 group-hover:scale-105"
                    />
                    <button
                      type="button"
                      onClick={() => playSong(song)}
                      aria-label={`Play ${song.title}`}
                      className="absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-full bg-indigo-600 text-white opacity-100 shadow-lg transition hover:scale-105 hover:bg-indigo-700 sm:opacity-0 sm:group-hover:opacity-100"
                    >
                      <Play size={19} fill="currentColor" />
                    </button>
                  </div>
                  <h3 className="mt-3 truncate text-sm font-semibold text-[#282842]">
                    {song.title}
                  </h3>
                  <ArtistLink song={song} />
                </article>
              ))}
            </div>
          </section>
        )}

        <section aria-labelledby="all-songs-heading">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2
                id="all-songs-heading"
                className="text-xl font-bold text-[#282842] sm:text-2xl"
              >
                {submittedSearch ? "Search results" : "All songs"}
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                {pagination.total} {pagination.total === 1 ? "track" : "tracks"}
              </p>
            </div>
          </div>

          {error ? (
            <div
              role="alert"
              className="flex flex-col items-center rounded-2xl border border-red-100 bg-red-50 px-6 py-12 text-center"
            >
              <AlertCircle className="text-red-500" size={30} />
              <p className="mt-3 font-medium text-red-700">{error}</p>
              <button
                type="button"
                onClick={handleRetry}
                className="mt-4 rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
              >
                Try again
              </button>
            </div>
          ) : loading && page === 1 ? (
            <div className="flex min-h-48 items-center justify-center text-indigo-600">
              <LoaderCircle className="animate-spin" size={30} />
              <span className="ml-3 text-sm font-medium text-gray-500">
                Finding your music...
              </span>
            </div>
          ) : songs.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-gray-300 bg-white/70 px-6 py-16 text-center">
              <Search className="mx-auto text-gray-400" size={30} />
              <h3 className="mt-4 text-lg font-semibold text-[#282842]">
                No songs found
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                Try a different search or choose another genre.
              </p>
            </div>
          ) : (
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
              <div className="hidden grid-cols-[minmax(0,1fr)_minmax(100px,0.45fr)_90px_52px] gap-4 border-b border-gray-100 px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-400 sm:grid">
                <span>Track</span>
                <span>Genre</span>
                <span className="text-right">Duration</span>
                <span />
              </div>
              <ul>
                {songs.map((song, index) => (
                  <li
                    key={song._id}
                    className="group grid grid-cols-[minmax(0,1fr)_52px] items-center gap-3 border-b border-gray-100 px-4 py-3 last:border-0 hover:bg-indigo-50/50 sm:grid-cols-[minmax(0,1fr)_minmax(100px,0.45fr)_90px_52px] sm:gap-4 sm:px-5"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="hidden w-5 text-sm text-gray-400 sm:inline">
                        {index + 1 + (page - 1) * PAGE_SIZE}
                      </span>
                      <Image
                        src={song.coverImage || "/default-cover.jpg"}
                        alt=""
                        width={48}
                        height={48}
                        className="h-12 w-12 shrink-0 rounded-lg object-cover"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[#282842]">
                          {song.title}
                        </p>
                        <ArtistLink song={song} />
                        <p className="mt-1 text-xs text-gray-400 sm:hidden">
                          {song.genre?.[0] || "Various"}
                          <span className="mx-1.5">·</span>
                          {formatDuration(song.duration ?? 0)}
                        </p>
                      </div>
                    </div>
                    <span className="hidden truncate text-sm text-gray-500 sm:inline">
                      {song.genre?.[0] || "Various"}
                    </span>
                    <span className="hidden text-right text-sm text-gray-500 sm:inline">
                      {formatDuration(song.duration ?? 0)}
                    </span>
                    <button
                      type="button"
                      onClick={() => playSong(song)}
                      aria-label={`Play ${song.title}`}
                      className="flex h-10 w-10 items-center justify-center rounded-full text-indigo-600 transition hover:bg-indigo-100 sm:opacity-70 sm:group-hover:opacity-100"
                    >
                      <Play size={19} fill="currentColor" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {page < pagination.totalPages && !error && (
            <div className="mt-7 flex justify-center">
              <button
                type="button"
                disabled={loadingMore}
                onClick={handleLoadMore}
                className="flex min-w-36 items-center justify-center gap-2 rounded-full border border-indigo-200 bg-white px-5 py-2.5 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-50 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loadingMore && <LoaderCircle size={16} className="animate-spin" />}
                {loadingMore ? "Loading..." : "Load more"}
              </button>
            </div>
          )}
        </section>
      </section>
    </>
  );
};

function getArtistName(song: BrowseSong): string {
  if (typeof song.artist === "string") return song.artist;
  return song.artist?.stageName || song.artist?.name || "Unknown artist";
}

function ArtistLink({ song }: { song: BrowseSong }) {
  const artistName = getArtistName(song);
  const artistSlug =
    typeof song.artist === "object" && song.artist ? song.artist.slug : undefined;

  return artistSlug ? (
    <Link
      href={`/artists/${artistSlug}`}
      className="block truncate text-xs text-gray-500 hover:text-indigo-600"
    >
      {artistName}
    </Link>
  ) : (
    <p className="truncate text-xs text-gray-500">{artistName}</p>
  );
}

export default Browse;
