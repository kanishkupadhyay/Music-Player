import { internalServerError } from "@/backend/common/api";
import { connectToDatabase } from "@/backend/common/database";
import SongRepository from "@/backend/repositories/song.repository";

export const runtime = "nodejs";

export async function GET(request: Request) {
  try {
    const query = Object.fromEntries(new URL(request.url).searchParams);
    await connectToDatabase();
    const albums = await new SongRepository().getAlbums(query);
    return Response.json(albums);
  } catch (error) {
    return internalServerError(error);
  }
}
