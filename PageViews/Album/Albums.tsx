"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AlertCircle, Disc3, LoaderCircle, Play, Search } from "lucide-react";
import { useDispatch } from "react-redux";
import Breadcrumb from "@/Components/Molecules/BreadCrumb/BreadCrumb";
import { formatDuration } from "@/Common/utils";
import { setSong } from "@/store/slice/current-song-slice";
import { AlbumItem, AlbumsResponse, getAlbums } from "@/services/Backend/get-albums";

const PAGE_SIZE = 24;

const Albums = () => {
  const dispatch = useDispatch();
  const [albums, setAlbums] = useState<AlbumItem[]>([]);
  const [search, setSearch] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("");
  const [sort, setSort] = useState<"recent" | "title">("recent");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState<AlbumsResponse["pagination"]>({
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
    getAlbums(
      { search: submittedSearch, sort, page, limit: PAGE_SIZE },
      controller.signal,
    )
      .then((response) => {
        setAlbums((currentAlbums) =>
          page === 1 ? response.data : [...currentAlbums, ...response.data],
        );
        setPagination(response.pagination);
      })
      .catch((requestError: unknown) => {
        if (controller.signal.aborted) return;
        setError(
          requestError instanceof Error
            ? requestError.message
            : "Could not load albums. Please try again.",
        );
      })
      .finally(() => {
        if (controller.signal.aborted) return;
        setLoading(false);
        setLoadingMore(false);
      });

    return () => controller.abort();
  }, [submittedSearch, sort, page, refreshKey]);

  const playAlbumTrack = (album: AlbumItem) => {
    dispatch(
      setSong({
        _id: album.latestTrack._id,
        title: album.latestTrack.title,
        artist: getArtistName(album),
        audioUrl: album.latestTrack.audioUrl,
        coverImage: album.coverImage,
        duration: album.latestTrack.duration,
      }),
    );
  };

  const handleSearchChange = (value: string) => {
    setError("");
    setLoading(true);
    setLoadingMore(false);
    setSearch(value);
  };

  const handleSortChange = (value: string) => {
    const nextSort = value === "title" ? "title" : "recent";
    if (nextSort === sort) return;
    setError("");
    setLoading(true);
    setLoadingMore(false);
    setSort(nextSort);
    setPage(1);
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
          { label: "Albums", href: "" },
        ]}
      />

      <section className="px-5 pb-12 sm:px-8 lg:px-10">
        <div className="mb-9 overflow-hidden rounded-3xl bg-gradient-to-br from-[#322c80] via-[#5143c5] to-[#8568f5] px-6 py-9 text-white shadow-lg sm:px-10 sm:py-12">
          <p className="mb-3 flex items-center gap-2 text-sm font-medium text-white/75">
            <Disc3 size={17} />
            COMPLETE COLLECTIONS
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Albums
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-white/75 sm:text-base">
            Discover albums from your favorite artists and jump straight into
            their latest track.
          </p>
          <label className="mt-7 flex max-w-xl items-center gap-3 rounded-xl bg-white px-4 py-3 text-gray-500 shadow-sm">
            <Search size={19} aria-hidden="true" />
            <span className="sr-only">Search albums and artists</span>
            <input
              type="search"
              value={search}
              onChange={(event) => handleSearchChange(event.target.value)}
              placeholder="Search albums or artists"
              className="min-w-0 flex-1 bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-400"
            />
          </label>
        </div>

        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-[#282842] sm:text-2xl">
              {submittedSearch ? "Search results" : "All albums"}
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              {pagination.total} {pagination.total === 1 ? "album" : "albums"}
            </p>
          </div>
          <label className="flex items-center gap-2 text-sm text-gray-500">
            <span>Sort by</span>
            <select
              value={sort}
              onChange={(event) => handleSortChange(event.target.value)}
              className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 outline-none focus:border-indigo-400"
            >
              <option value="recent">Recently added</option>
              <option value="title">Album title</option>
            </select>
          </label>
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
              Loading albums...
            </span>
          </div>
        ) : albums.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white/70 px-6 py-16 text-center">
            <Disc3 className="mx-auto text-gray-400" size={32} />
            <h3 className="mt-4 text-lg font-semibold text-[#282842]">
              {submittedSearch ? "No albums found" : "No albums yet"}
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              {submittedSearch
                ? "Try another album or artist name."
                : "Albums will appear here when songs are added to the catalog."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {albums.map((album) => (
              <article
                key={album.id}
                className="group min-w-0 rounded-2xl border border-gray-100 bg-white p-3 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative aspect-square overflow-hidden rounded-xl bg-gray-100">
                  <Image
                    src={album.coverImage || "/default-cover.jpg"}
                    alt={`${album.title} album cover`}
                    fill
                    sizes="(max-width: 640px) 45vw, (max-width: 1024px) 28vw, 20vw"
                    className="object-cover transition duration-300 group-hover:scale-105"
                  />
                  <button
                    type="button"
                    aria-label={`Play a track from ${album.title}`}
                    onClick={() => playAlbumTrack(album)}
                    className="absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-full bg-indigo-600 text-white opacity-100 shadow-lg transition hover:scale-105 hover:bg-indigo-700 sm:opacity-0 sm:group-hover:opacity-100"
                  >
                    <Play size={19} fill="currentColor" />
                  </button>
                </div>
                <div className="px-1 pb-1 pt-3">
                  <h3 className="truncate text-sm font-semibold text-[#282842]">
                    {album.title}
                  </h3>
                  <ArtistLink album={album} />
                  <div className="mt-2 flex items-center justify-between gap-2 text-xs text-gray-400">
                    <span>
                      {album.songCount}{" "}
                      {album.songCount === 1 ? "track" : "tracks"}
                    </span>
                    <span>{formatDuration(album.latestTrack.duration ?? 0)}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {page < pagination.totalPages && !error && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              disabled={loadingMore}
              onClick={() => {
                setLoadingMore(true);
                setPage((currentPage) => currentPage + 1);
              }}
              className="flex min-w-36 items-center justify-center gap-2 rounded-full border border-indigo-200 bg-white px-5 py-2.5 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loadingMore && <LoaderCircle size={16} className="animate-spin" />}
              {loadingMore ? "Loading..." : "Load more"}
            </button>
          </div>
        )}
      </section>
    </>
  );
};

function getArtistName(album: AlbumItem): string {
  return album.artist?.stageName || album.artist?.name || "Unknown artist";
}

function ArtistLink({ album }: { album: AlbumItem }) {
  const artistName = getArtistName(album);
  const artistSlug = album.artist?.slug;

  return artistSlug ? (
    <Link
      href={`/artists/${artistSlug}`}
      className="mt-1 block truncate text-xs text-gray-500 hover:text-indigo-600"
    >
      {artistName}
    </Link>
  ) : (
    <p className="mt-1 truncate text-xs text-gray-500">{artistName}</p>
  );
}

export default Albums;
