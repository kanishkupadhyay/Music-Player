import type { CurrentSong } from "@/store/slice/current-song-slice";

export interface RecentlyPlayedSong {
  song: CurrentSong;
  playedAt: number;
}

const MAX_RECENTLY_PLAYED = 50;
export const EMPTY_RECENTLY_PLAYED: RecentlyPlayedSong[] = [];
const recentlyPlayedStorageKey = (userId: string) =>
  `recentlyPlayed:${userId}`;
let cachedUserId: string | null = null;
let cachedStoredSongs: string | null = null;
let cachedRecentlyPlayedSongs = EMPTY_RECENTLY_PLAYED;

const isRecentlyPlayedSong = (value: unknown): value is RecentlyPlayedSong => {
  if (!value || typeof value !== "object") return false;

  const entry = value as Partial<RecentlyPlayedSong>;
  return (
    typeof entry.playedAt === "number" &&
    !!entry.song &&
    typeof entry.song._id === "string" &&
    typeof entry.song.title === "string" &&
    typeof entry.song.artist === "string" &&
    typeof entry.song.audioUrl === "string"
  );
};

const parseRecentlyPlayedSongs = (
  storedSongs: string | null,
): RecentlyPlayedSong[] => {
  if (!storedSongs) return [];

  try {
    const parsed: unknown = JSON.parse(storedSongs);
    if (!Array.isArray(parsed)) {
      console.error("Recently played history has an invalid format.");
      return [];
    }

    return parsed.filter(isRecentlyPlayedSong);
  } catch (error) {
    console.error("Could not read recently played history.", error);
    return [];
  }
};

export const getRecentlyPlayedSongs = (
  userId: string,
): RecentlyPlayedSong[] =>
  parseRecentlyPlayedSongs(
    localStorage.getItem(recentlyPlayedStorageKey(userId)),
  );

export const getRecentlyPlayedSnapshot = (
  userId: string | undefined,
): RecentlyPlayedSong[] => {
  if (!userId) return EMPTY_RECENTLY_PLAYED;

  const storedSongs = localStorage.getItem(recentlyPlayedStorageKey(userId));
  if (cachedUserId === userId && cachedStoredSongs === storedSongs) {
    return cachedRecentlyPlayedSongs;
  }

  cachedUserId = userId;
  cachedStoredSongs = storedSongs;
  cachedRecentlyPlayedSongs = parseRecentlyPlayedSongs(storedSongs);
  return cachedRecentlyPlayedSongs;
};

export const recordRecentlyPlayedSong = (
  userId: string,
  song: CurrentSong,
): void => {
  const history = getRecentlyPlayedSongs(userId);
  const updatedHistory = [
    { song, playedAt: Date.now() },
    ...history.filter((entry) => entry.song.audioUrl !== song.audioUrl),
  ].slice(0, MAX_RECENTLY_PLAYED);

  localStorage.setItem(
    recentlyPlayedStorageKey(userId),
    JSON.stringify(updatedHistory),
  );
  window.dispatchEvent(new Event("recently-played-updated"));
};
