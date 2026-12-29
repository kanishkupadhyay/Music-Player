import {
  getAuthenticatedUser,
  unauthorizedResponse,
} from "@/backend/common/api-auth";
import { internalServerError } from "@/backend/common/api";
import { connectToDatabase } from "@/backend/common/database";
import SongRepository from "@/backend/repositories/song.repository";

export const runtime = "nodejs";

export async function GET(
  request: Request,
  context: { params: Promise<{ singerId: string }> },
) {
  try {
    const user = getAuthenticatedUser(request);
    if (!user) {
      return unauthorizedResponse();
    }

    const { singerId } = await context.params;
    const query = Object.fromEntries(new URL(request.url).searchParams);
    await connectToDatabase();
    const songs = await new SongRepository().getSongsBySingerId(
      singerId,
      query,
      user.userId,
    );
    return Response.json(songs);
  } catch (error) {
    return internalServerError(error);
  }
}
