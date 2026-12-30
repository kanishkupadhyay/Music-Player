import { internalServerError, textResponse } from "@/backend/common/api";
import {
  forbiddenResponse,
  getAuthenticatedUser,
  isAdminUser,
  unauthorizedResponse,
} from "@/backend/common/api-auth";
import { connectToDatabase } from "@/backend/common/database";
import ResultErrorCodes from "@/backend/common/error-codes";
import StatusCodes from "@/backend/common/status-codes";
import SongRepository from "@/backend/repositories/song.repository";

export const runtime = "nodejs";

export async function GET(request: Request) {
  try {
    const query = Object.fromEntries(new URL(request.url).searchParams);
    await connectToDatabase();
    const songs = await new SongRepository().getBrowseSongs(query);
    return Response.json(songs);
  } catch (error) {
    return internalServerError(error);
  }
}

export async function POST(request: Request) {
  try {
    const user = getAuthenticatedUser(request);
    if (!user) {
      return unauthorizedResponse();
    }
    if (!(await isAdminUser(user.userId))) {
      return forbiddenResponse();
    }

    const body: unknown = await request.json();
    if (!isRecord(body)) {
      return textResponse("Invalid request body.", StatusCodes.BAD_REQUEST);
    }

    const title = typeof body.title === "string" ? body.title.trim() : "";
    const artist = typeof body.artist === "string" ? body.artist : "";
    const album = typeof body.album === "string" ? body.album.trim() : "";
    const audioUrl = typeof body.audioUrl === "string" ? body.audioUrl : "";
    const coverImage =
      typeof body.coverImage === "string" ? body.coverImage : "";

    if (!title) {
      return textResponse(ResultErrorCodes.TitleIsRequired, StatusCodes.BAD_REQUEST);
    }
    if (!artist) {
      return textResponse(ResultErrorCodes.ArtistIsRequired, StatusCodes.BAD_REQUEST);
    }
    if (!audioUrl || !coverImage) {
      return Response.json(
        { message: "Audio & cover image required" },
        { status: StatusCodes.BAD_REQUEST },
      );
    }

    await connectToDatabase();
    const song = await new SongRepository().create({
      title,
      artist,
      album: album || undefined,
      genre: "test",
      audioUrl,
      coverImage,
      duration:
        typeof body.duration === "number" ? body.duration : undefined,
    });

    return Response.json(song, { status: 201 });
  } catch (error) {
    return internalServerError(error);
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}
