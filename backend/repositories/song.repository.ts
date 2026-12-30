import { BaseRepository } from "./base.repository.ts";
import { Song } from "../models/song.ts";
import { Singer } from "../models/singer.ts";
import mongoose from "mongoose";
import SongLikeRepository from "./song-like.repository.ts";

type SongRecord = {
  _id: mongoose.Types.ObjectId;
  [key: string]: unknown;
};

class SongRepository extends BaseRepository<any> {
  private songLikeRepository: SongLikeRepository;
  constructor() {
    super(Song);
    this.songLikeRepository = new SongLikeRepository();
  }

  public async getBrowseSongs(query: Record<string, string>) {
    const requestedPage = Number.parseInt(query.page ?? "", 10);
    const requestedLimit = Number.parseInt(query.limit ?? "", 10);
    const page = Number.isFinite(requestedPage) && requestedPage > 0
      ? requestedPage
      : 1;
    const limit = Number.isFinite(requestedLimit) && requestedLimit > 0
      ? Math.min(requestedLimit, 100)
      : 24;
    const skip = (page - 1) * limit;
    const search = query.q?.trim();
    const filter: Record<string, unknown> = { isActive: { $ne: false } };

    if (search) {
      const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const searchRegex = new RegExp(escapedSearch, "i");
      const matchingArtistIds = await Singer.find({
        $or: [{ name: searchRegex }, { stageName: searchRegex }],
      }).distinct("_id");

      filter.$or = [
        { title: searchRegex },
        { artist: { $in: matchingArtistIds } },
      ];
    }

    if (query.genre) {
      const escapedGenre = query.genre.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      if (escapedGenre) {
        filter.genre = new RegExp(`^${escapedGenre}$`, "i");
      }
    }

    const sort =
      query.sort === "recent"
        ? { createdAt: -1 as const }
        : {
            isTrending: -1 as const,
            playsCount: -1 as const,
            likesCount: -1 as const,
            createdAt: -1 as const,
          };
    const [songs, total, availableGenres] = await Promise.all([
      this.model
        .find(filter)
        .sort(sort)
        .skip(skip)
        .limit(limit)
        .lean(),
      this.model.countDocuments(filter),
      this.model.distinct("genre", { isActive: { $ne: false } }),
    ]);
    const artistIds = [
      ...new Set(
        songs
          .map((song: { artist?: unknown }) =>
            getObjectIdString(song.artist),
          )
          .filter((id: string | undefined): id is string => !!id),
      ),
    ];
    const artists = await Singer.find({ _id: { $in: artistIds } })
      .select("name stageName slug")
      .lean();
    const artistsById = new Map(
      artists.map((artist: { _id: mongoose.Types.ObjectId }) => [
        artist._id.toString(),
        artist,
      ]),
    );

    return {
      data: songs.map((song: { artist?: unknown }) => {
        const artistId = getObjectIdString(song.artist);
        return {
          ...song,
          artist: artistId ? artistsById.get(artistId) ?? null : null,
        };
      }),
      genres: availableGenres
        .flat()
        .filter((genre: unknown): genre is string => typeof genre === "string")
        .sort((first: string, second: string) => first.localeCompare(second)),
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  public async getAlbums(query: Record<string, string>) {
    const requestedPage = Number.parseInt(query.page ?? "", 10);
    const requestedLimit = Number.parseInt(query.limit ?? "", 10);
    const page = Number.isFinite(requestedPage) && requestedPage > 0
      ? requestedPage
      : 1;
    const limit = Number.isFinite(requestedLimit) && requestedLimit > 0
      ? Math.min(requestedLimit, 100)
      : 24;
    const skip = (page - 1) * limit;
    const pipeline: Record<string, unknown>[] = [
      {
        $match: {
          isActive: { $ne: false },
          album: { $type: "string" },
          artist: { $exists: true, $ne: null },
        },
      },
      { $sort: { createdAt: -1 } },
      {
        $group: {
          _id: {
            album: { $trim: { input: "$album" } },
            artist: "$artist",
          },
          coverImage: { $first: "$coverImage" },
          songCount: { $sum: 1 },
          latestTrack: {
            $first: {
              _id: "$_id",
              title: "$title",
              audioUrl: "$audioUrl",
              duration: "$duration",
            },
          },
          createdAt: { $max: "$createdAt" },
        },
      },
      { $match: { "_id.album": { $ne: "" } } },
    ];
    const search = query.q?.trim();

    if (search) {
      const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const searchRegex = new RegExp(escapedSearch, "i");
      const matchingArtistIds = await Singer.find({
        $or: [{ name: searchRegex }, { stageName: searchRegex }],
      }).distinct("_id");
      pipeline.push({
        $match: {
          $or: [
            { "_id.album": searchRegex },
            { "_id.artist": { $in: matchingArtistIds } },
          ],
        },
      });
    }

    const albumSort =
      query.sort === "title"
        ? { "_id.album": 1, "_id.artist": 1 }
        : { createdAt: -1, "_id.album": 1 };
    pipeline.push(
      { $sort: albumSort },
      {
        $facet: {
          data: [{ $skip: skip }, { $limit: limit }],
          total: [{ $count: "count" }],
        },
      },
    );

    const [result] = await this.model.aggregate(pipeline);
    const albums = result?.data ?? [];
    const artistIds = [
      ...new Set(
        albums
          .map((album: { _id: { artist?: unknown } }) =>
            getObjectIdString(album._id.artist),
          )
          .filter((id: string | undefined): id is string => !!id),
      ),
    ];
    const artists = await Singer.find({ _id: { $in: artistIds } })
      .select("name stageName slug")
      .lean();
    const artistsById = new Map(
      artists.map((artist: { _id: mongoose.Types.ObjectId }) => [
        artist._id.toString(),
        artist,
      ]),
    );
    const total = result?.total?.[0]?.count ?? 0;

    return {
      data: albums.map(
        (album: {
          _id: { album: string; artist: unknown };
          coverImage?: string;
          songCount: number;
          latestTrack: unknown;
          createdAt: Date;
        }) => {
          const artistId = getObjectIdString(album._id.artist);
          return {
            id: `${artistId ?? "unknown"}:${album._id.album}`,
            title: album._id.album,
            artist: artistId ? artistsById.get(artistId) ?? null : null,
            coverImage: album.coverImage,
            songCount: album.songCount,
            latestTrack: album.latestTrack,
            createdAt: album.createdAt,
          };
        },
      ),
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  public async getSongsBySingerId(
    singerId: string,
    query: any,
    currentUserId: string,
  ) {
    const page = Number(query.page) || 1;
    const limit = Number(query.limit) || 10;
    const skip = (page - 1) * limit;
    const { title } = query;

    const searchCondition: any = {
      artist: new mongoose.Types.ObjectId(singerId),
    };

    if (title) {
      searchCondition.title = { $regex: title, $options: "i" };
    }

    const [songs, total] = await Promise.all([
      this.model.find(searchCondition).skip(skip).limit(limit).lean(),
      this.model.countDocuments(searchCondition),
    ]);

    // 🔥 Get all liked songIds of this user
    const likedSongs = await this.songLikeRepository.model
      .find({
        user: new mongoose.Types.ObjectId(currentUserId),
        song: {
          $in: songs.map((song: { _id: mongoose.Types.ObjectId }) => song._id),
        },
      })
      .select("song");

    const likedSongIds = new Set(
      likedSongs.map(
        (like: { song: mongoose.Types.ObjectId }) => like.song.toString(),
      ),
    );

    // 🔥 Attach isLikedByCurrentUser
    const updatedSongs = songs.map((song: SongRecord) => ({
      ...song,
      isLikedByCurrentUser: likedSongIds.has(song._id.toString()),
    }));

    console.log('currentUserId', currentUserId);

    return {
      data: updatedSongs,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }
}

function getObjectIdString(value: unknown): string | undefined {
  if (typeof value === "string") {
    return mongoose.Types.ObjectId.isValid(value) ? value : undefined;
  }
  return value instanceof mongoose.Types.ObjectId ? value.toString() : undefined;
}

export default SongRepository;
