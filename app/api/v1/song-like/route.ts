import mongoose from "mongoose";
import { internalServerError, textResponse } from "@/backend/common/api";
import { connectToDatabase } from "@/backend/common/database";
import ResultErrorCodes from "@/backend/common/error-codes";
import StatusCodes from "@/backend/common/status-codes";
import SongLikeRepository from "@/backend/repositories/song-like.repository";
import SongRepository from "@/backend/repositories/song.repository";
import UserRepository from "@/backend/repositories/user.repository";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    if (!isRecord(body)) {
      return textResponse("Invalid request body.", StatusCodes.BAD_REQUEST);
    }

    const userId = typeof body.userId === "string" ? body.userId : "";
    const songId = typeof body.songId === "string" ? body.songId : "";
    if (!userId) {
      return textResponse(ResultErrorCodes.UserIdIsRequired, StatusCodes.BAD_REQUEST);
    }
    if (!songId) {
      return textResponse(ResultErrorCodes.SongIdIsRequired, StatusCodes.BAD_REQUEST);
    }

    await connectToDatabase();
    if (
      !mongoose.Types.ObjectId.isValid(userId) ||
      !(await new UserRepository().findByFieldName(
        "_id",
        new mongoose.Types.ObjectId(userId),
      ))
    ) {
      return textResponse(ResultErrorCodes.UserDoesNotExist, StatusCodes.NOT_FOUND);
    }
    const songRepository = new SongRepository();
    if (
      !mongoose.Types.ObjectId.isValid(songId) ||
      !(await songRepository.findByFieldName(
        "_id",
        new mongoose.Types.ObjectId(songId),
      ))
    ) {
      return textResponse(ResultErrorCodes.SongDoesNotExist, StatusCodes.NOT_FOUND);
    }

    const songLikeRepository = new SongLikeRepository();
    const existingLike = await songLikeRepository.model.findOne({
      user: userId,
      song: songId,
    });
    if (existingLike) {
      await songLikeRepository.model.deleteOne({ _id: existingLike._id });
      await songRepository.model.findByIdAndUpdate(songId, {
        $inc: { likesCount: -1 },
      });
      return Response.json({
        message: "Song unliked successfully",
        liked: false,
      });
    }

    await songLikeRepository.create({ user: userId, song: songId });
    await songRepository.model.findByIdAndUpdate(songId, {
      $inc: { likesCount: 1 },
    });
    return Response.json({ message: "Song liked successfully", liked: true });
  } catch (error) {
    return internalServerError(error);
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}
