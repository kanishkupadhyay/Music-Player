import { internalServerError } from "@/backend/common/api";
import { connectToDatabase } from "@/backend/common/database";
import SongLikeRepository from "@/backend/repositories/song-like.repository";

export const runtime = "nodejs";

export async function GET(
  request: Request,
  context: { params: Promise<{ userId: string }> },
) {
  try {
    const { userId } = await context.params;
    const query = Object.fromEntries(new URL(request.url).searchParams);
    await connectToDatabase();
    const likedSongs = await new SongLikeRepository().getLikedSongsByUserId(
      userId,
      query,
    );
    return Response.json(likedSongs);
  } catch (error) {
    return internalServerError(error);
  }
}
