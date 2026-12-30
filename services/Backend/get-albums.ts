export interface AlbumItem {
  id: string;
  title: string;
  artist?: {
    name?: string;
    stageName?: string;
    slug?: string;
  } | null;
  coverImage?: string;
  songCount: number;
  latestTrack: {
    _id: string;
    title: string;
    audioUrl: string;
    duration?: number;
  };
  createdAt: string;
}

export interface AlbumsResponse {
  data: AlbumItem[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

interface AlbumsQuery {
  search?: string;
  sort?: "recent" | "title";
  page?: number;
  limit?: number;
}

export async function getAlbums(
  query: AlbumsQuery,
  signal?: AbortSignal,
): Promise<AlbumsResponse> {
  const params = new URLSearchParams({
    page: String(query.page ?? 1),
    limit: String(query.limit ?? 24),
    sort: query.sort ?? "recent",
  });
  if (query.search) params.set("q", query.search);

  const response = await fetch(`/api/v1/album?${params}`, {
    signal,
    cache: "no-store",
  });
  const result: unknown = await response.json();

  if (!response.ok) {
    const message =
      isRecord(result) && typeof result.message === "string"
        ? result.message
        : "Could not load albums.";
    throw new Error(message);
  }

  return result as AlbumsResponse;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}
