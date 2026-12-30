export interface BrowseSong {
  _id: string;
  title: string;
  artist?: {
    name?: string;
    stageName?: string;
    slug?: string;
  } | null;
  album?: string;
  genre?: string[];
  audioUrl: string;
  coverImage?: string;
  duration?: number;
  playsCount?: number;
  likesCount?: number;
  isTrending?: boolean;
}

export interface BrowseSongsResponse {
  data: BrowseSong[];
  genres: string[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

interface BrowseSongsQuery {
  search?: string;
  genre?: string;
  sort?: "popular" | "recent";
  page?: number;
  limit?: number;
}

export async function getBrowseSongs(
  query: BrowseSongsQuery,
  signal?: AbortSignal,
): Promise<BrowseSongsResponse> {
  const params = new URLSearchParams({
    page: String(query.page ?? 1),
    limit: String(query.limit ?? 24),
    sort: query.sort ?? "popular",
  });
  if (query.search) params.set("q", query.search);
  if (query.genre) params.set("genre", query.genre);

  const response = await fetch(`/api/v1/song?${params}`, {
    signal,
    cache: "no-store",
  });
  const result: unknown = await response.json();

  if (!response.ok) {
    const message =
      isRecord(result) && typeof result.message === "string"
        ? result.message
        : "Could not load songs.";
    throw new Error(message);
  }

  return result as BrowseSongsResponse;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}
